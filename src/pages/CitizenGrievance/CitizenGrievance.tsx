import React, { useState, useEffect, useRef } from 'react';
import { Button, TextArea } from '../../components/common';
import { LocationPicker } from '../../components/map';
import { useGrievance } from '../../context';
import { useAuth } from '../../context';
import { analyzeGrievance, type AIAnalysisResult } from '../../services/aiService';
import './CitizenGrievance.css';

export const CitizenGrievance: React.FC = () => {
    const { addGrievance } = useGrievance();
    const { user } = useAuth();
    const [grievance, setGrievance] = useState('');
    const [location, setLocation] = useState<[number, number] | null>(null);
    const [phoneNumber, setPhoneNumber] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<AIAnalysisResult | null>(null);
    const [warning, setWarning] = useState('');

    // Voice input states
    const [isRecording, setIsRecording] = useState(false);
    const [isVoiceSupported, setIsVoiceSupported] = useState(false);
    const recognitionRef = useRef<any>(null);

    // Check for Web Speech API support
    useEffect(() => {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        setIsVoiceSupported(!!SpeechRecognition);
    }, []);

    const startVoiceRecording = () => {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

        if (!SpeechRecognition) {
            setWarning('Voice input not supported in your browser. Please use Chrome or Edge.');
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-IN'; // Indian English

        recognition.onstart = () => {
            setIsRecording(true);
            setWarning('');
        };

        recognition.onresult = (event: any) => {
            const transcript = Array.from(event.results)
                .map((result: any) => result[0].transcript)
                .join('');
            setGrievance(transcript);
        };

        recognition.onerror = (event: any) => {
            console.error('Speech recognition error:', event.error);
            setIsRecording(false);
            if (event.error === 'not-allowed') {
                setWarning('Microphone access denied. Please allow microphone permissions.');
            } else {
                setWarning('Voice recognition error. Please try again.');
            }
        };

        recognition.onend = () => {
            setIsRecording(false);
        };

        recognitionRef.current = recognition;
        recognition.start();
    };

    const stopVoiceRecording = () => {
        if (recognitionRef.current) {
            recognitionRef.current.stop();
            setIsRecording(false);
        }
    };

    const handleSubmit = async () => {
        if (grievance.trim() === '') {
            setWarning('Please enter a grievance');
            return;
        }

        if (!phoneNumber || phoneNumber.trim() === '') {
            setWarning('Please enter your contact number');
            return;
        }

        if (!location) {
            setWarning('Please select a location on the map');
            return;
        }

        setWarning('');
        setIsLoading(true);

        try {
            const analysisResult = await analyzeGrievance(grievance);
            setResult(analysisResult);

            // Sanitize priority string (remove emojis and whitespace)
            const cleanPriority = analysisResult.priority.replace(/[^a-zA-Z]/g, '').toLowerCase() as 'critical' | 'high' | 'medium' | 'low';

            //Add to global state with AI analysis and user info
            addGrievance({
                position: location,
                category: analysisResult.category,
                priority: cleanPriority,
                description: grievance,
                sentiment: analysisResult.sentiment as 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL',
                reportedBy: {
                    id: user?.id || 'anonymous',
                    name: user?.name || 'Anonymous Citizen',
                    email: user?.email || 'no-email',
                    phone: phoneNumber || user?.phone,
                    role: user?.role || 'citizen'
                },
                source: recognitionRef.current ? 'voice' : 'text',
                sourceDetails: recognitionRef.current ? { transcribed: true } : undefined
            }, analysisResult);

        } catch (error) {
            setWarning('An error occurred while analyzing the grievance');
        } finally {
            setIsLoading(false);
        }
    };

    const getPriorityClass = (priority: string) => {
        if (priority.includes('CRITICAL')) return 'priority-critical';
        if (priority.includes('HIGH')) return 'priority-high';
        if (priority.includes('MEDIUM')) return 'priority-medium';
        return 'priority-low';
    };

    const getSentimentClass = (sentiment: string) => {
        return sentiment === 'NEGATIVE' ? 'sentiment-negative' : 'sentiment-positive';
    };

    return (
        <div className="grievance-page">
            <div className="grievance-header">
                <h2 className="grievance-title">📥 Citizen Grievance</h2>
                <p className="grievance-description">
                    Submit your grievance for AI-powered analysis and prioritization
                </p>
            </div>

            <div className="grievance-form">
                <div className="grievance-form-group">
                    <TextArea
                        label="📝 Describe Your Issue"
                        placeholder="Describe your grievance in detail..."
                        value={grievance}
                        onChange={(e) => setGrievance(e.target.value)}
                        size="lg"
                        variant="glass"
                    />

                    {/* Voice Input Button */}
                    {isVoiceSupported && (
                        <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <button
                                type="button"
                                onClick={isRecording ? stopVoiceRecording : startVoiceRecording}
                                className={`voice-input-btn ${isRecording ? 'recording' : ''}`}
                                style={{
                                    padding: '0.75rem 1.5rem',
                                    background: isRecording
                                        ? 'linear-gradient(135deg, #ef4444, #dc2626)'
                                        : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '0.75rem',
                                    fontSize: '1rem',
                                    fontWeight: '600',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
                                }}
                            >
                                <span style={{ fontSize: '1.25rem' }}>
                                    {isRecording ? '🔴' : '🎤'}
                                </span>
                                {isRecording ? 'Stop Recording' : 'Voice Input'}
                            </button>
                            {isRecording && (
                                <span className="recording-indicator" style={{
                                    color: '#ef4444',
                                    fontWeight: '600',
                                    fontSize: '0.95rem',
                                    animation: 'pulse 1.5s ease-in-out infinite'
                                }}>
                                    ● Listening...
                                </span>
                            )}
                        </div>
                    )}
                </div>

                {/* Phone Number Input */}
                <div className="grievance-form-group">
                    <label htmlFor="phone-input" className="form-label">
                        📞 Contact Number <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input
                        id="phone-input"
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="Enter your phone number (e.g., +91 9876543210)"
                        className="phone-input"
                        required
                        style={{
                            width: '100%',
                            padding: '0.875rem 1rem',
                            fontSize: '1rem',
                            borderRadius: '0.75rem',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            background: 'rgba(255, 255, 255, 0.05)',
                            color: '#f3f4f6',
                            outline: 'none',
                            transition: 'all 0.3s ease'
                        }}
                        onFocus={(e) => {
                            e.target.style.borderColor = 'rgba(99, 102, 241, 0.5)';
                            e.target.style.background = 'rgba(255, 255, 255, 0.08)';
                        }}
                        onBlur={(e) => {
                            e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                            e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                        }}
                    />
                    <small style={{
                        color: '#9ca3af',
                        fontSize: '0.85rem',
                        marginTop: '0.5rem',
                        display: 'block'
                    }}>
                        Required for government agencies to contact you with urgent updates
                    </small>
                </div>

                <div className="grievance-form-group">
                    <LocationPicker
                        value={location}
                        onChange={setLocation}
                        label="📍 Select Issue Location (click on map)"
                    />
                </div>

                {warning && (
                    <div className="warning-message">
                        <span>⚠️</span>
                        {warning}
                    </div>
                )}

                <div className="grievance-submit-wrapper">
                    <Button
                        variant="primary"
                        size="lg"
                        onClick={handleSubmit}
                        isLoading={isLoading}
                    >
                        🔍 Analyze & Submit Grievance
                    </Button>
                </div>
            </div>

            {result && (
                <div className="analysis-results">
                    <div className="analysis-results-header">
                        <span>🧠</span>
                        <h3 className="analysis-results-title">Advanced AI Analysis</h3>
                    </div>

                    {/* Citizen Action Request */}
                    <div className="action-requested" style={{
                        marginBottom: '1.5rem',
                        padding: '1.25rem',
                        background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.15), rgba(16, 185, 129, 0.1))',
                        border: '2px solid rgba(34, 197, 94, 0.4)',
                        borderRadius: '0.75rem',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                            <span style={{ fontSize: '1.5rem' }}>🙏</span>
                            <strong style={{ fontSize: '1.1rem', color: '#22c55e' }}>Citizen Requests Help</strong>
                        </div>
                        <p style={{ margin: 0, fontSize: '1.05rem', lineHeight: 1.6, color: '#e0e0e0', fontWeight: 500 }}>
                            {result.actionRequested}
                        </p>
                    </div>

                    {/* AI Reasoning */}
                    <div className="ai-reasoning" style={{
                        marginBottom: '1.5rem',
                        padding: '1rem',
                        background: 'rgba(99, 102, 241, 0.1)',
                        border: '1px solid rgba(99, 102, 241, 0.3)',
                        borderRadius: '0.75rem',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                            <span>💡</span>
                            <strong>AI Analysis Summary</strong>
                        </div>
                        <p style={{ margin: 0, lineHeight: 1.6, color: '#e0e0e0' }}>
                            {result.reasoning}
                        </p>
                    </div>

                    {/* Main Stats Grid */}
                    <div className="analysis-results-grid">
                        <div className="result-card">
                            <p className="result-card-label">📂 Category</p>
                            <p className="result-card-value">{result.category}</p>
                        </div>
                        <div className="result-card">
                            <p className="result-card-label">😊 Sentiment</p>
                            <p className={`result-card-value ${getSentimentClass(result.sentiment)}`}>
                                {result.sentiment}
                            </p>
                        </div>
                        <div className="result-card">
                            <p className="result-card-label">🎯 Priority</p>
                            <p className={`result-card-value ${getPriorityClass(result.priority)}`}>
                                {result.priority}
                            </p>
                        </div>
                        <div className="result-card">
                            <p className="result-card-label">📊 Confidence</p>
                            <p className="result-card-value">
                                {(result.score * 100).toFixed(0)}%
                            </p>
                        </div>
                    </div>

                    {/* Impact Analysis */}
                    <div className="impact-analysis" style={{
                        margin: '1.5rem 0',
                        padding: '1rem',
                        background: 'rgba(249, 115, 22, 0.1)',
                        border: '1px solid rgba(249, 115, 22, 0.3)',
                        borderRadius: '0.75rem',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                            <span>🌍</span>
                            <strong>Impact Assessment</strong>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                            <div>
                                <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', color: '#999', marginBottom: '0.25rem' }}>
                                    Impact Scope
                                </p>
                                <p style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600, color: '#f97316' }}>
                                    {result.impactLevel}
                                </p>
                            </div>
                            <div>
                                <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', color: '#999', marginBottom: '0.25rem' }}>
                                    Estimated Affected
                                </p>
                                <p style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600, color: '#f97316' }}>
                                    ~{result.estimatedAffected.toLocaleString()} people
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Urgency Factors */}
                    {result.urgencyFactors && result.urgencyFactors.length > 0 && (
                        <div className="urgency-factors" style={{
                            marginBottom: '1.5rem',
                            padding: '1rem',
                            background: 'rgba(239, 68, 68, 0.1)',
                            border: '1px solid rgba(239, 68, 68, 0.3)',
                            borderRadius: '0.75rem',
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                                <span>⚡</span>
                                <strong>Detected Urgency Factors</strong>
                            </div>
                            <ul style={{ margin: 0, paddingLeft: '1.5rem', lineHeight: 1.8 }}>
                                {result.urgencyFactors.map((factor, index) => (
                                    <li key={index} style={{ color: '#e0e0e0' }}>{factor}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Location Info */}
                    {location && (
                        <div className="location-info" style={{
                            marginBottom: '1.5rem',
                            padding: '1rem',
                            background: 'rgba(34, 197, 94, 0.1)',
                            border: '1px solid rgba(34, 197, 94, 0.3)',
                            borderRadius: '0.75rem',
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                <span>📍</span>
                                <strong>Geospatial Data</strong>
                            </div>
                            <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', fontFamily: 'monospace', color: '#22c55e' }}>
                                Lat: {location[0].toFixed(6)}, Lng: {location[1].toFixed(6)}
                            </p>
                        </div>
                    )}

                    <div className="success-message" style={{
                        padding: '1rem',
                        background: 'rgba(34, 197, 94, 0.1)',
                        border: '1px solid rgba(34, 197, 94, 0.3)',
                        borderRadius: '0.75rem',
                        color: '#22c55e',
                        textAlign: 'center',
                        fontWeight: 500
                    }}>
                        ✅ Grievance analyzed and submitted successfully! View it on the Map or Admin Dashboard.
                    </div>
                </div>
            )}
        </div>
    );
};
