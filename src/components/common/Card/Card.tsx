import React from 'react';
import './Card.css';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    variant?: 'default' | 'glass' | 'gradient';
    size?: 'sm' | 'md' | 'lg';
    hoverable?: boolean;
}

interface CardHeaderProps {
    children: React.ReactNode;
    className?: string;
}

interface CardBodyProps {
    children: React.ReactNode;
    className?: string;
}

interface CardFooterProps {
    children: React.ReactNode;
    className?: string;
}

export const Card: React.FC<CardProps> = ({
    children,
    className = '',
    variant = 'default',
    size = 'md',
    hoverable = true
}) => {
    const classes = [
        'card',
        variant === 'glass' && 'card-glass',
        variant === 'gradient' && 'card-gradient',
        size !== 'md' && `card-${size}`,
        !hoverable && 'card-no-hover',
        className
    ].filter(Boolean).join(' ');

    return <div className={classes}>{children}</div>;
};

export const CardHeader: React.FC<CardHeaderProps> = ({ children, className = '' }) => (
    <div className={`card-header ${className}`}>{children}</div>
);

export const CardBody: React.FC<CardBodyProps> = ({ children, className = '' }) => (
    <div className={`card-body ${className}`}>{children}</div>
);

export const CardFooter: React.FC<CardFooterProps> = ({ children, className = '' }) => (
    <div className={`card-footer ${className}`}>{children}</div>
);
