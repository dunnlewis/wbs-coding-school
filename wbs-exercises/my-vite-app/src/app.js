import Leaflet from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIconUrl from "leaflet/dist/images/marker-icon.png";
import markerIcon2xUrl from "leaflet/dist/images/marker-icon-2x.png";
import markerShadowUrl from "leaflet/dist/images/marker-shadow.png";

// Leaflet's default marker images break under bundlers like Vite,
// so we import them and build the icon ourselves.
const markerIcon = Leaflet.icon({
  iconUrl: markerIconUrl,
  iconRetinaUrl: markerIcon2xUrl,
  shadowUrl: markerShadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41], // the point of the pin sits on the location
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

console.log(Leaflet);

const WBS = [52.457131, 13.54007]; // WBS coordinates

const myLocations = [
  {
    name: "Alexanderplatz",
    location: [52.521918, 13.413215],
    description:
      "<center><b>Alexanderplatz</b><br>The most famous square in Berlin</center>",
  },
  {
    name: "Brandenburg Gate",
    location: [52.516275, 13.377704],
    description:
      "<center><b>Brandenburg Gate</b><br>The most famous gate in Berlin</center>",
  },
  {
    name: "Berlin Wall",
    location: [52.507541, 13.39032],
    description:
      "<center><b>Berlin Wall</b><br>The most famous wall in Berlin</center>",
  },
  {
    name: "WBS CODING SCHOOL",
    location: [52.457131, 13.54007],
    description: "<center><b>WBS Coding School</b><br>Berlin, Germany</center>",
  },
];

const map = Leaflet.map("map").setView(WBS, 13); // Initialize the map and set the view to WBS coordinates with zoom level 13

Leaflet.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map); // Add OpenStreetMap tile layer to the map

/* const marker = Leaflet.marker(WBS, { icon: markerIcon }).addTo(map); // Add a marker at WBS coordinates
marker.bindPopup("<b>WBS Coding School</b><br>Berlin, Germany").openPopup(); // Bind a popup to the marker */

// Add markers to the map with a popup
myLocations.forEach((location) => {
  Leaflet.marker(location.location, { icon: markerIcon })
    .bindPopup(location.description)
    .addTo(map)
    .openPopup();
});

// Set the view to the bounds of all markers
const bounds = Leaflet.latLngBounds(
  myLocations.map((location) => location.location),
);
map.fitBounds(bounds);
