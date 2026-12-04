



"use client";

import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import {
  Layers,
  Navigation,
  Plus,
  Minus,
  Crosshair,
  Truck,
  MapPin,
  Search,
  Compass,
  Star,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useDemoMode } from "@/components/providers/DemoModeProvider";
import {
  DHAKA_LOCATIONS,
  DHAKA_STREETS,
  OSM_RASTER_STYLE,
} from "@/components/maps/MapLocations";
import { fetchDrivingRoute } from "@/lib/api/routingClient";

interface MapVehicle {
  id: string;
  name: string;
  plate: string;
  eta: string;
  rating: number;
  x: number;
  y: number;
  heading: number;
  status: string;
}

const DhakaVectorBase = memo(function DhakaVectorBase({
  trafficLayer,
  showRoute,
  destX,
  destY,
}: {
  trafficLayer: boolean;
  showRoute: boolean;
  destX: number;
  destY: number;
}) {
  return (
    <svg
      viewBox="0 0 1000 620"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="uberBlueRoute" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>

      <rect width="1000" height="620" fill="#F1F5F9" />

      {/* Buriganga & Hatirjheel Water (Soft Sky) */}
      <path
        d="M 0 540 Q 250 580 520 555 T 1000 590 L 1000 620 L 0 620 Z"
        fill="#BAE6FD"
      />
      <path
        d="M 480 235 Q 580 250 670 290 Q 610 315 470 270 Z"
        fill="#BAE6FD"
      />

      {/* Soft Urban Blocks */}
      <g fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="1.2">
        <rect x="70" y="60" width="165" height="115" rx="8" />
        <rect x="255" y="60" width="185" height="115" rx="8" />
        <rect x="460" y="60" width="175" height="115" rx="8" />
        <rect x="655" y="60" width="190" height="115" rx="8" />
        <rect x="70" y="195" width="165" height="135" rx="8" />
        <rect x="255" y="195" width="185" height="135" rx="8" />
        <rect x="460" y="195" width="175" height="135" rx="8" />
        <rect x="655" y="195" width="190" height="135" rx="8" />
        <rect x="70" y="350" width="165" height="130" rx="8" />
        <rect x="255" y="350" width="185" height="130" rx="8" />
        <rect x="460" y="350" width="175" height="130" rx="8" />
        <rect x="655" y="350" width="190" height="130" rx="8" />
      </g>

      {/* Mint Green Parks */}
      <rect x="300" y="310" width="80" height="50" rx="10" fill="#A7F3D0" />
      <rect x="490" y="385" width="90" height="65" rx="10" fill="#A7F3D0" />

      {/* Crisp White Major Dhaka Roads */}
      <g stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round">
        <line x1="250" y1="0" x2="360" y2="620" />
        <line x1="485" y1="0" x2="540" y2="340" />
        <line x1="765" y1="0" x2="720" y2="620" />
        <line x1="650" y1="190" x2="640" y2="620" />
        <line x1="0" y1="185" x2="1000" y2="185" />
        <line x1="0" y1="340" x2="1000" y2="340" />
        <line x1="0" y1="490" x2="1000" y2="490" />
      </g>

      {/* OpenStreetMap / Vector Traffic Layer */}
      {trafficLayer && (
        <g fill="none" strokeWidth="4" strokeLinecap="round" opacity="0.9">
          <line x1="265" y1="100" x2="310" y2="340" stroke="#10B981" />
          <line x1="312" y1="345" x2="335" y2="465" stroke="#F59E0B" />
          <line x1="495" y1="70" x2="525" y2="230" stroke="#EF4444" />
          <line x1="528" y1="235" x2="640" y2="235" stroke="#10B981" />
          <line x1="755" y1="120" x2="735" y2="380" stroke="#F59E0B" />
        </g>
      )}

      {/* Directions Route */}
      {showRoute && (
        <>
          <path
            d={`M 560 185 Q 480 265 415 310 T ${destX * 10} ${destY * 6.2}`}
            fill="none"
            stroke="rgba(2,132,199,0.22)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <motion.path
            d={`M 560 185 Q 480 265 415 310 T ${destX * 10} ${destY * 6.2}`}
            fill="none"
            stroke="url(#uberBlueRoute)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="10 8"
            animate={{ strokeDashoffset: [0, -36] }}
            transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }}
          />
        </>
      )}
    </svg>
  );
});

export function LiveUberMap({
  mode = "customer",
  className,
  showControls = true,
  showSearchBar = true,
  onSelectMarker,
}: {
  mode?: "customer" | "recycler" | "tracking" | "hubs";
  className?: string;
  showControls?: boolean;
  showSearchBar?: boolean;
  onSelectMarker?: (label: string) => void;
}) {
  const { demoMode } = useDemoMode();
  const prefersReducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const customerMarkerRef = useRef<maplibregl.Marker | null>(null);
  const recyclerMarkerRef = useRef<maplibregl.Marker | null>(null);

  const [isVisible, setIsVisible] = useState(true);
  const [mapReady, setMapReady] = useState(false);
  const [mapError, setMapError] = useState(false);
  const [trafficLayer, setTrafficLayer] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [tick, setTick] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeLocation, setActiveLocation] = useState(DHAKA_LOCATIONS[0]);
  const [routeEtaMins, setRouteEtaMins] = useState<number | null>(null);
  const [routeDistanceKm, setRouteDistanceKm] = useState<number>(1.8);
  const [selectedPin, setSelectedPin] = useState<string | null>(
    mode === "tracking" || mode === "customer" ? "DHK-402" : null
  );

  // Recycler starting point (Gulshan 1/2 hub)
  const recyclerOrigin = useMemo(() => ({ lat: 23.7925, lng: 90.4078 }), []);

  useEffect(() => {
    if (!mapContainerRef.current) return;
    // Skip WebGL init in non-browser/jsdom test environments
    if (typeof window === "undefined" || !("WebGLRenderingContext" in window)) {
      return;
    }

    let cancelled = false;
    let map: maplibregl.Map | null = null;

    try {
      map = new maplibregl.Map({
        container: mapContainerRef.current,
        style: OSM_RASTER_STYLE,
        center: [activeLocation.lng, activeLocation.lat],
        zoom: 13.5,
        attributionControl: false,
      });

      map.on("load", () => {
        if (cancelled || !map) return;

        map.addSource("ors-route", {
          type: "geojson",
          data: {
            type: "Feature",
            properties: {},
            geometry: {
              type: "LineString",
              coordinates: [
                [recyclerOrigin.lng, recyclerOrigin.lat],
                [activeLocation.lng, activeLocation.lat],
              ],
            },
          },
        });

        map.addLayer({
          id: "ors-route-line",
          type: "line",
          source: "ors-route",
          layout: {
            "line-join": "round",
            "line-cap": "round",
          },
          paint: {
            "line-color": "#0284C7",
            "line-width": 5,
            "line-opacity": 0.9,
          },
        });

        const customerEl = document.createElement("div");
        customerEl.className =
          "w-4 h-4 rounded-full bg-sky-600 border-2 border-white shadow-md";
        customerMarkerRef.current = new maplibregl.Marker({ element: customerEl })
          .setLngLat([activeLocation.lng, activeLocation.lat])
          .addTo(map);

        const recyclerEl = document.createElement("div");
        recyclerEl.className =
          "w-7 h-7 rounded-xl bg-emerald-600 border-2 border-white shadow-md flex items-center justify-center text-white text-[10px] font-bold";
        recyclerEl.textContent = "EV";
        recyclerMarkerRef.current = new maplibregl.Marker({ element: recyclerEl })
          .setLngLat([recyclerOrigin.lng, recyclerOrigin.lat])
          .addTo(map);

        mapRef.current = map;
        setMapReady(true);
        setMapError(false);
      });

      map.on("error", () => {
        if (!cancelled && !mapRef.current) {
          setMapReady(false);
          setMapError(true);
        }
      });
    } catch {
      queueMicrotask(() => {
        if (!cancelled) {
          setMapReady(false);
          setMapError(true);
        }
      });
    }

    return () => {
      cancelled = true;
      customerMarkerRef.current?.remove();
      recyclerMarkerRef.current?.remove();
      map?.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fetch OpenRouteService Directions V2 route via backend whenever destination changes
  useEffect(() => {
    let cancelled = false;

    async function loadRoute() {
      const route = await fetchDrivingRoute(recyclerOrigin, {
        lat: activeLocation.lat,
        lng: activeLocation.lng,
      });
      if (cancelled) return;

      setRouteEtaMins(route.etaMinutes);
      setRouteDistanceKm(route.distanceKm);

      const map = mapRef.current;
      if (map && map.isStyleLoaded()) {
        const src = map.getSource("ors-route") as maplibregl.GeoJSONSource | undefined;
        src?.setData({
          type: "Feature",
          properties: {},
          geometry: {
            type: "LineString",
            coordinates: route.coordinates,
          },
        });
        customerMarkerRef.current?.setLngLat([activeLocation.lng, activeLocation.lat]);
        map.flyTo({ center: [activeLocation.lng, activeLocation.lat], zoom: 13.5 });
      }
    }

    void loadRoute();
    return () => {
      cancelled = true;
    };
  }, [activeLocation, recyclerOrigin]);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !isVisible) return;
    const id = setInterval(() => {
      setTick((t) => (t + 1) % 100);
    }, 150);
    return () => clearInterval(id);
  }, [prefersReducedMotion, isVisible]);

  const progress = (tick % 100) / 100;
  const primaryX = 56 - progress * 22;
  const primaryY = 30 + Math.sin(progress * Math.PI * 0.5) * 14 + progress * 12;
  const baseEta = routeEtaMins ?? 4;
  const etaMins = demoMode ? 4 : Math.max(1, Math.round(baseEta - progress * Math.max(1, baseEta - 1)));
  const distanceKm = demoMode ? 1.8 : routeDistanceKm;

  const vehicles: MapVehicle[] = useMemo(
    () => [
      {
        id: "DHK-402",
        name: "Tanvir Ahmed",
        plate: "DHK-402",
        eta: `${etaMins} min`,
        rating: 4.96,
        x: primaryX,
        y: primaryY,
        heading: 140,
        status: "Arriving in 4 min",
      },
      {
        id: "DHK-118",
        name: "Nusrat Jahan",
        plate: "DHK-118",
        eta: "7 min",
        rating: 4.99,
        x: 68 - Math.sin(tick * 0.05) * 3,
        y: 34 + Math.cos(tick * 0.05) * 3,
        heading: 115,
        status: "Nearby • Gulshan",
      },
      {
        id: "DHK-209",
        name: "Rafiqul Islam",
        plate: "DHK-209",
        eta: "9 min",
        rating: 4.92,
        x: 26 + Math.cos(tick * 0.04) * 3,
        y: 24 - Math.sin(tick * 0.04) * 2,
        heading: -20,
        status: "Nearby • Mirpur 10",
      },
    ],
    [etaMins, primaryX, primaryY, tick]
  );

  const filteredLocations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return DHAKA_LOCATIONS.filter((loc) => loc.name.toLowerCase().includes(q));
  }, [searchQuery]);

  const pickupPins = useMemo(() => {
    if (mode === "recycler") {
      return [
        { id: "JOB-771", label: "Banani Rd 11 • ৳640", x: 56, y: 28, surge: "1.4x" },
        { id: "JOB-772", label: "Uttara Sec 7 • ৳720", x: 48, y: 12, surge: "1.2x" },
        { id: "JOB-773", label: "Gulshan 2 • ৳3,450", x: 68, y: 34, surge: "1.65x" },
      ];
    }
    if (mode === "hubs") {
      return [
        { id: "HUB-1", label: "Dhanmondi 27 Smart Bin • 87% Full", x: 34, y: 56, surge: "PICKUP" },
        { id: "HUB-2", label: "Mirpur 10 Hub • 93% Full", x: 26, y: 24, surge: "URGENT" },
        { id: "HUB-3", label: "Gulshan 1/2 Drop • 54% Free", x: 68, y: 34, surge: "24/7" },
      ];
    }
    return [
      {
        id: "PICKUP-HOME",
        label: `${activeLocation.name} (Pickup)`,
        x: activeLocation.x,
        y: activeLocation.y,
        surge: "LIVE",
      },
    ];
  }, [mode, activeLocation]);

  const handleZoomIn = useCallback(() => {
    setZoom((z) => Math.min(1.35, +(z + 0.15).toFixed(2)));
    if (mapRef.current) {
      mapRef.current.zoomIn();
    }
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoom((z) => Math.max(0.85, +(z - 0.15).toFixed(2)));
    if (mapRef.current) {
      mapRef.current.zoomOut();
    }
  }, []);

  const handleRecenter = useCallback(() => {
    setZoom(1);
    mapRef.current?.flyTo({
      center: [activeLocation.lng, activeLocation.lat],
      zoom: 13.5,
      bearing: 0,
    });
  }, [activeLocation]);

  return (
    <div
      ref={wrapperRef}
      className={cn(
        "relative w-full h-full min-h-[380px] sm:min-h-[420px] overflow-hidden rounded-[24px] border border-white/90 bg-slate-100 shadow-sm select-none",
        className
      )}
    >
      <div ref={mapContainerRef} className="absolute inset-0 w-full h-full z-0" />

      {!mapReady && (
        <motion.div
          animate={{ scale: zoom }}
          transition={{ type: "spring", stiffness: 220, damping: 28 }}
          className="relative w-full h-full origin-center"
        >
          <DhakaVectorBase
            trafficLayer={trafficLayer}
            showRoute={mode === "customer" || mode === "tracking" || mode === "recycler"}
            destX={activeLocation.x}
            destY={activeLocation.y}
          />

          {DHAKA_STREETS.map((st) => (
            <div
              key={st.name}
              style={{
                left: `${st.x}%`,
                top: `${st.y}%`,
                transform: `translate(-50%, -50%) rotate(${st.rotate}deg)`,
              }}
              className="absolute text-[10px] font-semibold text-slate-600 tracking-wide pointer-events-none whitespace-nowrap"
            >
              {st.name}
            </div>
          ))}

          {DHAKA_LOCATIONS.map((loc) => (
            <button
              key={loc.name}
              type="button"
              onClick={() => setActiveLocation(loc)}
              style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
              className={cn(
                "absolute -translate-x-1/2 -translate-y-1/2 px-2 py-0.5 rounded-md text-[10px] font-semibold pointer-events-auto cursor-pointer transition-colors",
                activeLocation.name === loc.name
                  ? "bg-sky-600 text-white shadow-sm"
                  : "text-slate-700 hover:bg-white/80"
              )}
            >
              {loc.name}
            </button>
          ))}

          <div
            style={{ left: `${activeLocation.x}%`, top: `${activeLocation.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none"
            aria-hidden="true"
          >
            <span className="absolute -inset-4 rounded-full bg-sky-500/30 animate-ping" />
            <span className="relative block w-4 h-4 rounded-full bg-sky-600 border-2 border-white shadow-md" />
          </div>

          {pickupPins.map((pin) => (
            <button
              key={pin.id}
              type="button"
              aria-label={`Select pickup marker ${pin.label}`}
              onClick={() => {
                setSelectedPin(pin.id);
                onSelectMarker?.(pin.label);
              }}
              style={{ left: `${pin.x}%`, top: `${pin.y - 4}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-20"
            >
              <div className="relative flex flex-col items-center">
                <div className="px-2.5 py-1 mb-1 rounded-full bg-white/95 border border-emerald-200 text-[11px] font-semibold text-slate-900 shadow-md whitespace-nowrap flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  {pin.label}
                  <span className="text-emerald-700 font-bold">{pin.surge}</span>
                </div>
                <div className="w-7 h-7 rounded-full bg-emerald-600 flex items-center justify-center shadow-md border-2 border-white">
                  <MapPin className="w-3.5 h-3.5 text-white" />
                </div>
              </div>
            </button>
          ))}

          {mode !== "hubs" &&
            vehicles.map((v) => (
              <button
                key={v.id}
                type="button"
                aria-label={`Select recycler ${v.name}, ETA ${v.eta}`}
                onClick={() => setSelectedPin(v.id)}
                style={{ left: `${v.x}%`, top: `${v.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer transition-all duration-150"
              >
                <div className="relative flex flex-col items-center">
                  {v.id === "DHK-402" && (
                    <div className="mb-1 px-2.5 py-0.5 rounded-full bg-sky-600 text-white text-[10px] font-bold shadow-md border border-white whitespace-nowrap">
                      ETA {v.eta} • {distanceKm} km
                    </div>
                  )}
                  <div
                    className={cn(
                      "w-9 h-9 rounded-xl flex items-center justify-center border shadow-md transition-transform",
                      v.id === "DHK-402"
                        ? "bg-emerald-600 border-white text-white"
                        : "bg-white border-slate-200 text-slate-700"
                    )}
                    style={{ transform: `rotate(${v.heading}deg)` }}
                  >
                    <Truck className="w-4 h-4" />
                  </div>
                  {selectedPin === v.id && (
                    <div className="mt-1.5 px-2.5 py-1 rounded-lg bg-white/95 border border-emerald-200 text-[11px] whitespace-nowrap shadow-lg flex items-center gap-1.5">
                      <span className="font-semibold text-slate-900">{v.name}</span>
                      <span className="text-amber-600 flex items-center gap-0.5 font-semibold">
                        <Star className="w-2.5 h-2.5 fill-amber-500" /> {v.rating}
                      </span>
                    </div>
                  )}
                </div>
              </button>
            ))}
        </motion.div>
      )}

      {showSearchBar && (
        <div className="absolute top-3 left-3 right-14 z-30 max-w-md">
          <div className="glass-panel rounded-2xl px-3.5 py-2 flex items-center gap-2">
            <Search className="w-4 h-4 text-emerald-600 shrink-0" />
            <input
              aria-label="Search Pickup Location"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Pickup Location (Dhanmondi, Gulshan...)"
              className="w-full bg-transparent text-xs text-slate-900 placeholder:text-slate-500 focus:outline-none"
            />
            <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-[10px] font-semibold text-emerald-800 shrink-0">
              {mapReady ? "OSM Live" : "Dhaka Map"}
            </span>
          </div>
          {filteredLocations.length > 0 && (
            <div className="mt-1.5 glass-panel rounded-xl p-1.5 space-y-1 max-h-40 overflow-y-auto">
              {filteredLocations.map((loc) => (
                <button
                  key={loc.name}
                  type="button"
                  onClick={() => {
                    setActiveLocation(loc);
                    setSearchQuery("");
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-emerald-50 text-xs text-slate-900 flex items-center justify-between cursor-pointer"
                >
                  <span>{loc.name}, Dhaka</span>
                  <span className="text-[10px] font-semibold text-emerald-700">Select</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {mapError && (
        <div className="absolute top-16 left-3 z-30 glass-panel px-3 py-1.5 rounded-xl border border-amber-300 text-[11px] font-medium text-amber-900">
          OpenStreetMap tiles unavailable. Showing offline interactive Dhaka map.
        </div>
      )}

      {showControls && (
        <div className="absolute top-3 right-3 z-30 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => setTrafficLayer((v) => !v)}
            aria-label="Toggle Traffic Layer"
            className={cn(
              "glass-panel w-10 h-10 rounded-xl flex items-center justify-center transition-colors cursor-pointer",
              trafficLayer ? "text-emerald-700 border-emerald-300" : "text-slate-600"
            )}
          >
            <Layers className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleZoomIn}
            aria-label="Zoom In"
            className="glass-panel w-10 h-10 rounded-xl flex items-center justify-center text-slate-700 hover:text-slate-950 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            aria-label="Zoom Out"
            className="glass-panel w-10 h-10 rounded-xl flex items-center justify-center text-slate-700 hover:text-slate-950 cursor-pointer"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleRecenter}
            aria-label="Locate Me"
            className="glass-panel w-10 h-10 rounded-xl flex items-center justify-center text-sky-600 hover:text-sky-700 cursor-pointer"
          >
            <Crosshair className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleRecenter}
            aria-label="Reset Compass North"
            className="glass-panel w-10 h-10 rounded-xl flex items-center justify-center text-slate-600 hover:text-slate-950 cursor-pointer"
          >
            <Compass className="w-4 h-4" />
          </button>
        </div>
      )}

      {mode !== "hubs" && (
        <div className="absolute bottom-3 left-3 z-30 glass-panel px-3.5 py-2 rounded-2xl flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-emerald-100 border border-emerald-200 flex items-center justify-center">
            <Navigation className="w-3.5 h-3.5 text-emerald-700" />
          </div>
          <div>
            <div className="text-[10px] text-slate-600 font-medium uppercase tracking-wider">
              EcoCycle AI • {activeLocation.name}
            </div>
            <div className="text-xs font-bold text-slate-900">
              ETA {etaMins} min • <span className="text-emerald-700">{distanceKm} km</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
