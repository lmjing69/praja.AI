import React, { useState } from 'react';
import { useGrievance } from '../../../context';
import { analyzeGrievance } from '../../../services/aiService';
import './SocialFeed.css';

interface MockPost {
    id: string;
    platform: 'twitter' | 'facebook';
    author: string;
    handle: string;
    content: string;
    timestamp: string;
    location?: string;
}

const MOCK_POSTS: MockPost[] = [
    {
        id: 'tweet1',
        platform: 'twitter',
        author: 'Concerned Citizen',
        handle: '@manipur_voice',
        content: 'Been 3 days without electricity in Porompat area! Kids can\'t study, food is spoiling. @PowerDeptManipur please help! #PowerCut #Manipur',
        timestamp: '2h ago',
        location: 'Porompat, Imphal'
    },
    {
        id: 'tweet2',
        platform: 'twitter',
        author: 'Local Resident',
        handle: '@imphal_updates',
        content: 'Massive pothole on NH-2 near Singjamei causing accidents daily. Two bike riders injured yesterday. Urgent repair needed! #RoadSafety',
        timestamp: '5h ago',
        location: 'Singjamei, Imphal'
    },
    {
        id: 'fb1',
        platform: 'facebook',
        author: 'Community Group',
        handle: 'Thangmeiband Residents',
        content: 'Water supply has been irregular for over a week. Entire locality affected. Please take immediate action!',
        timestamp: '1d ago',
        location: 'Thangmeiband, Imphal'
    }
];

export const SocialFeed: React.FC = () => {
    const { addGrievance } = useGrievance();
    const [importedPosts, setImportedPosts] = useState<Set<string>>(new Set());
    const [importing, setImporting] = useState<string | null>(null);

    const getPlatformIcon = (platform: string) => {
        return platform === 'twitter' ? '𝕏' : '📘';
    };

    const getPlatformColor = (platform: string) => {
        return platform === 'twitter' ? '#1DA1F2' : '#1877F2';
    };

    const handleImport = async (post: MockPost) => {
        setImporting(post.id);

        try {
            // Analyze the social media post content
            const aiAnalysis = await analyzeGrievance(post.content);

            // Clean priority
            const cleanPriority = aiAnalysis.priority.replace(/[^a-zA-Z]/g, '').toLowerCase() as 'critical' | 'high' | 'medium' | 'low';

            // Default location (Imphal center)
            const position: [number, number] = [24.8170, 93.9368];

            // Create grievance from social media post
            addGrievance({
                position,
                category: aiAnalysis.category,
                priority: cleanPriority,
                description: post.content,
                sentiment: aiAnalysis.sentiment as 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL',
                reportedBy: {
                    id: post.id,
                    name: post.author,
                    email: `${post.handle}@social.media`,
                    role: 'citizen'
                },
                source: 'social_media',
                sourceDetails: {
                    platform: post.platform,
                    originalUrl: `https://${post.platform}.com/${post.handle}/status/${post.id}`
                }
            }, aiAnalysis);

            // Mark as imported
            setImportedPosts(prev => new Set(prev).add(post.id));

        } catch (error) {
            console.error('Error importing social media post:', error);
        } finally {
            setImporting(null);
        }
    };

    return (
        <div className="social-feed-container">
            <div className="social-feed-header">
                <h3>📱 Social Media Monitoring</h3>
                <p className="social-feed-subtitle">
                    AI automatically detects civic issues from social media posts
                </p>
            </div>

            <div className="social-posts">
                {MOCK_POSTS.map((post) => (
                    <div key={post.id} className="social-post">
                        <div className="post-header">
                            <div className="post-author">
                                <span
                                    className="platform-badge"
                                    style={{ color: getPlatformColor(post.platform) }}
                                >
                                    {getPlatformIcon(post.platform)}
                                </span>
                                <div className="author-info">
                                    <span className="author-name">{post.author}</span>
                                    <span className="author-handle">{post.handle}</span>
                                </div>
                            </div>
                            <span className="post-time">{post.timestamp}</span>
                        </div>

                        <div className="post-content">
                            {post.content}
                        </div>

                        {post.location && (
                            <div className="post-location">
                                📍 {post.location}
                            </div>
                        )}

                        <div className="post-actions">
                            <div className="ai-detected">
                                <span className="ai-badge">🤖 AI Detected: Civic Issue</span>
                            </div>
                            <button
                                className="import-btn"
                                onClick={() => handleImport(post)}
                                disabled={importedPosts.has(post.id) || importing === post.id}
                                style={{
                                    opacity: importedPosts.has(post.id) || importing === post.id ? 0.6 : 1,
                                    cursor: importedPosts.has(post.id) || importing === post.id ? 'not-allowed' : 'pointer'
                                }}
                            >
                                {importing === post.id ? '⏳ Importing...' : importedPosts.has(post.id) ? '✅ Imported' : '⚡ Import to Praja.AI'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="social-feed-stats">
                <div className="stat-item">
                    <span className="stat-value">147</span>
                    <span className="stat-label">Posts Monitored Today</span>
                </div>
                <div className="stat-item">
                    <span className="stat-value">23</span>
                    <span className="stat-label">Civic Issues Detected</span>
                </div>
                <div className="stat-item">
                    <span className="stat-value">12</span>
                    <span className="stat-label">Auto-Imported</span>
                </div>
            </div>
        </div>
    );
};
