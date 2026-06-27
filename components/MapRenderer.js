import React from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'

// Leaflet marker icon fix
if (typeof window !== 'undefined') {
  delete L.Icon.Default.prototype._getIconUrl
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png'
  })
}

export default function MapRenderer() {
  // Antalya Muratpaşa koordinatları
  const position = [36.889953, 30.682501]

  return (
    <div style={{ height: '500px', width: '100%', position: 'relative', zIndex: 0 }}>
      <MapContainer
        center={position}
        zoom={15}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <Marker position={position}>
          <Popup>
            <div style={{ textAlign: 'center', minWidth: '150px' }}>
              <strong style={{ display: 'block', marginBottom: '6px', fontSize: '14px' }}>İzci Toptan Gıda</strong>
              <p style={{ fontSize: '12px', marginBottom: '6px', color: '#555' }}>Antalya Muratpaşa<br />Toptan Gıda Merkezi</p>
              <a href="tel:+905378292292" style={{ color: '#059669', fontSize: '12px', fontWeight: 'bold' }}>
                +90 537 829 22 92
              </a>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  )
}
