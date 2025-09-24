import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import carIconImg from "../assets/car.png"; 


const TrackVehicle = () => {
  const [vehicle, setVehicle] = useState({ lat: 28.6139, lng: 77.209 }); 

  useEffect(() => {
    const interval = setInterval(() => {
      setVehicle(prev => ({
        ...prev,
        lat: prev.lat + Math.random() * 0.001 - 0.0005,
        lng: prev.lng + Math.random() * 0.001 - 0.0005,
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const pinIcon = L.divIcon({
    className: "custom-pin",
    html: `
      <div class="pin">
        <img src="${carIconImg}" alt="car" class="car-icon"/>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 40],
  });

  return (
    <>
      <style>
        {`
          .custom-pin .pin {
            width: 30px;
            height: 30px;
            background: red;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            position: relative;
          }
          .custom-pin .car-icon {
            width: 15px;
            height: 15px;
            position: absolute;
            top: 7px;
            left: 7px;
            transform: rotate(45deg);
          }
        `}
      </style>

      <MapContainer
        center={[vehicle.lat, vehicle.lng]}
        zoom={13}
        style={{ height: "500px", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        <Marker position={[vehicle.lat, vehicle.lng]} icon={pinIcon}>
          <Popup>Vehicle here!</Popup>
        </Marker>
      </MapContainer>
    </>
  );
};

export default TrackVehicle;
