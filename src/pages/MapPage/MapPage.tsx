import React, { useState, useMemo } from 'react';
import { MapView } from '../../components/map';
import { useGrievanceData } from '../../hooks/useGrievance';
import { CATEGORIES } from '../../utils/constants';
import './MapPage.css';

export const MapPage: React.FC = () => {
    const { grievances } = useGrievanceData();
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    // Filter grievances by category
    const filteredGrievances = useMemo(() => {
        if (!selectedCategory) return grievances;
        return grievances.filter(g => g.category === selectedCategory);
    }, [grievances, selectedCategory]);

    // Count by priority
    const stats = useMemo(() => {
        return {
            critical: filteredGrievances.filter(g => g.priority === 'critical').length,
            medium: filteredGrievances.filter(g => g.priority === 'medium').length,
            low: filteredGrievances.filter(g => g.priority === 'low').length,
            total: filteredGrievances.length
        };
    }, [filteredGrievances]);

    return (
        <div className="map-page">
            <div className="map-page-header">
                <div>
                    <h2 className="map-page-title">
                        <span>🗺️</span>
                        Grievance Map — Manipur
                    </h2>
                </div>

                <div className="map-page-stats">
                    <div className="map-stat">
                        <span className="map-stat-dot critical" />
                        <span>{stats.critical} Critical</span>
                    </div>
                    <div className="map-stat">
                        <span className="map-stat-dot medium" />
                        <span>{stats.medium} Medium</span>
                    </div>
                    <div className="map-stat">
                        <span className="map-stat-dot low" />
                        <span>{stats.low} Low</span>
                    </div>
                </div>
            </div>

            <div className="map-filters">
                <button
                    className={`filter-pill ${!selectedCategory ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(null)}
                >
                    All ({grievances.length})
                </button>
                {CATEGORIES.map(cat => {
                    const count = grievances.filter(g => g.category === cat).length;
                    if (count === 0) return null;
                    return (
                        <button
                            key={cat}
                            className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
                            onClick={() => setSelectedCategory(cat)}
                        >
                            {cat} ({count})
                        </button>
                    );
                })}
            </div>

            <div className="map-content">
                <MapView
                    grievances={filteredGrievances}
                    showControls={true}
                />
            </div>
        </div>
    );
};
