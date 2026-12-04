import type { StyleSpecification } from "maplibre-gl";

export const OSM_RASTER_STYLE: StyleSpecification = {
  version: 8,
  sources: {
    osm: {
      type: "raster",
      tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
      tileSize: 256,
      attribution: "© OpenStreetMap contributors",
    },
  },
  layers: [
    {
      id: "osm-tiles",
      type: "raster",
      source: "osm",
      minzoom: 0,
      maxzoom: 19,
    },
  ],
};

export const DHAKA_LOCATIONS = [
  { name: "Dhanmondi 27", lat: 23.7511, lng: 90.3742, x: 34, y: 56 },
  { name: "Mirpur 10", lat: 23.8069, lng: 90.3687, x: 26, y: 24 },
  { name: "Gulshan 1/2", lat: 23.7925, lng: 90.4078, x: 68, y: 34 },
  { name: "Banani", lat: 23.7937, lng: 90.4066, x: 56, y: 28 },
  { name: "Uttara", lat: 23.8759, lng: 90.3795, x: 48, y: 12 },
  { name: "Mohammadpur", lat: 23.7662, lng: 90.3589, x: 18, y: 48 },
  { name: "Bashundhara", lat: 23.8191, lng: 90.4526, x: 84, y: 22 },
  { name: "Motijheel", lat: 23.733, lng: 90.4172, x: 64, y: 78 },
];

export const DHAKA_STREETS = [
  { name: "Mirpur Road", x: 28, y: 42, rotate: -72 },
  { name: "Airport Road", x: 52, y: 19, rotate: -78 },
  { name: "Pragati Sarani", x: 78, y: 38, rotate: -82 },
  { name: "DIT Road", x: 66, y: 58, rotate: -75 },
  { name: "Gulshan Avenue", x: 63, y: 31, rotate: 12 },
  { name: "Uttara Sector 7", x: 46, y: 15, rotate: 0 },
  { name: "Dhanmondi 27", x: 37, y: 53, rotate: 0 },
];
