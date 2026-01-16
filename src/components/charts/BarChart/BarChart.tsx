import React from 'react';
import {
    BarChart as RechartsBarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell
} from 'recharts';
import './BarChart.css';

interface DataItem {
    name: string;
    value: number;
    [key: string]: string | number;
}

interface BarChartProps {
    data: DataItem[];
    title?: string;
    icon?: string;
    dataKey?: string;
    xAxisKey?: string;
    barColor?: string;
    showGradient?: boolean;
    className?: string;
}

const COLORS = [
    '#6366f1',
    '#8b5cf6',
    '#a855f7',
    '#d946ef',
    '#ec4899',
    '#f43f5e',
    '#ef4444'
];

interface CustomTooltipProps {
    active?: boolean;
    payload?: Array<{ value: number; payload: DataItem }>;
    label?: string;
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="custom-tooltip">
                <p className="custom-tooltip-label">{label}</p>
                <p className="custom-tooltip-value">{payload[0].value} grievances</p>
            </div>
        );
    }
    return null;
};

export const BarChart: React.FC<BarChartProps> = ({
    data,
    title,
    icon,
    dataKey = 'value',
    xAxisKey = 'name',
    showGradient = true,
    className = ''
}) => {
    return (
        <div className={`chart-container ${className}`}>
            {title && (
                <h3 className="chart-title">
                    {icon && <span>{icon}</span>}
                    {title}
                </h3>
            )}
            <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height="100%">
                    <RechartsBarChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                        <defs>
                            <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#818cf8" stopOpacity={1} />
                                <stop offset="100%" stopColor="#6366f1" stopOpacity={0.8} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis
                            dataKey={xAxisKey}
                            tick={{ fill: '#a1a1aa', fontSize: 11 }}
                            axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                            tickLine={false}
                            angle={-45}
                            textAnchor="end"
                            height={80}
                        />
                        <YAxis
                            tick={{ fill: '#a1a1aa', fontSize: 11 }}
                            axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                            tickLine={false}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                        <Bar
                            dataKey={dataKey}
                            radius={[6, 6, 0, 0]}
                            fill={showGradient ? 'url(#barGradient)' : undefined}
                        >
                            {!showGradient && data.map((_, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Bar>
                    </RechartsBarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};
