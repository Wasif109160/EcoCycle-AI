export const GOOGLE_MAPS_LIGHT_STYLE: google.maps.MapTypeStyle[] = [
  { elementType: "geometry", stylers: [{ color: "#f1f5f9" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#ffffff" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#475569" }] },
  {
    featureType: "administrative.locality",
    elementType: "labels.text.fill",
    stylers: [{ color: "#0f172a" }],
  },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: "#d1fae5" }],
  },
  {
    featureType: "poi.park",
    elementType: "labels.text.fill",
    stylers: [{ color: "#047857" }],
  },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#ffffff" }],
  },
  {
    featureType: "road",
    elementType: "geometry.stroke",
    stylers: [{ color: "#e2e8f0" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry",
    stylers: [{ color: "#fef9c3" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry.stroke",
    stylers: [{ color: "#fde68a" }],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#bae6fd" }],
  },
  {
    featureType: "water",
    elementType: "labels.text.fill",
    stylers: [{ color: "#0369a1" }],
  },
];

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
