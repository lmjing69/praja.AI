import React, { useState } from 'react';
import { useGrievance } from '../../../context';
import { useAuth } from '../../../context';
import type { Grievance } from '../../../context/GrievanceContext';
import './GrievanceTable.css';

export const GrievanceTable: React.FC = () => {
    const { grievances, updateGrievanceStatus } = useGrievance();
    const { user } = useAuth();
    const [selectedGrievance, setSelectedGrievance] = useState<Grievance | null>(null);
    const [actionText, setActionText] = useState('');
    const [selectedAction, setSelectedAction] = useState<'investigating' | 'team_dispatched' | 'resolved' | 'rejected'>('investigating');

    const handleTakeAction = (grievance: Grievance) => {
        if (!actionText.trim()) {
            alert('Please enter action details');
            return;
        }

        if (!user) {
            alert('You must be logged in as admin');
            return;
        }

        const newStatus: Grievance['status'] =
            selectedAction === 'resolved' ? 'resolved' :
                selectedAction === 'rejected' ? 'rejected' :
                    'in-progress';

        updateGrievanceStatus(grievance.id, newStatus, {
            actionType: selectedAction,
            actionTaken: actionText,
            adminId: user.id,
            adminName: user.name
        });

        // Clear form and close panel
        setActionText('');
        setSelectedAction('investigating');
        setSelectedGrievance(null);
        alert(`✅ Action recorded successfully!`);
    };

    const handleToggleActionPanel = (grievance: Grievance) => {
        if (selectedGrievance?.id === grievance.id) {
            // Closing the current panel
            setSelectedGrievance(null);
            setActionText('');
            setSelectedAction('investigating');
        } else {
            // Opening a new panel - clear previous data
            setSelectedGrievance(grievance);
            setActionText('');
            setSelectedAction('investigating');
        }
    };

    const getPriorityColor = (priority: string) => {
        if (priority === 'critical') return '#ef4444';
        if (priority === 'high') return '#ff6b35';
        if (priority === 'medium') return '#f59e0b';
        return '#22c55e';
    };

    const getStatusColor = (status: Grievance['status']) => {
        if (status === 'resolved') return '#22c55e';
        if (status === 'in-progress') return '#3b82f6';
        if (status === 'rejected') return '#6b7280';
        return '#f59e0b';
    };

    const formatTime = (timestamp: number) => {
        const date = new Date(timestamp);
        const now = Date.now();
        const diff = now - timestamp;
        const hours = Math.floor(diff / (1000 * 60 * 60));

        if (hours < 1) return 'Just now';
        if (hours < 24) return `${hours}h ago`;
        const days = Math.floor(hours / 24);
        return `${days}d ago`;
    };

    const getSourceBadge = (source: 'text' | 'voice' | 'social_media') => {
        const badges = {
            text: { emoji: '💬', label: 'Text', color: '#3b82f6' },
            voice: { emoji: '🎤', label: 'Voice', color: '#22c55e' },
            social_media: { emoji: '📱', label: 'Social', color: '#a855f7' }
        };
        return badges[source];
    };

    return (
        <div className="grievance-table-container">
            <div className="table-header">
                <h3>📋 All Citizen Grievances ({grievances.length})</h3>
                <p className="table-subtitle">Real-time reports with AI-enhanced analysis</p>
            </div>

            <div className="table-wrapper">
                <table className="grievance-table">
                    <thead>
                        <tr>
                            <th>Time</th>
                            <th>Citizen</th>
                            <th>Issue</th>
                            <th>AI Analysis</th>
                            <th>Priority</th>
                            <th>Impact</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {grievances.map((grievance) => (
                            <React.Fragment key={grievance.id}>
                                <tr className="grievance-row">
                                    <td className="time-cell">
                                        <div className="time-info">
                                            <span className="time-ago">{formatTime(grievance.timestamp)}</span>
                                            <span className="time-date">{grievance.date}</span>
                                        </div>
                                    </td>
                                    <td className="citizen-cell">
                                        <div className="citizen-info">
                                            <span className="citizen-name">{grievance.reportedBy?.name || 'Anonymous Citizen'}</span>
                                            <span className="citizen-email">{grievance.reportedBy?.email || 'No email'}</span>
                                            {grievance.reportedBy?.phone && (
                                                <span className="citizen-phone">{grievance.reportedBy.phone}</span>
                                            )}
                                            {/* Source Badge */}
                                            <span
                                                className="source-badge"
                                                style={{
                                                    display: 'inline-block',
                                                    marginTop: '0.5rem',
                                                    padding: '0.25rem 0.75rem',
                                                    borderRadius: '0.5rem',
                                                    fontSize: '0.75rem',
                                                    fontWeight: '600',
                                                    backgroundColor: `${getSourceBadge(grievance.source || 'text').color}20`,
                                                    color: getSourceBadge(grievance.source || 'text').color,
                                                    border: `1px solid ${getSourceBadge(grievance.source || 'text').color}40`,
                                                }}
                                            >
                                                {getSourceBadge(grievance.source || 'text').emoji} {getSourceBadge(grievance.source || 'text').label}
                                                {grievance.sourceDetails?.transcribed && ' (Transcribed)'}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="issue-cell">
                                        <div className="issue-info">
                                            <strong className="issue-category">{grievance.category}</strong>
                                            <p className="issue-description">{grievance.description}</p>
                                            <span className="issue-location">
                                                📍 {grievance.position[0].toFixed(4)}, {grievance.position[1].toFixed(4)}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="ai-cell">
                                        {grievance.aiAnalysis ? (
                                            <div className="ai-info">
                                                <div className="ai-summary">{grievance.aiAnalysis.reasoning}</div>
                                                <div className="ai-request">
                                                    <strong>🙏 Citizen needs:</strong> {grievance.aiAnalysis.actionRequested}
                                                </div>
                                                {grievance.aiAnalysis.urgencyFactors && grievance.aiAnalysis.urgencyFactors.length > 0 && (
                                                    <div className="ai-factors">
                                                        <strong>⚡ Urgency:</strong>
                                                        <ul>
                                                            {grievance.aiAnalysis.urgencyFactors.slice(0, 2).map((factor, i) => (
                                                                <li key={i}>{factor}</li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                )}
                                            </div>
                                        ) : (
                                            <span className="no-ai">No AI analysis</span>
                                        )}
                                    </td>
                                    <td className="priority-cell">
                                        <span
                                            className="priority-badge"
                                            style={{ backgroundColor: getPriorityColor(grievance.priority) }}
                                        >
                                            {grievance.priority.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="impact-cell">
                                        {grievance.aiAnalysis && (
                                            <div className="impact-info">
                                                <span className="impact-level">{grievance.aiAnalysis.impactLevel}</span>
                                                <span className="impact-count">~{grievance.aiAnalysis.estimatedAffected.toLocaleString()} affected</span>
                                            </div>
                                        )}
                                    </td>
                                    <td className="status-cell">
                                        <span
                                            className="status-badge"
                                            style={{ backgroundColor: getStatusColor(grievance.status) }}
                                        >
                                            {grievance.status.replace('-', ' ').toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="action-cell">
                                        <button
                                            className="btn-action"
                                            onClick={() => handleToggleActionPanel(grievance)}
                                        >
                                            {selectedGrievance?.id === grievance.id ? '✕ Cancel' : '⚡ Take Action'}
                                        </button>
                                    </td>
                                </tr>

                                {/* Action Panel Row */}
                                {selectedGrievance?.id === grievance.id && (
                                    <tr className="action-panel-row">
                                        <td colSpan={8}>
                                            <div className="action-panel">
                                                <h4>🚀 Admin Action Panel</h4>

                                                <div className="action-type-selector">
                                                    <label>
                                                        <input
                                                            type="radio"
                                                            name="actionType"
                                                            value="investigating"
                                                            checked={selectedAction === 'investigating'}
                                                            onChange={(e) => setSelectedAction(e.target.value as any)}
                                                        />
                                                        🔍 Start Investigation
                                                    </label>
                                                    <label>
                                                        <input
                                                            type="radio"
                                                            name="actionType"
                                                            value="team_dispatched"
                                                            checked={selectedAction === 'team_dispatched'}
                                                            onChange={(e) => setSelectedAction(e.target.value as any)}
                                                        />
                                                        🚒 Dispatch Team
                                                    </label>
                                                    <label>
                                                        <input
                                                            type="radio"
                                                            name="actionType"
                                                            value="resolved"
                                                            checked={selectedAction === 'resolved'}
                                                            onChange={(e) => setSelectedAction(e.target.value as any)}
                                                        />
                                                        ✅ Mark Resolved
                                                    </label>
                                                    <label>
                                                        <input
                                                            type="radio"
                                                            name="actionType"
                                                            value="rejected"
                                                            checked={selectedAction === 'rejected'}
                                                            onChange={(e) => setSelectedAction(e.target.value as any)}
                                                        />
                                                        ❌ Reject
                                                    </label>
                                                </div>

                                                <textarea
                                                    className="action-input"
                                                    placeholder="Enter action details (e.g., 'Fire brigade team dispatched to location', 'Repair crew sent to fix water pipeline', etc.)"
                                                    value={actionText}
                                                    onChange={(e) => setActionText(e.target.value)}
                                                    rows={3}
                                                />

                                                <button
                                                    className="btn-submit-action"
                                                    onClick={() => handleTakeAction(grievance)}
                                                >
                                                    ✓ Submit Action
                                                </button>

                                                {/* Previous Actions */}
                                                {grievance.adminActions && grievance.adminActions.length > 0 && (
                                                    <div className="previous-actions">
                                                        <h5>📜 Action History for Grievance #{grievance.id.substring(0, 8)}</h5>
                                                        <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.75rem' }}>
                                                            All actions taken on this specific grievance by government officials
                                                        </p>
                                                        {grievance.adminActions.map((action, i) => (
                                                            <div key={i} className="action-history-item">
                                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                                                                    <span className="action-type-badge">{action.actionType.replace('_', ' ')}</span>
                                                                    <span className="action-meta">
                                                                        by {action.adminName} • {formatTime(action.timestamp)}
                                                                    </span>
                                                                </div>
                                                                <span className="action-text">{action.actionTaken}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </React.Fragment>
                        ))}
                    </tbody>
                </table>

                {grievances.length === 0 && (
                    <div className="empty-state">
                        <span className="empty-icon">📭</span>
                        <p>No grievances reported yet</p>
                    </div>
                )}
            </div>
        </div>
    );
};
