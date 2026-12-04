import { env } from "../config/env.js";

export interface LatLng {
  lat: number;
  lng: number;
}

export interface RouteStep {
  instruction: string;
  distanceMeters: number;
  durationSeconds: number;
}

export interface RouteResult {
  mode: "openrouteservice" | "fallback";
  distanceMeters: number;
  distanceKm: number;
  durationSeconds: number;
  etaMinutes: number;
  coordinates: Array<[number, number]>; // [lng, lat] GeoJSON order for MapLibre
  steps: RouteStep[];
  reason?: string;
}

function haversineMeters(a: LatLng, b: LatLng): number {
  const R = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sin1 = Math.sin(dLat / 2);
  const sin2 = Math.sin(dLng / 2);
  const c =
    sin1 * sin1 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sin2 * sin2;
  return 2 * R * Math.atan2(Math.sqrt(c), Math.sqrt(1 - c));
}

function fallbackRoute(origin: LatLng, destination: LatLng, reason: string): RouteResult {
  const straightMeters = haversineMeters(origin, destination);
  const roadMeters = Math.max(150, Math.round(straightMeters * 1.32));
  const distanceKm = Number((roadMeters / 1000).toFixed(2));
  // Average Dhaka urban driving speed ~22 km/h
  const durationSeconds = Math.max(60, Math.round((distanceKm / 22) * 3600));
  const etaMinutes = Math.max(1, Math.round(durationSeconds / 60));

  const midLat = (origin.lat + destination.lat) / 2 + 0.0025;
  const midLng = (origin.lng + destination.lng) / 2 - 0.0025;

  return {
    mode: "fallback",
    distanceMeters: roadMeters,
    distanceKm,
    durationSeconds,
    etaMinutes,
    coordinates: [
      [origin.lng, origin.lat],
      [midLng, midLat],
      [destination.lng, destination.lat],
    ],
    steps: [
      {
        instruction: "Head toward pickup corridor",
        distanceMeters: Math.round(roadMeters * 0.5),
        durationSeconds: Math.round(durationSeconds * 0.5),
      },
      {
        instruction: "Arrive at destination",
        distanceMeters: Math.round(roadMeters * 0.5),
        durationSeconds: Math.round(durationSeconds * 0.5),
      },
    ],
    reason,
  };
}

async function fetchOrsWithTimeout(
  url: string,
  apiKey: string,
  body: string,
  timeoutMs = 12000
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: apiKey,
      },
      body,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

export async function getDrivingRoute(
  origin: LatLng,
  destination: LatLng
): Promise<RouteResult> {
  if (!env.openRouteServiceApiKey) {
    return fallbackRoute(
      origin,
      destination,
      "OPENROUTESERVICE_API_KEY not configured on backend."
    );
  }

  const url = "https://api.openrouteservice.org/v2/directions/driving-car/geojson";
  const payload = JSON.stringify({
    coordinates: [
      [origin.lng, origin.lat],
      [destination.lng, destination.lat],
    ],
  });

  const maxAttempts = 2;
  let lastError = "OpenRouteService request failed";

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetchOrsWithTimeout(
        url,
        env.openRouteServiceApiKey,
        payload,
        12000
      );
      if (!res.ok) {
        throw new Error(`OpenRouteService HTTP ${res.status}`);
      }

      const data = (await res.json()) as {
        features?: Array<{
          geometry?: { coordinates?: Array<[number, number]> };
          properties?: {
            summary?: { distance?: number; duration?: number };
            segments?: Array<{
              steps?: Array<{
                instruction?: string;
                distance?: number;
                duration?: number;
              }>;
            }>;
          };
        }>;
      };

      const feature = data.features?.[0];
      const coords = feature?.geometry?.coordinates;
      const summary = feature?.properties?.summary;

      if (!coords || coords.length < 2 || !summary) {
        return fallbackRoute(origin, destination, "Empty OpenRouteService route response.");
      }

      const distanceMeters = Math.round(summary.distance ?? 0);
      const durationSeconds = Math.round(summary.duration ?? 0);
      const rawSteps = feature?.properties?.segments?.[0]?.steps ?? [];

      return {
        mode: "openrouteservice",
        distanceMeters,
        distanceKm: Number((distanceMeters / 1000).toFixed(2)),
        durationSeconds,
        etaMinutes: Math.max(1, Math.round(durationSeconds / 60)),
        coordinates: coords,
        steps: rawSteps.map((s) => ({
          instruction: s.instruction || "Continue",
          distanceMeters: Math.round(s.distance ?? 0),
          durationSeconds: Math.round(s.duration ?? 0),
        })),
      };
    } catch (err) {
      lastError = err instanceof Error ? err.message : "OpenRouteService error";
      if (attempt < maxAttempts) {
        await new Promise((r) => setTimeout(r, 700 * attempt));
      }
    }
  }

  return fallbackRoute(origin, destination, lastError);
}
