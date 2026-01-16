import React, { useState, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './LocationPicker.css';

// Fix for default marker icons
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});

// Custom selected location icon
const selectedIcon = L.divIcon({
    className: '',
    html: '<div class="selected-location-marker"></div>',
    iconSize: [20, 20],
    iconAnchor: [10, 10],
});

// Manipur center
const MANIPUR_CENTER: [number, number] = [24.6637, 93.9063];

interface LocationPickerProps {
    value: [number, number] | null;
    onChange: (position: [number, number] | null) => void;
    label?: string;
}

// Component to handle map clicks
const MapClickHandler: React.FC<{
    onLocationSelect: (pos: [number, number]) => void;
}> = ({ onLocationSelect }) => {
    useMapEvents({
        click: (e) => {
            onLocationSelect([e.latlng.lat, e.latlng.lng]);
        },
    });
    return null;
};

export const LocationPicker: React.FC<LocationPickerProps> = ({
    value,
    onChange,
    label = '📍 Select Location on Map'
}) => {
    const [isLocating, setIsLocating] = useState(false);

    const handleMapClick = useCallback((position: [number, number]) => {
        onChange(position);
    }, [onChange]);

    const handleUseMyLocation = () => {
        if (!navigator.geolocation) {
            alert('Geolocation not supported');
            return;
        }

        setIsLocating(true);
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                onChange([pos.coords.latitude, pos.coords.longitude]);
                setIsLocating(false);
            },
            (err) => {
                console.error('Location error:', err);
                setIsLocating(false);
            },
            { enableHighAccuracy: true }
        );
    };

    const handleClear = () => {
        onChange(null);
    };

    return (
        <div className="location-picker">
            <label className="location-picker-label">{label}</label>

            <div className="location-picker-map">
                <div className="location-picker-hint">
                    <span>👆</span>
                    <span>Click on the map to select location</span>
                </div>

                <MapContainer
                    center={value || MANIPUR_CENTER}
                    zoom={value ? 14 : 9}
                    style={{ height: '100%', width: '100%' }}
                    zoomControl={true}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    <MapClickHandler onLocationSelect={handleMapClick} />

                    {value && (
                        <Marker position={value} icon={selectedIcon} />
                    )}
                </MapContainer>
            </div>

            <div className="location-picker-coords">
                {value ? (
                    <>
                        <div className="location-picker-coord">
                            <span className="location-picker-coord-label">Lat:</span>
                            <span className="location-picker-coord-value">{value[0].toFixed(6)}</span>
                        </div>
                        <div className="location-picker-coord">
                            <span className="location-picker-coord-label">Lng:</span>
                            <span className="location-picker-coord-value">{value[1].toFixed(6)}</span>
                        </div>
                    </>
                ) : (
                    <span style={{ color: 'var(--text-muted)', fontSize: 'var(--font-size-sm)' }}>
                        No location selected
                    </span>
                )}

                <div className="location-picker-actions">
                    <button
                        type="button"
                        className="location-picker-btn location-picker-btn-locate"
                        onClick={handleUseMyLocation}
                        disabled={isLocating}
                    >
                        {isLocating ? '⏳' : '📍'} Use My Location
                    </button>
                    {value && (
                        <button
                            type="button"
                            className="location-picker-btn location-picker-btn-clear"
                            onClick={handleClear}
                        >
                            ✕ Clear
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};
