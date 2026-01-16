import React, { useState } from 'react';
import { useGrievance, useAuth } from '../../context';
import type { Grievance } from '../../context/GrievanceContext';
import './MyGrievances.css';

export const MyGrievances: React.FC = () => {
    const { grievances } = useGrievance();
    const { user } = useAuth();
    const [statusFilter, setStatusFilter] = useState<'all' | Grievance['status']>('all');

    // Filter grievances by current user
    const myGrievances = grievances.filter(g => g.reportedBy?.email === user?.email);

    // Apply status filter
    const filteredGrievances = statusFilter === 'all'
        ? myGrievances
        : myGrievances.filter(g => g.status === statusFilter);

    const getStatusColor = (status: Grievance['status']) => {
        switch (status) {
            case 'resolved': return '#22c55e';
            case 'in-progress': return '#3b82f6';
            case 'rejected': return '#6b7280';
            default: return '#f59e0b';
        }
    };

    const getPriorityColor = (priority: string) => {
        if (priority === 'critical') return '#ef4444';
        if (priority === 'high') return '#ff6b35';
        if (priority === 'medium') return '#f59e0b';
        return '#22c55e';
    };

    const formatTime = (timestamp: number) => {
        const diff = Date.now() - timestamp;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        if (days === 0) return 'Today';
        if (days === 1) return 'Yesterday';
        return `${days} days ago`;
    };

    const getEstimatedResolution = (grievance: Grievance) => {
        if (grievance.status === 'resolved') return 'Resolved';
        if (grievance.status === 'rejected') return 'Rejected';

        const daysElapsed = Math.floor((Date.now() - grievance.timestamp) / (1000 * 60 * 60 * 24));

        if (grievance.priority === 'critical') {
            return daysElapsed >= 1 ? 'Urgent - Overdue' : '1-2 days';
        }
        if (grievance.priority === 'high') {
            return daysElapsed >= 3 ? 'High Priority - Delayed' : '3-5 days';
        }
        return '7-10 days';
    };

    return (
        <div className="my-grievances-page">
            <div className="my-grievances-header">
                <h2 className="page-title">📋 My Grievances</h2>
                <p className="page-subtitle">
                    Track the status of your submitted reports
                </p>
            </div>

            {/* Filters */}
            <div className="status-filters">
                <button
                    className={`filter-btn ${statusFilter === 'all' ? 'active' : ''}`}
                    onClick={() => setStatusFilter('all')}
                >
                    All ({myGrievances.length})
                </button>
                <button
                    className={`filter-btn ${statusFilter === 'pending' ? 'active' : ''}`}
                    onClick={() => setStatusFilter('pending')}
                >
                    Pending ({myGrievances.filter(g => g.status === 'pending').length})
                </button>
                <button
                    className={`filter-btn ${statusFilter === 'in-progress' ? 'active' : ''}`}
                    onClick={() => setStatusFilter('in-progress')}
                >
                    In Progress ({myGrievances.filter(g => g.status === 'in-progress').length})
                </button>
                <button
                    className={`filter-btn ${statusFilter === 'resolved' ? 'active' : ''}`}
                    onClick={() => setStatusFilter('resolved')}
                >
                    Resolved ({myGrievances.filter(g => g.status === 'resolved').length})
                </button>
            </div>

            {/* Grievances List */}
            <div className="grievances-list">
                {filteredGrievances.length === 0 ? (
                    <div className="empty-state">
                        <span className="empty-icon">📭</span>
                        <p>No grievances found</p>
                        {statusFilter !== 'all' && (
                            <button className="reset-filter" onClick={() => setStatusFilter('all')}>
                                Show All
                            </button>
                        )}
                    </div>
                ) : (
                    filteredGrievances.map((grievance) => (
                        <div key={grievance.id} className="grievance-card">
                            <div className="card-header">
                                <div className="header-left">
                                    <span
                                        className="priority-badge"
                                        style={{ backgroundColor: getPriorityColor(grievance.priority) }}
                                    >
                                        {grievance.priority.toUpperCase()}
                                    </span>
                                    <span className="category-tag">{grievance.category}</span>
                                </div>
                                <div className="header-right">
                                    <span className="submitted-time">{formatTime(grievance.timestamp)}</span>
                                </div>
                            </div>

                            <div className="card-body">
                                <p className="grievance-description">{grievance.description}</p>
                                <div className="grievance-location">
                                    📍 {grievance.position[0].toFixed(4)}, {grievance.position[1].toFixed(4)}
                                </div>
                            </div>

                            {/* Status Timeline */}
                            <div className="status-timeline">
                                <div className="timeline-header">
                                    <span className="timeline-title">📊 Status</span>
                                    <span
                                        className="current-status"
                                        style={{ color: getStatusColor(grievance.status) }}
                                    >
                                        {grievance.status.replace('-', ' ').toUpperCase()}
                                    </span>
                                </div>

                                {/* Progress Bar */}
                                <div className="progress-bar">
                                    <div className="progress-step completed">
                                        <div className="step-dot">✓</div>
                                        <span className="step-label">Submitted</span>
                                    </div>
                                    <div className={`progress-line ${grievance.status !== 'pending' ? 'completed' : ''}`} />
                                    <div className={`progress-step ${grievance.status !== 'pending' ? 'completed' : ''}`}>
                                        <div className="step-dot">{grievance.status !== 'pending' ? '✓' : ''}</div>
                                        <span className="step-label">In Progress</span>
                                    </div>
                                    <div className={`progress-line ${grievance.status === 'resolved' ? 'completed' : ''}`} />
                                    <div className={`progress-step ${grievance.status === 'resolved' ? 'completed' : ''}`}>
                                        <div className="step-dot">{grievance.status === 'resolved' ? '✓' : ''}</div>
                                        <span className="step-label">Resolved</span>
                                    </div>
                                </div>

                                {/* Estimated Resolution */}
                                <div className="estimated-resolution">
                                    <strong>Estimated Resolution:</strong> {getEstimatedResolution(grievance)}
                                </div>
                            </div>

                            {/* Admin Actions */}
                            {grievance.adminActions && grievance.adminActions.length > 0 && (
                                <div className="admin-actions">
                                    <h4 className="actions-title">🏛️ Government Actions</h4>
                                    {grievance.adminActions.map((action, idx) => (
                                        <div key={idx} className="action-item">
                                            <div className="action-header">
                                                <span className="action-type">
                                                    {action.actionType.replace('_', ' ').toUpperCase()}
                                                </span>
                                                <span className="action-time">
                                                    {formatTime(action.timestamp)}
                                                </span>
                                            </div>
                                            <p className="action-details">{action.actionTaken}</p>
                                            <span className="action-by">by {action.adminName}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};
