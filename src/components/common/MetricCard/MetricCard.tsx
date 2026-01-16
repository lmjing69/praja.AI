import React from 'react';
import './MetricCard.css';

type MetricVariant = 'default' | 'critical' | 'warning' | 'success';
type IconVariant = 'primary' | 'success' | 'warning' | 'error';

interface MetricCardProps {
    label: string;
    value: string | number;
    icon?: string;
    iconVariant?: IconVariant;
    delta?: string;
    deltaType?: 'positive' | 'negative';
    variant?: MetricVariant;
    className?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
    label,
    value,
    icon,
    iconVariant = 'primary',
    delta,
    deltaType,
    variant = 'default',
    className = ''
}) => {
    const classes = [
        'metric-card',
        variant !== 'default' && `metric-card-${variant}`,
        className
    ].filter(Boolean).join(' ');

    return (
        <div className={classes}>
            {icon && (
                <div className={`metric-card-icon metric-card-icon-${iconVariant}`}>
                    {icon}
                </div>
            )}
            <p className="metric-card-label">{label}</p>
            <p className="metric-card-value">{value}</p>
            {delta && (
                <span className={`metric-card-delta ${deltaType ? `metric-card-delta-${deltaType}` : ''}`}>
                    {deltaType === 'positive' ? '↑' : deltaType === 'negative' ? '↓' : ''}
                    {delta}
                </span>
            )}
        </div>
    );
};
