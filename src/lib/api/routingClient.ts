import { backendFetch, isExpressBackendConfigured } from "@/lib/api/backendClient";

export interface LatLng {
  lat: number;
  lng: number;
}

export interface RouteStep {
  instruction: string;
  distanceMeters: number;
  durationSeconds: number;
}

export interface DirectionsResponse {
  mode: "openrouteservice" | "fallback";
  distanceMeters: number;
  distanceKm: number;
  durationSeconds: number;
  etaMinutes: number;
  coordinates: Array<[number, number]>;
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

function localFallbackRoute(origin: LatLng, destination: LatLng): DirectionsResponse {
  const roadMeters = Math.max(150, Math.round(haversineMeters(origin, destination) * 1.32));
  const distanceKm = Number((roadMeters / 1000).toFixed(2));
  const durationSeconds = Math.max(60, Math.round((distanceKm / 22) * 3600));
  const etaMinutes = Math.max(1, Math.round(durationSeconds / 60));

  return {
    mode: "fallback",
    distanceMeters: roadMeters,
    distanceKm,
    durationSeconds,
    etaMinutes,
    coordinates: [
      [origin.lng, origin.lat],
      [(origin.lng + destination.lng) / 2, (origin.lat + destination.lat) / 2 + 0.002],
      [destination.lng, destination.lat],
    ],
    steps: [
      {
        instruction: "Proceed along Dhaka collection corridor",
        distanceMeters: roadMeters,
        durationSeconds,
      },
    ],
    reason: "Offline fallback route.",
  };
}

export async function fetchDrivingRoute(
  origin: LatLng,
  destination: LatLng
): Promise<DirectionsResponse> {
  if (!isExpressBackendConfigured()) {
    return localFallbackRoute(origin, destination);
  }

  try {
    return await backendFetch<DirectionsResponse>("/api/routes/directions", {
      method: "POST",
      body: JSON.stringify({ origin, destination }),
    });
  } catch {
    return localFallbackRoute(origin, destination);
  }
}
