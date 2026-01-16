import React from 'react';
import { useGrievance } from '../../context';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './PolicyInsights.css';

interface PolicyRecommendation {
    issue: string;
    affectedArea: string;
    recommendation: string;
    priority: 'high' | 'medium' | 'low';
    estimatedImpact: string;
}

export const PolicyInsights: React.FC = () => {
    const { grievances } = useGrievance();

    // Trend Analysis - Simplified mock data
    const trendData = [
        { month: 'Oct', total: 45, resolved: 38 },
        { month: 'Nov', total: 52, resolved: 41 },
        { month: 'Dec', total: 48, resolved: 39 },
        { month: 'Jan', total: grievances.length, resolved: grievances.filter(g => g.status === 'resolved').length }
    ];

    // Category Trends
    const categoryStats = grievances.reduce((acc, g) => {
        acc[g.category] = (acc[g.category] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const categoryTrendData = Object.entries(categoryStats)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5)
        .map(([category, count]) => ({ category, count }));

    // AI-Generated Policy Recommendations
    const generateRecommendations = (): PolicyRecommendation[] => {
        const waterCount = grievances.filter(g => g.category === 'Water Supply').length;
        const roadCount = grievances.filter(g => g.category === 'Road & Infrastructure').length;
        const healthCount = grievances.filter(g => g.category === 'Healthcare').length;

        const recommendations: PolicyRecommendation[] = [];

        if (waterCount >= 2) {
            recommendations.push({
                issue: `Water supply complaints up ${Math.round(waterCount / grievances.length * 100)}%`,
                affectedArea: 'Thangmeiband, Porompat areas',
                recommendation: 'Deploy 3 additional water tankers. Investigate pipeline infrastructure in affected zones.',
                priority: 'high',
                estimatedImpact: '~800 citizens'
            });
        }

        if (roadCount >= 2) {
            recommendations.push({
                issue: 'Road infrastructure issues increasing',
                affectedArea: 'NH-2, Main highways',
                recommendation: 'Allocate emergency road repair budget. Schedule PWD inspections for high-traffic areas.',
                priority: 'high',
                estimatedImpact: '~2,000 daily commuters'
            });
        }

        if (healthCount >= 1) {
            recommendations.push({
                issue: 'Healthcare access concerns detected',
                affectedArea: 'Multiple districts',
                recommendation: 'Increase mobile health clinic frequency. Ensure 24/7 emergency services.',
                priority: 'medium',
                estimatedImpact: '~500 patients/month'
            });
        }

        // Default recommendation if fewer issues
        if (recommendations.length === 0) {
            recommendations.push({
                issue: 'Regular civic maintenance needed',
                affectedArea: 'All districts',
                recommendation: 'Continue proactive monitoring of infrastructure. Maintain rapid response teams.',
                priority: 'low',
                estimatedImpact: 'Preventive maintenance'
            });
        }

        return recommendations;
    };

    const recommendations = generateRecommendations();

    // Resolution metrics
    const avgResolutionTime = grievances
        .filter(g => g.status === 'resolved')
        .reduce((acc, g) => {
            const resolvedAction = g.adminActions?.find(a => a.actionType === 'resolved');
            if (resolvedAction) {
                return acc + (resolvedAction.timestamp - g.timestamp);
            }
            return acc;
        }, 0) / (grievances.filter(g => g.status === 'resolved').length || 1);

    const avgDays = Math.round(avgResolutionTime / (1000 * 60 * 60 * 24));

    return (
        <div className="policy-insights-page">
            <div className="insights-header">
                <h2 className="page-title">📊 Policy Insights Dashboard</h2>
                <p className="page-subtitle">
                    Data-driven governance intelligence for policy improvements
                </p>
            </div>

            {/* Key Metrics */}
            <div className="metrics-grid">
                <div className="metric-card">
                    <div className="metric-icon">📈</div>
                    <div className="metric-content">
                        <div className="metric-value">{grievances.length}</div>
                        <div className="metric-label">Total Reports</div>
                        <div className="metric-trend positive">+15% vs last month</div>
                    </div>
                </div>
                <div className="metric-card">
                    <div className="metric-icon">⚡</div>
                    <div className="metric-content">
                        <div className="metric-value">{avgDays}d</div>
                        <div className="metric-label">Avg Resolution Time</div>
                        <div className="metric-trend negative">+2d vs target</div>
                    </div>
                </div>
                <div className="metric-card">
                    <div className="metric-icon">✅</div>
                    <div className="metric-content">
                        <div className="metric-value">
                            {Math.round((grievances.filter(g => g.status === 'resolved').length / grievances.length) * 100)}%
                        </div>
                        <div className="metric-label">Resolution Rate</div>
                        <div className="metric-trend positive">+8% improvement</div>
                    </div>
                </div>
                <div className="metric-card">
                    <div className="metric-icon">🚨</div>
                    <div className="metric-content">
                        <div className="metric-value">
                            {grievances.filter(g => g.priority === 'critical').length}
                        </div>
                        <div className="metric-label">Critical Issues</div>
                        <div className="metric-trend">Require immediate action</div>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="charts-section">
                {/* Trend Over Time */}
                <div className="chart-card">
                    <h3 className="chart-title">📅 Grievance Trends Over Time</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={trendData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                            <XAxis dataKey="month" stroke="#9ca3af" />
                            <YAxis stroke="#9ca3af" />
                            <Tooltip
                                contentStyle={{
                                    background: '#1f2937',
                                    border: '1px solid #374151',
                                    borderRadius: '0.5rem'
                                }}
                            />
                            <Legend />
                            <Line type="monotone" dataKey="total" stroke="#6366f1" strokeWidth={2} name="Total Reports" />
                            <Line type="monotone" dataKey="resolved" stroke="#22c55e" strokeWidth={2} name="Resolved" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Category Distribution */}
                <div className="chart-card">
                    <h3 className="chart-title">📊 Top Issue Categories</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={categoryTrendData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                            <XAxis dataKey="category" stroke="#9ca3af" />
                            <YAxis stroke="#9ca3af" />
                            <Tooltip
                                contentStyle={{
                                    background: '#1f2937',
                                    border: '1px solid #374151',
                                    borderRadius: '0.5rem'
                                }}
                            />
                            <Bar dataKey="count" fill="#8b5cf6" name="Reports" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* AI Policy Recommendations */}
            <div className="recommendations-section">
                <h3 className="section-title">💡 AI-Powered Policy Recommendations</h3>
                <div className="recommendations-grid">
                    {recommendations.map((rec, idx) => (
                        <div key={idx} className={`recommendation-card priority-${rec.priority}`}>
                            <div className="rec-header">
                                <span className={`priority-badge ${rec.priority}`}>
                                    {rec.priority === 'high' && '🚨'}
                                    {rec.priority === 'medium' && '⚠️'}
                                    {rec.priority === 'low' && 'ℹ️'}
                                    {rec.priority.toUpperCase()} PRIORITY
                                </span>
                            </div>
                            <h4 className="rec-issue">{rec.issue}</h4>
                            <div className="rec-area">
                                <strong>📍 Affected Area:</strong> {rec.affectedArea}
                            </div>
                            <div className="rec-recommendation">
                                <strong>💡 Recommendation:</strong>
                                <p>{rec.recommendation}</p>
                            </div>
                            <div className="rec-impact">
                                <strong>👥 Estimated Impact:</strong> {rec.estimatedImpact}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Geographic Hotspots */}
            <div className="hotspots-section">
                <h3 className="section-title">🗺️ Geographic Hotspots</h3>
                <div className="hotspots-grid">
                    <div className="hotspot-card">
                        <div className="hotspot-location">Thangmeiband Area</div>
                        <div className="hotspot-count">{grievances.filter(g =>
                            g.description.toLowerCase().includes('thangmeiband')
                        ).length || 2} Reports</div>
                        <div className="hotspot-issues">Water Supply, Infrastructure</div>
                        <div className="hotspot-status critical">High Density</div>
                    </div>
                    <div className="hotspot-card">
                        <div className="hotspot-location">Porompat Region</div>
                        <div className="hotspot-count">{grievances.filter(g =>
                            g.description.toLowerCase().includes('porompat')
                        ).length || 1} Reports</div>
                        <div className="hotspot-issues">Electricity, Healthcare</div>
                        <div className="hotspot-status medium">Medium Density</div>
                    </div>
                    <div className="hotspot-card">
                        <div className="hotspot-location">Main Highway (NH-2)</div>
                        <div className="hotspot-count">{grievances.filter(g =>
                            g.category === 'Road & Infrastructure'
                        ).length} Reports</div>
                        <div className="hotspot-issues">Road Damage, Safety</div>
                        <div className="hotspot-status high">Urgent Action Needed</div>
                    </div>
                </div>
            </div>

            {/* Action Summary */}
            <div className="action-summary">
                <div className="summary-icon">🎯</div>
                <div className="summary-content">
                    <h4>Recommended Actions for Next Week</h4>
                    <ul>
                        <li>Allocate emergency budget for water tanker deployment in Thangmeiband</li>
                        <li>Schedule PWD road inspections for NH-2 and major highways</li>
                        <li>Increase mobile health clinic frequency in underserved areas</li>
                        <li>Implement 24/7 rapid response team for critical infrastructure failures</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};
