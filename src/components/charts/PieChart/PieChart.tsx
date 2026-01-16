import React from 'react';
import {
    PieChart as RechartsPieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import './PieChart.css';

interface DataItem {
    name: string;
    value: number;
    color?: string;
    [key: string]: string | number | undefined;
}

interface PieChartProps {
    data: DataItem[];
    title?: string;
    icon?: string;
    showLegend?: boolean;
    innerRadius?: number;
    outerRadius?: number;
    className?: string;
}

const DEFAULT_COLORS = [
    '#ef4444', // Critical - Red
    '#f59e0b', // Medium - Amber
    '#22c55e', // Low - Green
    '#6366f1', // Primary
    '#8b5cf6', // Purple
    '#ec4899', // Pink
];

interface CustomTooltipProps {
    active?: boolean;
    payload?: Array<{ value: number; name: string; payload: DataItem }>;
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload }) => {
    if (active && payload && payload.length) {
        const data = payload[0];
        return (
            <div className="pie-tooltip">
                <p className="pie-tooltip-label">{data.name}</p>
                <p className="pie-tooltip-value">{data.value}</p>
            </div>
        );
    }
    return null;
};

export const PieChart: React.FC<PieChartProps> = ({
    data,
    title,
    icon,
    showLegend = true,
    innerRadius = 60,
    outerRadius = 100,
    className = ''
}) => {
    const total = data.reduce((sum, item) => sum + item.value, 0);

    return (
        <div className={`pie-chart-container ${className}`}>
            {title && (
                <h3 className="pie-chart-title">
                    {icon && <span>{icon}</span>}
                    {title}
                </h3>
            )}
            <div className="pie-chart-wrapper">
                <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={innerRadius}
                            outerRadius={outerRadius}
                            paddingAngle={4}
                            dataKey="value"
                            stroke="none"
                        >
                            {data.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={entry.color || DEFAULT_COLORS[index % DEFAULT_COLORS.length]}
                                />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                    </RechartsPieChart>
                </ResponsiveContainer>
            </div>
            {showLegend && (
                <div className="pie-legend">
                    {data.map((item, index) => (
                        <div key={item.name} className="pie-legend-item">
                            <span
                                className="pie-legend-color"
                                style={{ backgroundColor: item.color || DEFAULT_COLORS[index % DEFAULT_COLORS.length] }}
                            />
                            <span>{item.name}: {item.value} ({((item.value / total) * 100).toFixed(1)}%)</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
