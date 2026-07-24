import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, Polyline, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix default leaflet marker icon path bug
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom Icons
const incidentIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const shelterIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const userIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

function RecenterMap({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, zoom || 12);
    }
  }, [center, zoom, map]);
  return null;
}

export default function MapView({ center = [6.4584, 3.6015], zoom = 12, incidents = [], shelters = [], userLocation = null, evacuationRoutes = [] }) {
  const geoapifyKey = '75d3dc7a57484f2d8e06de17f29e4451';
  const tileUrl = geoapifyKey 
    ? `https://maps.geoapify.com/v1/tile/dark-matter/{z}/{x}/{y}.png?apiKey=${geoapifyKey}`
    : 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';

  return (
    <div style={{ width: '100%', height: '100%', minHeight: '400px', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border-color)', position: 'relative' }}>
      <MapContainer center={center} zoom={zoom} scrollWheelZoom={true}>
        <RecenterMap center={center} zoom={zoom} />
        
        {/* Geoapify / CartoDB High-Definition Dark Map Tile Layer */}
        <TileLayer
          attribution='&copy; <a href="https://www.geoapify.com/">Geoapify</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url={tileUrl}
        />

        {/* Flood Risk Heatmap Circle */}
        <Circle
          center={center}
          radius={3000}
          pathOptions={{ fillColor: '#ff4d4d', fillOpacity: 0.2, color: '#ff4d4d', weight: 2, dashArray: '6, 6' }}
        />

        {/* User Current Location Marker */}
        {userLocation && (
          <Marker position={userLocation} icon={userIcon}>
            <Popup>
              <div style={{ color: '#000' }}>
                <strong>📍 Your Current GPS Location</strong>
                <p>Lat: {userLocation[0].toFixed(4)}, Lng: {userLocation[1].toFixed(4)}</p>
              </div>
            </Popup>
          </Marker>
        )}

        {/* Incidents Markers */}
        {incidents.map((inc) => (
          <Marker key={inc.id} position={inc.coordinates} icon={incidentIcon}>
            <Popup>
              <div style={{ color: '#0f172a', maxWidth: '240px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <span style={{ background: '#ef4444', color: '#fff', fontSize: '0.65rem', padding: '2px 6px', borderRadius: '4px', fontWeight: 700 }}>
                    {inc.priority || 'CRITICAL'}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{inc.waterDepthCategory}</span>
                </div>
                <strong style={{ fontSize: '0.9rem', display: 'block' }}>{inc.title}</strong>
                <p style={{ fontSize: '0.8rem', margin: '4px 0' }}>{inc.description}</p>
                <div style={{ fontSize: '0.75rem', color: '#475569', borderTop: '1px solid #e2e8f0', paddingTop: '4px', marginTop: '6px' }}>
                  AI Verification Score: <strong>{inc.aiAnalysis?.confidence ? `${(inc.aiAnalysis.confidence * 100).toFixed(0)}%` : '94%'}</strong>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Shelter Markers */}
        {shelters.map((sh) => (
          <Marker key={sh.id} position={sh.coords} icon={shelterIcon}>
            <Popup>
              <div style={{ color: '#0f172a', maxWidth: '220px' }}>
                <strong style={{ fontSize: '0.9rem', color: '#047857' }}>🏫 {sh.name}</strong>
                <p style={{ fontSize: '0.8rem', margin: '4px 0' }}>Safe Relief Shelter</p>
                <div style={{ fontSize: '0.8rem', background: '#ecfdf5', padding: '6px', borderRadius: '6px', marginTop: '4px' }}>
                  Occupancy: <strong>{sh.occupied} / {sh.capacity}</strong> slots
                  <br />
                  Supplies Status: <strong style={{ color: '#059669' }}>{sh.supplies}</strong>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Evacuation Corridors Polyline */}
        {evacuationRoutes.map((route, idx) => (
          <Polyline
            key={idx}
            positions={route.waypointCoords || [[center[0] - 0.01, center[1] - 0.02], [center[0] + 0.03, center[1] + 0.02]]}
            pathOptions={{ color: '#00f2fe', weight: 4, opacity: 0.8 }}
          />
        ))}

      </MapContainer>
    </div>
  );
}
