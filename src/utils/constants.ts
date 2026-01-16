// Constants

export const CATEGORIES = [
    'Water Supply',
    'Electricity',
    'Road & Infrastructure',
    'Healthcare',
    'Law and Order',
    'Corruption',
    'Sanitation',
    'Education'
] as const;

export type Category = typeof CATEGORIES[number];

// Demo aggregated grievance data (simulated)
export const CATEGORY_DATA = [
    { category: 'Water Supply', count: 32 },
    { category: 'Electricity', count: 21 },
    { category: 'Road & Infrastructure', count: 18 },
    { category: 'Healthcare', count: 27 },
    { category: 'Law and Order', count: 12 },
    { category: 'Sanitation', count: 14 },
    { category: 'Education', count: 9 }
];

export const PRIORITY_DATA = [
    { priority: 'Critical', count: 17 },
    { priority: 'Medium', count: 64 },
    { priority: 'Low', count: 47 }
];

export const NAV_ITEMS = [
    { id: 'grievance', label: '📥 Citizen Grievance', icon: '📥' },
    { id: 'map', label: '🗺️ Map View', icon: '🗺️' },
    { id: 'dashboard', label: '📊 Admin View', icon: '📊' }
];
