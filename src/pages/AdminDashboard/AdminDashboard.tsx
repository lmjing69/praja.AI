import React from 'react';
import { MetricCard } from '../../components/common';
import { BarChart, PieChart } from '../../components/charts';
import { GrievanceTable } from '../../components/admin/GrievanceTable';
import { SocialFeed } from '../../components/social/SocialFeed';
import { useGrievanceData } from '../../hooks/useGrievance';
import './AdminDashboard.css';

export const AdminDashboard: React.FC = () => {
    const { stats, getCategoryCounts, getPriorityCounts } = useGrievanceData();

    // Transform data for charts
    const barChartData = getCategoryCounts();
    const pieChartData = getPriorityCounts();

    return (
        <div className="dashboard-page">
            <div className="dashboard-header">
                <h2 className="dashboard-title">
                    <span>🏛️</span>
                    Government Admin Dashboard
                </h2>
                <p className="dashboard-description">
                    Aggregated grievance intelligence for decision-makers
                </p>
            </div>

            <div className="dashboard-metrics">
                <MetricCard
                    label="Total Grievances Today"
                    value={stats.total.toString()}
                    icon="📊"
                    iconVariant="primary"
                    delta="+12%"
                    deltaType="positive"
                />
                <MetricCard
                    label="Critical Issues"
                    value={stats.critical.toString()}
                    icon="🚨"
                    iconVariant="error"
                    variant="critical"
                    delta="+3"
                    deltaType="negative"
                />
                <MetricCard
                    label="Avg Resolution Time"
                    value={`${stats.avgResolutionTime} hrs`}
                    icon="⏱️"
                    iconVariant="warning"
                    delta="-15%"
                    deltaType="positive"
                />
            </div>

            <div className="dashboard-divider" />

            <div className="dashboard-charts">
                <BarChart
                    data={barChartData}
                    title="📊 Grievances by Category"
                    showGradient={false}
                />
                <PieChart
                    data={pieChartData}
                    title="🚨 Priority Distribution"
                    showLegend={true}
                />
            </div>

            <div className="dashboard-divider" />

            {/* Social Media Monitoring */}
            <SocialFeed />

            <div className="dashboard-divider" />

            {/* Detailed Grievance Table with AI Analysis */}
            <GrievanceTable />

            <div className="dashboard-divider" />

            <div className="ai-insight">
                <span className="ai-insight-icon">🔍</span>
                <div className="ai-insight-content">
                    <h4 className="ai-insight-title">AI Insight</h4>
                    <p className="ai-insight-text">
                        Water Supply and Healthcare complaints are consistently high, indicating
                        infrastructure stress in multiple zones. Recommend prioritizing resource
                        allocation to these sectors for immediate impact.
                    </p>
                </div>
            </div>
        </div>
    );
};
