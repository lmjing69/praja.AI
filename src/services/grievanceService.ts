// Grievance Analysis Service
import { CATEGORIES } from '../utils/constants';
import { delay } from '../utils/helpers';

export interface AnalysisResult {
    category: string;
    sentiment: 'POSITIVE' | 'NEGATIVE';
    priority: string;
    confidence: number;
}

/**
 * Mock AI analysis service
 * In production, this would call a real ML API
 */
export const analyzeGrievance = async (grievanceText: string): Promise<AnalysisResult> => {
    // Simulate API call delay
    await delay(1500);

    // Simple keyword-based categorization (mock)
    const text = grievanceText.toLowerCase();

    let category: string = CATEGORIES[0];
    if (text.includes('water') || text.includes('tap') || text.includes('supply')) {
        category = 'Water Supply';
    } else if (text.includes('electricity') || text.includes('power') || text.includes('light')) {
        category = 'Electricity';
    } else if (text.includes('road') || text.includes('pothole') || text.includes('bridge')) {
        category = 'Road & Infrastructure';
    } else if (text.includes('hospital') || text.includes('doctor') || text.includes('health')) {
        category = 'Healthcare';
    } else if (text.includes('police') || text.includes('crime') || text.includes('security')) {
        category = 'Law and Order';
    } else if (text.includes('bribe') || text.includes('corrupt')) {
        category = 'Corruption';
    } else if (text.includes('garbage') || text.includes('clean') || text.includes('drain')) {
        category = 'Sanitation';
    } else if (text.includes('school') || text.includes('teacher') || text.includes('education')) {
        category = 'Education';
    }

    // Simple sentiment analysis (mock)
    const negativeWords = ['problem', 'issue', 'bad', 'worse', 'terrible', 'urgent', 'emergency', 'broken', 'failed', 'no', 'not'];
    const negativeCount = negativeWords.filter(word => text.includes(word)).length;

    const sentiment: 'POSITIVE' | 'NEGATIVE' = negativeCount > 0 ? 'NEGATIVE' : 'POSITIVE';
    const score = Math.min(0.5 + negativeCount * 0.15, 0.99);

    // Determine priority
    let priority: string;
    if (sentiment === 'NEGATIVE' && score > 0.85) {
        priority = '🚨 CRITICAL';
    } else if (sentiment === 'NEGATIVE') {
        priority = '⚠️ MEDIUM';
    } else {
        priority = '🟢 LOW';
    }

    return {
        category,
        sentiment,
        priority,
        confidence: score
    };
};
