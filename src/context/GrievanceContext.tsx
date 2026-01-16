import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { GrievanceLocation } from '../components/map';
import type { AIAnalysisResult } from '../services/aiService';

// Enhanced User Data
export interface UserInfo {
    id: string;
    name: string;
    email: string;
    phone?: string;
    role: 'citizen' | 'admin';
}

// Admin Action
export interface AdminAction {
    actionType: 'investigating' | 'team_dispatched' | 'resolved' | 'rejected';
    actionTaken: string;
    timestamp: number;
    adminId: string;
    adminName: string;
}

// Enhanced Grievance with AI Analysis
export interface Grievance extends GrievanceLocation {
    sentiment: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL';
    status: 'pending' | 'in-progress' | 'resolved' | 'rejected';
    timestamp: number;
    // User information
    reportedBy: UserInfo;
    // AI Analysis Results
    aiAnalysis?: AIAnalysisResult;
    // Admin actions
    adminActions: AdminAction[];
    assignedTo?: string; // Admin ID
    // Submission source
    source: 'text' | 'voice' | 'social_media';
    sourceDetails?: {
        platform?: string;      // 'twitter', 'facebook', etc
        originalUrl?: string;   // link to social media post
        transcribed?: boolean;  // if voice was transcribed
    };
}

interface DashboardStats {
    total: number;
    critical: number;
    resolved: number;
    avgResolutionTime: number; // in hours
}

interface GrievanceContextType {
    grievances: Grievance[];
    addGrievance: (grievance: Omit<Grievance, 'id' | 'date' | 'status' | 'timestamp' | 'adminActions'>, aiAnalysis?: AIAnalysisResult) => void;
    updateGrievanceStatus: (grievanceId: string, status: Grievance['status'], action: Omit<AdminAction, 'timestamp'>) => void;
    stats: DashboardStats;
}

const GrievanceContext = createContext<GrievanceContextType | undefined>(undefined);

// Demo users
const demoUsers: UserInfo[] = [
    { id: 'user1', name: 'Rajesh Kumar', email: 'rajesh@example.com', phone: '+91-9876543210', role: 'citizen' },
    { id: 'user2', name: 'Priya Sharma', email: 'priya@example.com', phone: '+91-9876543211', role: 'citizen' },
    { id: 'user3', name: 'Amit Singh', email: 'amit@example.com', phone: '+91-9876543212', role: 'citizen' },
    { id: 'user4', name: 'Sita Devi', email: 'sita@example.com', phone: '+91-9876543213', role: 'citizen' },
];

// Initial Seed Data (Simulated DB)
const SEED_DATA: Grievance[] = [
    {
        id: '1',
        position: [24.8170, 93.9368],
        category: 'Water Supply',
        priority: 'critical',
        description: 'No water supply for 5 days in Thangmeiband area',
        date: '2026-01-15',
        sentiment: 'NEGATIVE',
        status: 'pending',
        timestamp: Date.now() - 86400000 * 0.5,
        reportedBy: demoUsers[0],
        adminActions: [],
        source: 'text',
        aiAnalysis: {
            category: 'Water Supply',
            sentiment: 'NEGATIVE',
            priority: '🚨 CRITICAL',
            score: 0.92,
            reasoning: 'CRITICAL PRIORITY: Citizen reports urgent water supply issue with 3 urgency indicators affecting community level (est. 400 people). IMMEDIATE GOVERNMENT ACTION REQUIRED.',
            urgencyFactors: ['Duration indicator: "days"', 'System failure: "no"', 'Water infrastructure affects entire supply area'],
            impactLevel: 'Community',
            estimatedAffected: 400,
            actionRequested: 'Provision of water supply services/resources'
        }
    },
    {
        id: '2',
        position: [24.7500, 93.8500],
        category: 'Road & Infrastructure',
        priority: 'medium',
        description: 'Large pothole on main highway causing accidents',
        date: '2026-01-14',
        sentiment: 'NEGATIVE',
        status: 'in-progress',
        timestamp: Date.now() - 86400000 * 1.5,
        reportedBy: demoUsers[1],
        source: 'voice',
        sourceDetails: { transcribed: true },
        adminActions: [
            {
                actionType: 'investigating',
                actionTaken: 'PWD team dispatched for site inspection',
                timestamp: Date.now() - 86400000 * 1.2,
                adminId: 'admin1',
                adminName: 'System Admin'
            }
        ],
        aiAnalysis: {
            category: 'Road & Infrastructure',
            sentiment: 'NEGATIVE',
            priority: '⚠️ HIGH',
            score: 0.88,
            reasoning: 'HIGH PRIORITY: Significant road & infrastructure problem affecting community (est. 2,000 people). 2 urgency factors. Requires PROMPT government response.',
            urgencyFactors: ['Human impact: "problem"', 'Public road affects all road users in the area'],
            impactLevel: 'Community',
            estimatedAffected: 2000,
            actionRequested: 'Immediate road & infrastructure repairs/restoration required'
        }
    },
    {
        id: '3',
        position: [24.9000, 94.0000],
        category: 'Healthcare',
        priority: 'critical',
        description: 'Primary health center lacks essential medicines',
        date: '2026-01-14',
        sentiment: 'NEGATIVE',
        status: 'pending',
        timestamp: Date.now() - 86400000 * 1.2,
        reportedBy: demoUsers[2],
        source: 'social_media',
        sourceDetails: { platform: 'twitter', originalUrl: 'https://twitter.com/example' },
        adminActions: [],
        aiAnalysis: {
            category: 'Healthcare',
            sentiment: 'NEGATIVE',
            priority: '🚨 CRITICAL',
            score: 0.95,
            reasoning: 'CRITICAL PRIORITY: Citizen reports urgent healthcare issue with 2 urgency indicators affecting community level (est. 1,500 people). IMMEDIATE GOVERNMENT ACTION REQUIRED.',
            urgencyFactors: ['System failure: "lacks"', 'Public facility serves large user base'],
            impactLevel: 'Community',
            estimatedAffected: 1500,
            actionRequested: 'Provision of healthcare services/resources'
        }
    },
    {
        id: '4',
        position: [24.6000, 93.8000],
        category: 'Electricity',
        priority: 'medium',
        description: 'Frequent power cuts lasting 6-8 hours daily',
        date: '2026-01-13',
        sentiment: 'NEGATIVE',
        status: 'resolved',
        timestamp: Date.now() - 86400000 * 2.5,
        reportedBy: demoUsers[3],
        source: 'voice',
        sourceDetails: { transcribed: true },
        adminActions: [
            {
                actionType: 'team_dispatched',
                actionTaken: 'Electrical maintenance crew deployed to fix transformer',
                timestamp: Date.now() - 86400000 * 2.3,
                adminId: 'admin1',
                adminName: 'System Admin'
            },
            {
                actionType: 'resolved',
                actionTaken: 'Transformer repaired, power supply restored',
                timestamp: Date.now() - 86400000 * 2,
                adminId: 'admin1',
                adminName: 'System Admin'
            }
        ],
        aiAnalysis: {
            category: 'Electricity',
            sentiment: 'NEGATIVE',
            priority: '⚠️ HIGH',
            score: 0.89,
            reasoning: 'HIGH PRIORITY: Significant electricity problem affecting community (est. 800 people). 3 urgency factors. Requires PROMPT government response.',
            urgencyFactors: ['Duration indicator: "daily"', 'System failure: "cuts"', 'Electrical infrastructure serves multi-household area'],
            impactLevel: 'Community',
            estimatedAffected: 800,
            actionRequested: 'Immediate electricity repairs/restoration required'
        }
    }
];

export const GrievanceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [grievances, setGrievances] = useState<Grievance[]>(() => {
        // Load from LocalStorage or use SEED_DATA
        const saved = localStorage.getItem('praja_grievances');
        return saved ? JSON.parse(saved) : SEED_DATA;
    });

    // Sync with LocalStorage
    useEffect(() => {
        localStorage.setItem('praja_grievances', JSON.stringify(grievances));
    }, [grievances]);

    const addGrievance = (data: Omit<Grievance, 'id' | 'date' | 'status' | 'timestamp' | 'adminActions'>, aiAnalysis?: AIAnalysisResult) => {
        const newGrievance: Grievance = {
            ...data,
            id: crypto.randomUUID(),
            date: new Date().toISOString().split('T')[0],
            status: 'pending',
            timestamp: Date.now(),
            adminActions: [],
            aiAnalysis
        };
        setGrievances(prev => [newGrievance, ...prev]);
    };

    const updateGrievanceStatus = (grievanceId: string, status: Grievance['status'], action: Omit<AdminAction, 'timestamp'>) => {
        setGrievances(prev => prev.map(g => {
            if (g.id === grievanceId) {
                return {
                    ...g,
                    status,
                    adminActions: [
                        ...g.adminActions,
                        {
                            ...action,
                            timestamp: Date.now()
                        }
                    ]
                };
            }
            return g;
        }));
    };

    // Compute Stats
    const stats: DashboardStats = {
        total: grievances.length,
        critical: grievances.filter(g => g.priority === 'critical').length,
        resolved: grievances.filter(g => g.status === 'resolved').length,
        avgResolutionTime: 36 // Hardcoded mock for now, or could compute if we had resolution timestamps
    };

    return (
        <GrievanceContext.Provider value={{ grievances, addGrievance, updateGrievanceStatus, stats }}>
            {children}
        </GrievanceContext.Provider>
    );
};

export const useGrievance = () => {
    const context = useContext(GrievanceContext);
    if (context === undefined) {
        throw new Error('useGrievance must be used within a GrievanceProvider');
    }
    return context;
};
