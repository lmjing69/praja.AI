// Grievance Types

export interface Grievance {
    id: string;
    content: string;
    category: string;
    sentiment: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL';
    priority: 'CRITICAL' | 'MEDIUM' | 'LOW';
    createdAt: Date;
    status: 'pending' | 'in-progress' | 'resolved';
}

export interface AnalysisResult {
    category: string;
    sentiment: 'POSITIVE' | 'NEGATIVE';
    priority: string;
    confidence: number;
}

export interface CategoryData {
    category: string;
    count: number;
}

export interface PriorityData {
    priority: string;
    count: number;
}

export interface DashboardMetrics {
    totalGrievances: number;
    criticalIssues: number;
    avgResolutionTime: string;
}
