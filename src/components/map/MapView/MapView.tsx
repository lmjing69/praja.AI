import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './MapView.css';

// Fix for default marker icons in React-Leaflet
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});

// Custom marker icons by priority
const createCustomIcon = (color: string) => {
    return L.divIcon({
        className: 'custom-marker',
        html: `<div style="
      width: 30px;
      height: 30px;
      background: ${color};
      border: 3px solid white;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      box-shadow: 0 4px 10px rgba(0,0,0,0.3);
    "></div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 30],
        popupAnchor: [0, -30],
    });
};

const PRIORITY_ICONS = {
    critical: createCustomIcon('#ef4444'),
    high: createCustomIcon('#ff6b35'),
    medium: createCustomIcon('#f59e0b'),
    low: createCustomIcon('#22c55e'),
};

// Manipur center coordinates
const MANIPUR_CENTER: [number, number] = [24.6637, 93.9063];
const DEFAULT_ZOOM = 9;

export interface GrievanceLocation {
    id: string;
    position: [number, number];
    category: string;
    priority: 'critical' | 'high' | 'medium' | 'low';
    description: string;
    date: string;
}

interface MapViewProps {
    grievances: GrievanceLocation[];
    onLocationSelect?: (position: [number, number]) => void;
    showControls?: boolean;
    className?: string;
}

// Component to fly to user location
const FlyToLocation: React.FC<{ position: [number, number] | null }> = ({ position }) => {
    const map = useMap();

    useEffect(() => {
        if (position) {
            map.flyTo(position, 14, { duration: 1.5 });
        }
    }, [position, map]);

    return null;
};

export const MapView: React.FC<MapViewProps> = ({
    grievances,
    onLocationSelect: _onLocationSelect,
    showControls = true,
    className = ''
}) => {
    const [userPosition, setUserPosition] = useState<[number, number] | null>(null);
    const [isLocating, setIsLocating] = useState(false);
    const [isLiveTracking, setIsLiveTracking] = useState(false);
    const watchIdRef = useRef<number | null>(null);

    // Get user location
    const handleLocateUser = () => {
        if (!navigator.geolocation) {
            alert('Geolocation is not supported by your browser');
            return;
        }

        setIsLocating(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const pos: [number, number] = [position.coords.latitude, position.coords.longitude];
                setUserPosition(pos);
                setIsLocating(false);
            },
            (error) => {
                console.error('Error getting location:', error);
                setIsLocating(false);
            },
            { enableHighAccuracy: true }
        );
    };

    // Toggle live tracking
    const toggleLiveTracking = () => {
        if (isLiveTracking) {
            if (watchIdRef.current !== null) {
                navigator.geolocation.clearWatch(watchIdRef.current);
                watchIdRef.current = null;
            }
            setIsLiveTracking(false);
        } else {
            if (!navigator.geolocation) return;

            watchIdRef.current = navigator.geolocation.watchPosition(
                (position) => {
                    const pos: [number, number] = [position.coords.latitude, position.coords.longitude];
                    setUserPosition(pos);
                },
                (error) => console.error('Watch error:', error),
                { enableHighAccuracy: true }
            );
            setIsLiveTracking(true);
        }
    };

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (watchIdRef.current !== null) {
                navigator.geolocation.clearWatch(watchIdRef.current);
            }
        };
    }, []);

    // User location icon
    const userIcon = L.divIcon({
        className: '',
        html: '<div class="user-location-marker"></div>',
        iconSize: [24, 24],
        iconAnchor: [12, 12],
    });

    // Component to handle map resizing issues
    const MapResizer: React.FC = () => {
        const map = useMap();

        useEffect(() => {
            // Invalidate size after mount to ensure map renders correctly
            const timer = setTimeout(() => {
                map.invalidateSize();
            }, 100);

            return () => clearTimeout(timer);
        }, [map]);

        return null;
    };

    return (
        <div className={`map-container ${className}`}>
            <div className="map-wrapper">
                <MapContainer
                    center={MANIPUR_CENTER}
                    zoom={DEFAULT_ZOOM}
                    style={{ height: '100%', width: '100%' }}
                    zoomControl={false}
                >
                    <MapResizer />
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    {/* Grievance markers */}
                    {grievances.map((grievance) => (
                        <Marker
                            key={grievance.id}
                            position={grievance.position}
                            icon={PRIORITY_ICONS[grievance.priority] || PRIORITY_ICONS['low']}
                        >
                            <Popup>
                                <div style={{ minWidth: '150px' }}>
                                    <strong style={{ color: '#1a1a2e' }}>{grievance.category}</strong>
                                    <p style={{ margin: '4px 0', fontSize: '12px', color: '#52525b' }}>
                                        {grievance.description}
                                    </p>
                                    <span style={{
                                        fontSize: '11px',
                                        padding: '2px 8px',
                                        borderRadius: '12px',
                                        background: grievance.priority === 'critical' ? '#fee2e2' :
                                            grievance.priority === 'medium' ? '#fef3c7' : '#dcfce7',
                                        color: grievance.priority === 'critical' ? '#dc2626' :
                                            grievance.priority === 'medium' ? '#d97706' : '#16a34a',
                                    }}>
                                        {grievance.priority.toUpperCase()}
                                    </span>
                                </div>
                            </Popup>
                        </Marker>
                    ))}

                    {/* User location marker */}
                    {userPosition && (
                        <Marker position={userPosition} icon={userIcon}>
                            <Popup>Your Location</Popup>
                        </Marker>
                    )}

                    <FlyToLocation position={userPosition} />
                </MapContainer>
            </div>

            {showControls && (
                <div className="map-controls">
                    <button
                        className={`map-control-btn ${isLocating ? 'active' : ''}`}
                        onClick={handleLocateUser}
                        title="Find my location"
                    >
                        📍
                    </button>
                    <button
                        className={`map-control-btn ${isLiveTracking ? 'active' : ''}`}
                        onClick={toggleLiveTracking}
                        title="Toggle live tracking"
                    >
                        {isLiveTracking ? '🔴' : '⚪'}
                    </button>
                </div>
            )}

            {isLocating && (
                <div className="map-loading">
                    <div className="map-loading-spinner" />
                </div>
            )}
        </div>
    );
};
