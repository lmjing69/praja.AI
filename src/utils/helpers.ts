// Utility Functions

/**
 * Generate a unique ID
 */
export const generateId = (): string => {
    return Math.random().toString(36).substr(2, 9);
};

/**
 * Format date to readable string
 */
export const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short'
    }).format(date);
};

/**
 * Delay function for simulating async operations
 */
export const delay = (ms: number): Promise<void> => {
    return new Promise(resolve => setTimeout(resolve, ms));
};

/**
 * Determine priority based on sentiment
 */
export const determinePriority = (
    sentiment: 'POSITIVE' | 'NEGATIVE',
    score: number
): string => {
    if (sentiment === 'NEGATIVE' && score > 0.85) {
        return '🚨 CRITICAL';
    } else if (sentiment === 'NEGATIVE') {
        return '⚠️ MEDIUM';
    }
    return '🟢 LOW';
};

/**
 * Clamp a number between min and max
 */
export const clamp = (value: number, min: number, max: number): number => {
    return Math.min(Math.max(value, min), max);
};
