import React from 'react';
import './Input.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helper?: string;
    variant?: 'default' | 'glass';
}

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
    helper?: string;
    variant?: 'default' | 'glass';
    size?: 'default' | 'lg';
}

export const Input: React.FC<InputProps> = ({
    label,
    error,
    helper,
    variant = 'default',
    className = '',
    id,
    ...props
}) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

    const inputClasses = [
        'input-field',
        variant === 'glass' && 'input-glass',
        error && 'input-error',
        className
    ].filter(Boolean).join(' ');

    return (
        <div className="input-group">
            {label && (
                <label htmlFor={inputId} className="input-label">
                    {label}
                </label>
            )}
            <input id={inputId} className={inputClasses} {...props} />
            {(error || helper) && (
                <span className={`input-helper ${error ? 'input-helper-error' : ''}`}>
                    {error || helper}
                </span>
            )}
        </div>
    );
};

export const TextArea: React.FC<TextAreaProps> = ({
    label,
    error,
    helper,
    variant = 'default',
    size = 'default',
    className = '',
    id,
    ...props
}) => {
    const inputId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;

    const textareaClasses = [
        'input-field',
        'textarea',
        variant === 'glass' && 'input-glass',
        size === 'lg' && 'textarea-lg',
        error && 'input-error',
        className
    ].filter(Boolean).join(' ');

    return (
        <div className="input-group">
            {label && (
                <label htmlFor={inputId} className="input-label">
                    {label}
                </label>
            )}
            <textarea id={inputId} className={textareaClasses} {...props} />
            {(error || helper) && (
                <span className={`input-helper ${error ? 'input-helper-error' : ''}`}>
                    {error || helper}
                </span>
            )}
        </div>
    );
};
