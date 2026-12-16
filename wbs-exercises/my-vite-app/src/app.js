import Leaflet from "leaflet";
import "leaflet/dist/leaflet.css";

console.log(Leaflet);

const WBS = [52.457131, 13.54007]; // WBS coordinates
const map = Leaflet.map("map").setView(WBS, 13); // Initialize the map and set the view to WBS coordinates with zoom level 13

Leaflet.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map); // Add OpenStreetMap tile layer to the map

const marker = Leaflet.marker(WBS).addTo(map); // Add a marker at WBS coordinates
marker.bindPopup("<b>WBS Coding School</b><br>Berlin, Germany").openPopup(); // Bind a popup to the marker
