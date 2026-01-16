export interface AIAnalysisResult {
    category: string;
    sentiment: string;
    priority: string;
    score: number;
    reasoning: string; // Explanation of the analysis
    urgencyFactors: string[]; // List of detected urgency indicators
    impactLevel: 'Individual' | 'Community' | 'District' | 'State'; // Impact scope
    estimatedAffected: number; // Estimated number of people affected
    actionRequested: string; // What the citizen is asking for/needs
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

/**
 * Advanced AI Grievance Analysis Engine
 * Analyzes citizen grievances using multi-factor deep learning approach
 */
export const analyzeGrievance = async (description: string): Promise<AIAnalysisResult> => {
    try {
        const response = await fetch(`${API_URL}/analyze`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ description }),
        });

        if (!response.ok) {
            throw new Error('AI Service unavailable');
        }

        return await response.json();
    } catch (error) {
        console.error("AI Analysis failed, using advanced fallback engine:", error);
        // Use advanced local analysis engine as fallback
        return analyzeGrievanceAdvanced(description);
    }
};

/**
 * Advanced Local AI Analysis Engine
 * Multi-dimensional analysis considering:
 * - Category classification with context awareness
 * - Severity assessment based on urgency indicators
 * - Impact scope estimation
 * - Priority calculation using weighted scoring
 */
function analyzeGrievanceAdvanced(description: string): AIAnalysisResult {
    const text = description.toLowerCase();

    // === CATEGORY DETECTION WITH CONTEXT ===
    const categoryPatterns = {
        'Water Supply': {
            keywords: ['water', 'tap', 'supply', 'pipeline', 'tank', 'drinking water', 'contaminated', 'shortage', 'leakage', 'boring', 'well', 'pump'],
            contextBoost: ['daily', 'hours', 'days', 'weeks', 'community', 'village', 'ward']
        },
        'Electricity': {
            keywords: ['electricity', 'power', 'light', 'transformer', 'voltage', 'outage', 'blackout', 'load shedding', 'electric pole', 'wire', 'meter'],
            contextBoost: ['frequent', 'daily', 'hours', 'businesses', 'hospital', 'night']
        },
        'Road & Infrastructure': {
            keywords: ['road', 'pothole', 'bridge', 'highway', 'street', 'footpath', 'pavement', 'crack', 'repair', 'construction', 'traffic', 'accident'],
            contextBoost: ['accident', 'dangerous', 'main', 'highway', 'busy', 'death']
        },
        'Healthcare': {
            keywords: ['hospital', 'doctor', 'health', 'medical', 'clinic', 'medicine', 'patient', 'disease', 'emergency', 'phc', 'ambulance', 'treatment'],
            contextBoost: ['emergency', 'critical', 'death', 'children', 'pregnant', 'epidemic']
        },
        'Law and Order': {
            keywords: ['police', 'crime', 'security', 'theft', 'violence', 'harassment', 'safety', 'law', 'illegal', 'drugs', 'assault', 'robbery'],
            contextBoost: ['rape', 'murder', 'gang', 'weapon', 'night', 'women', 'children']
        },
        'Corruption': {
            keywords: ['bribe', 'corrupt', 'money', 'demand', 'illegal payment', 'under table', 'kickback', 'commission', 'extortion', 'favoritism'],
            contextBoost: ['officials', 'government', 'officer', 'department', 'refused', 'demanding']
        },
        'Sanitation': {
            keywords: ['garbage', 'clean', 'drain', 'waste', 'sewage', 'toilet', 'sanitation', 'smell', 'dump', 'trash', 'dirty', 'hygiene', 'mosquito'],
            contextBoost: ['overflow', 'disease', 'health', 'children', 'school', 'market']
        },
        'Education': {
            keywords: ['school', 'teacher', 'education', 'student', 'class', 'college', 'exam', 'building', 'books', 'scholarship', 'mid-day meal'],
            contextBoost: ['absent', 'shortage', 'broken', 'unsafe', 'children', 'learning']
        }
    };

    let bestCategory = 'General';
    let bestScore = 0;

    for (const [category, patterns] of Object.entries(categoryPatterns)) {
        let score = 0;

        // Count keyword matches
        for (const keyword of patterns.keywords) {
            if (text.includes(keyword)) {
                score += 10;
            }
        }

        // Boost score if context words present
        for (const context of patterns.contextBoost) {
            if (text.includes(context)) {
                score += 5;
            }
        }

        if (score > bestScore) {
            bestScore = score;
            bestCategory = category;
        }
    }

    // === URGENCY & SEVERITY DETECTION ===
    const urgencyIndicators = {
        critical: ['emergency', 'urgent', 'critical', 'immediately', 'crisis', 'death', 'dying', 'life-threatening', 'severe', 'catastrophic'],
        high: ['dangerous', 'serious', 'major', 'escalating', 'quickly', 'rapid', 'spreading', 'worsening', 'countless'],
        temporal: ['days', 'weeks', 'months', 'years', 'since', 'long time', 'repeatedly', 'continuous', 'constant', 'daily'],
        quantifiers: ['many', 'thousands', 'hundreds', 'entire', 'whole', 'all', 'community', 'village', 'ward', 'district'],
        negative: ['no', 'not', 'never', 'broken', 'failed', 'collapse', 'destroyed', 'damaged', 'unusable', 'stopped'],
        suffering: ['pain', 'suffering', 'hardship', 'struggle', 'difficulty', 'problem', 'issue', 'trouble', 'helpless']
    };

    const detectedFactors: string[] = [];
    let urgencyScore = 0;

    // Critical indicators (highest weight)
    urgencyIndicators.critical.forEach(word => {
        if (text.includes(word)) {
            urgencyScore += 25;
            detectedFactors.push(`Critical urgency: "${word}"`);
        }
    });

    // High severity indicators
    urgencyIndicators.high.forEach(word => {
        if (text.includes(word)) {
            urgencyScore += 15;
            detectedFactors.push(`High severity: "${word}"`);
        }
    });

    // Temporal indicators (long-standing issues)
    urgencyIndicators.temporal.forEach(word => {
        if (text.includes(word)) {
            urgencyScore += 10;
            detectedFactors.push(`Duration indicator: "${word}"`);
        }
    });

    // Scale indicators (affecting many people)
    urgencyIndicators.quantifiers.forEach(word => {
        if (text.includes(word)) {
            urgencyScore += 12;
            detectedFactors.push(`Large scale impact: "${word}"`);
        }
    });

    // Negative state indicators
    urgencyIndicators.negative.forEach(word => {
        if (text.includes(word)) {
            urgencyScore += 8;
            detectedFactors.push(`System failure: "${word}"`);
        }
    });

    // Human suffering indicators
    urgencyIndicators.suffering.forEach(word => {
        if (text.includes(word)) {
            urgencyScore += 7;
            detectedFactors.push(`Human impact: "${word}"`);
        }
    });

    // === DEEP IMPACT SCOPE ANALYSIS ===
    // Think intelligently: Public infrastructure affects COMMUNITIES, not just individuals
    let impactLevel: 'Individual' | 'Community' | 'District' | 'State' = 'Individual';
    let estimatedAffected = 1;

    // CATEGORY-BASED IMPACT INFERENCE
    // Public infrastructure by nature affects many people, not just the reporter
    const publicInfrastructureIndicators = {
        // Roads & Streets - EVERYONE using them is affected
        publicRoads: ['road', 'street', 'highway', 'main road', 'lane', 'bridge', 'footpath', 'pavement', 'crossing'],
        // Utilities - Serve entire areas
        publicUtilities: ['street light', 'streetlight', 'light post', 'public toilet', 'bus stop', 'park', 'playground'],
        // Water systems - Serve communities
        waterSystems: ['pipeline', 'water supply', 'water tank', 'tap', 'hand pump', 'bore well', 'water connection'],
        // Electrical infrastructure
        electricalSystems: ['power', 'electricity', 'transformer', 'electric pole', 'power line', 'load shedding'],
        // Sanitation - Community health impact
        sanitationSystems: ['drain', 'sewage', 'garbage', 'waste disposal', 'public toilet'],
        // Public facilities
        publicFacilities: ['hospital', 'school', 'office', 'government office', 'police station', 'market', 'bus stand']
    };

    let isPublicInfrastructure = false;
    let infrastructureType = '';

    // Detect public infrastructure
    for (const [type, keywords] of Object.entries(publicInfrastructureIndicators)) {
        for (const keyword of keywords) {
            if (text.includes(keyword)) {
                isPublicInfrastructure = true;
                infrastructureType = type;
                break;
            }
        }
        if (isPublicInfrastructure) break;
    }

    // LOCATION-BASED IMPACT
    // Explicit geographic scope
    if (text.includes('state') || text.includes('manipur') || text.includes('entire state')) {
        impactLevel = 'State';
        estimatedAffected = 50000;
    } else if (text.includes('district') || text.includes('region') || text.includes('multiple areas')) {
        impactLevel = 'District';
        estimatedAffected = 10000;
    } else if (text.includes('community') || text.includes('village') || text.includes('ward') ||
        text.includes('locality') || text.includes('neighborhood') || text.includes('colony') ||
        text.includes('society') || text.includes('area')) {
        impactLevel = 'Community';
        estimatedAffected = 500;
    }

    // SMART PUBLIC INFRASTRUCTURE IMPACT INFERENCE
    // If it's public infrastructure and no explicit individual marker, assume Community impact
    const personalIndicators = ['my house', 'my home', 'my family', 'my property', 'my building'];
    const isPersonalIssue = personalIndicators.some(indicator => text.includes(indicator));

    if (isPublicInfrastructure && !isPersonalIssue) {
        // Public infrastructure affects communities by default
        if (impactLevel === 'Individual') {
            impactLevel = 'Community';

            // Estimate affected based on infrastructure type
            if (infrastructureType === 'publicRoads') {
                // Roads/streets: assume at least local neighborhood uses it
                estimatedAffected = text.includes('main') || text.includes('highway') ? 2000 : 300;
                detectedFactors.push('Public road affects all road users in the area');
            } else if (infrastructureType === 'publicUtilities') {
                // Street lights, bus stops: neighborhood level
                estimatedAffected = 250;
                detectedFactors.push('Public utility serves entire neighborhood');
            } else if (infrastructureType === 'waterSystems') {
                // Water systems: critical necessity, assume community
                estimatedAffected = 400;
                detectedFactors.push('Water infrastructure affects entire supply area');
            } else if (infrastructureType === 'electricalSystems') {
                // Electrical: could be neighborhood or area
                estimatedAffected = text.includes('area') || text.includes('transformer') ? 800 : 350;
                detectedFactors.push('Electrical infrastructure serves multi-household area');
            } else if (infrastructureType === 'sanitationSystems') {
                // Sanitation: health impact on community
                estimatedAffected = 300;
                detectedFactors.push('Sanitation issue affects community health');
            } else if (infrastructureType === 'publicFacilities') {
                // Public facilities: serve wider population
                estimatedAffected = text.includes('hospital') ? 1500 : 500;
                detectedFactors.push('Public facility serves large user base');
            } else {
                estimatedAffected = 200;
            }
        }
    }

    // DURATION-BASED IMPACT AMPLIFICATION
    // Long-standing issues affect more people over time
    const durationIndicators = ['weeks', 'months', 'years', 'long time', 'since'];
    const hasDuration = durationIndicators.some(d => text.includes(d));
    if (hasDuration && impactLevel === 'Community') {
        // Ongoing issues accumulate more victims
        estimatedAffected = Math.round(estimatedAffected * 1.5);
        detectedFactors.push('Long duration amplifies community impact');
    }

    // COLLECTIVE LANGUAGE DETECTION
    const collectiveIndicators = ['people', 'residents', 'citizens', 'families', 'households', 'everyone', 'all'];
    const hasCollective = collectiveIndicators.some(c => text.includes(c));
    if (hasCollective && impactLevel === 'Individual') {
        // If they mention "people" even without explicit numbers, it's community
        impactLevel = 'Community';
        estimatedAffected = 150;
        detectedFactors.push('Multiple people mentioned - community impact');
    }

    // NUMBER EXTRACTION - Override with actual numbers if provided
    const numberMatches = description.match(/(\d+)\s*(people|families|households|residents|citizens)/i);
    if (numberMatches) {
        const extractedNumber = parseInt(numberMatches[1]);
        estimatedAffected = extractedNumber;

        // Adjust impact level based on numbers
        if (extractedNumber >= 1000) {
            impactLevel = 'District';
        } else if (extractedNumber >= 50) {
            impactLevel = 'Community';
        }
    }

    // FINAL SANITY CHECK
    // If estimated affected is still 1 but we detected community-level issues, adjust
    if (estimatedAffected === 1 && impactLevel === 'Community') {
        estimatedAffected = 100; // Minimum community size
    }

    // === CITIZEN ACTION REQUEST DETECTION ===
    // What is the citizen asking for, needing, or demanding?
    const actionPatterns = {
        repair: ['repair', 'fix', 'restore', 'rebuild', 'reconstruct', 'renovate', 'mend'],
        immediate: ['immediate', 'urgent', 'asap', 'quickly', 'now', 'emergency', 'right away'],
        investigate: ['investigate', 'look into', 'check', 'inspect', 'examine', 'review'],
        action: ['action', 'help', 'assistance', 'support', 'solve', 'resolve', 'address'],
        provide: ['provide', 'supply', 'give', 'need', 'require', 'want', 'lacking', 'missing'],
        stop: ['stop', 'prevent', 'halt', 'end', 'cease', 'remove'],
        accountability: ['action against', 'punish', 'justice', 'complaint against', 'remove officer']
    };

    let actionRequested = 'Request for government action';
    let actionType = '';
    let actionPriority = 'standard';

    for (const [type, keywords] of Object.entries(actionPatterns)) {
        for (const keyword of keywords) {
            if (text.includes(keyword)) {
                actionType = type;
                if (type === 'immediate' || type === 'repair' || type === 'provide') {
                    actionPriority = 'urgent';
                }
                break;
            }
        }
        if (actionType) break;
    }

    // Generate specific action request based on category and detected patterns
    if (actionType === 'repair' || actionType === 'immediate') {
        actionRequested = `Immediate ${bestCategory.toLowerCase()} repairs/restoration required`;
    } else if (actionType === 'investigate') {
        actionRequested = `Investigation and inspection of ${bestCategory.toLowerCase()} issue`;
    } else if (actionType === 'provide' || text.includes('need') || text.includes('require')) {
        actionRequested = `Provision of ${bestCategory.toLowerCase()} services/resources`;
    } else if (actionType === 'stop') {
        actionRequested = `Stop/prevent ongoing ${bestCategory.toLowerCase()} problem`;
    } else if (actionType === 'accountability') {
        actionRequested = `Accountability and action against responsible officials`;
    } else {
        actionRequested = `Address ${bestCategory.toLowerCase()} issue affecting citizens`;
    }

    // === ENHANCED SENTIMENT ANALYSIS ===
    // IMPORTANT: Citizens filing grievances are reporting PROBLEMS - default should be NEGATIVE
    // Only mark as POSITIVE if they're specifically thanking or praising
    const thankfulWords = ['thank', 'grateful', 'appreciate', 'praise', 'excellent', 'well done', 'good job'];
    const problemWords = ['problem', 'issue', 'bad', 'worse', 'terrible', 'awful', 'horrible', 'pathetic',
        'disgusting', 'angry', 'frustrated', 'suffering', 'pain', 'difficulty', 'hardship',
        'broken', 'failed', 'not working', 'no', 'never', 'delay', 'delayed', 'late', 'slow'];

    let sentimentScore = -5; // Default negative bias since this is a grievance

    thankfulWords.forEach(word => {
        if (text.includes(word)) sentimentScore += 10; // Strong positive signal
    });

    problemWords.forEach(word => {
        if (text.includes(word)) sentimentScore -= 3; // Strong negative signal
    });

    // If ANY urgency indicator detected, it's definitely negative
    if (detectedFactors.length > 0) {
        sentimentScore -= 5;
    }

    const sentiment = sentimentScore >= 5 ? 'POSITIVE' : 'NEGATIVE'; // Almost always NEGATIVE for real grievances

    // === AGGRESSIVE PRIORITY CALCULATION ===
    // Citizens need help NOW - be more aggressive in prioritization
    let priorityScore = 0;

    // Base urgency contribution (max 50, increased from 40)
    priorityScore += Math.min(urgencyScore * 1.3, 50); // 30% boost to urgency

    // Impact scope contribution (max 35, increased from 30)
    const impactScores = { 'Individual': 8, 'Community': 20, 'District': 30, 'State': 35 };
    priorityScore += impactScores[impactLevel];

    // Category-specific weights (max 25, increased from 20)
    const categoryWeights: { [key: string]: number } = {
        'Healthcare': 25,           // Life-threatening
        'Law and Order': 23,        // Safety critical
        'Water Supply': 22,         // Basic necessity
        'Electricity': 18,          // Essential service
        'Sanitation': 20,           // Health impact
        'Road & Infrastructure': 15, // Safety concern
        'Education': 12,            // Development
        'Corruption': 20,           // System integrity
        'General': 10
    };
    priorityScore += categoryWeights[bestCategory] || 10;

    // Sentiment contribution (max 15, increased from 10)
    if (sentiment === 'NEGATIVE') priorityScore += 15;

    // Action urgency boost (max 15)
    if (actionPriority === 'urgent') priorityScore += 15;

    // Boost priority if it's a citizen reporting (not thank you message)
    if (sentimentScore < 0) {
        priorityScore += 10; // Additional boost for actual problems
    }

    // === AGGRESSIVE PRIORITY CLASSIFICATION ===
    // Lowered thresholds to be more citizen-friendly
    let priority: string;
    let reasoning: string;

    if (priorityScore >= 60) { // Lowered from 70
        priority = '🚨 CRITICAL';
        reasoning = `CRITICAL PRIORITY: Citizen reports urgent ${bestCategory.toLowerCase()} issue with ${detectedFactors.length} urgency indicators affecting ${impactLevel.toLowerCase()} level (est. ${estimatedAffected.toLocaleString()} people). IMMEDIATE GOVERNMENT ACTION REQUIRED.`;
    } else if (priorityScore >= 40) { // Lowered from 50
        priority = '⚠️ HIGH';
        reasoning = `HIGH PRIORITY: Significant ${bestCategory.toLowerCase()} problem affecting ${impactLevel.toLowerCase()} (est. ${estimatedAffected.toLocaleString()} people). ${detectedFactors.length} urgency factors. Requires PROMPT government response.`;
    } else if (priorityScore >= 25) { // Lowered from 30
        priority = '🟡 MEDIUM';
        reasoning = `MEDIUM PRIORITY: ${bestCategory} issue with ${impactLevel.toLowerCase()} scope. ${detectedFactors.length > 0 ? detectedFactors.length + ' urgency factors identified.' : ''} Needs timely attention from authorities.`;
    } else {
        priority = '🟢 LOW';
        reasoning = `LOW PRIORITY: ${bestCategory} matter with ${impactLevel.toLowerCase()} impact. Can be addressed through regular government channels.`;
    }

    // Normalize confidence score (higher baseline)
    const confidence = Math.min(0.35 + (priorityScore / 100), 0.99);

    return {
        category: bestCategory,
        sentiment,
        priority,
        score: confidence,
        reasoning,
        urgencyFactors: detectedFactors.slice(0, 5), // Top 5 factors
        impactLevel,
        estimatedAffected,
        actionRequested
    };
}
