"use client";

import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { mallConfig } from "@/data/mall";

const position: [number, number] = [50.4387, 30.5232];

const pinIcon = L.divIcon({
  className: "",
  html: `<div style="
    width:34px;height:34px;border-radius:50% 50% 50% 0;
    background:hsl(${mallConfig.colors.light.accent});
    transform:rotate(-45deg);
    box-shadow:0 4px 10px rgba(0,0,0,0.35);
    border:2px solid white;
  "></div>`,
  iconSize: [34, 34],
  iconAnchor: [17, 34],
});

export function MallMapInner() {
  return (
    <MapContainer
      center={position}
      zoom={16}
      scrollWheelZoom={false}
      dragging={true}
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={position} icon={pinIcon}>
        <Popup>
          <span className="font-semibold">{mallConfig.brand.fullName}</span>
          <br />
          {mallConfig.contact.address}
        </Popup>
      </Marker>
    </MapContainer>
  );
}
