# Implementation Plan: Multi-Channel & Transparency Features

## Overview
Complete the hackathon requirements by adding **voice input**, **citizen transparency**, and **policy insights** features to the Praja.AI platform.

---

## 1. Voice Input System

### Approach
Use **Web Speech API** (browser-native) for real-time speech-to-text conversion.

### Components to Modify

#### [MODIFY] [CitizenGrievance.tsx](file:///home/lmjing/praja.AI/src/pages/CitizenGrievance/CitizenGrievance.tsx)
**Changes**:
- Add microphone button next to textarea
- Implement `startVoiceRecording()` using `webkitSpeechRecognition`
- Add visual feedback (pulsing mic icon, "Listening..." text)
- Append recognized text to grievance description
- Handle errors gracefully (browser support, permissions)

**Technical Details**:
```typescript
const recognition = new (window as any).webkitSpeechRecognition();
recognition.continuous = true;
recognition.interimResults = true;
recognition.lang = 'en-IN'; // Indian English

recognition.onresult = (event) => {
  const transcript = Array.from(event.results)
    .map(result => result[0].transcript)
    .join('');
  setGrievance(transcript);
};
```

### User Flow
1. Citizen clicks 🎤 microphone button
2. Browser requests microphone permission
3. Visual indicator shows "Recording..."
4. Speech is converted to text in real-time
5. Text appears in description field
6. Citizen can edit before submitting
7. AI analyzes as normal

---

## 2. Citizen Transparency Dashboard

### New Page: "My Grievances"

#### [NEW] [pages/MyGrievances/MyGrievances.tsx](file:///home/lmjing/praja.AI/src/pages/MyGrievances/MyGrievances.tsx)
**Purpose**: Allow citizens to track their own submitted grievances.

**Features**:
- Filter grievances by logged-in user's email
- Display as timeline cards:
  - Submission date
  - Current status with progress indicator
  - AI analysis summary
  - Admin actions taken (read-only timeline)
  - Estimated resolution time
- Search and filter by status/category

**Layout**:
```
┌─────────────────────────────────────┐
│  My Grievances (3)                  │
├─────────────────────────────────────┤
│ [Filters: All | Pending | Resolved] │
├─────────────────────────────────────┤
│                                     │
│  📍 Water Supply - CRITICAL         │
│  Submitted: 2 days ago              │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  Status: IN-PROGRESS                │
│  └─ 12h ago: Team dispatched        │
│  └─ Just now: Under investigation   │
│  Estimated resolution: 2 days       │
│                                     │
└─────────────────────────────────────┘
```

#### [MODIFY] Navigation
Add "My Grievances" link for citizens in the header.

---

## 3. Policy Insights Dashboard

### New Admin Page: "Policy Insights"

#### [NEW] [pages/PolicyInsights/PolicyInsights.tsx](file:///home/lmjing/praja.AI/src/pages/PolicyInsights/PolicyInsights.tsx)
**Purpose**: Provide data-driven policy recommendations for government decision-makers.

**Analytics to Display**:

**Trend Analysis**:
- Line chart: Grievances over time (daily/weekly/monthly)
- Category breakdown trends
- Resolution time trends

**Hotspot Detection**:
- Heat map showing geographic clusters
- Areas with highest grievance density
- Underserved regions (high grievances, low resolution)

**Category Insights**:
- Most reported categories
- Categories with longest resolution times
- Emerging issues (trending upward)

**Policy Recommendations** (AI-generated):
```typescript
interface PolicyRecommendation {
  issue: string;           // "Water supply complaints up 40%"
  affectedArea: string;    // "Thangmeiband, Porompat"
  recommendation: string;  // "Allocate additional water tankers"
  priority: 'high' | 'medium' | 'low';
  estimatedImpact: string; // "Would help ~1,200 citizens"
}
```

**Layout**:
```
┌─────────────────────────────────────┐
│  📊 Policy Insights Dashboard       │
├─────────────────────────────────────┤
│  Trends | Hotspots | Recommendations│
├─────────────────────────────────────┤
│                                     │
│  🔥 Top Issues This Month:          │
│  1. Water Supply (45 reports) ↑20% │
│  2. Roads (32 reports) ↓5%         │
│  3. Electricity (28 reports) ↑15%  │
│                                     │
│  💡 AI Recommendations:             │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  🚨 HIGH PRIORITY                   │
│  Water supply complaints up 40%    │
│  in Thangmeiband area              │
│  → Recommend: Deploy 3 additional  │
│    water tankers to the region     │
│  Est. Impact: 800 citizens         │
│                                     │
└─────────────────────────────────────┘
```

#### Analytics Helper Functions
Create utility to analyze grievance data:

```typescript
// src/utils/policyAnalytics.ts
export const generatePolicyInsights = (grievances: Grievance[]) => {
  return {
    trends: calculateTrends(grievances),
    hotspots: identifyHotspots(grievances),
    recommendations: generateRecommendations(grievances)
  };
};

const generateRecommendations = (grievances: Grievance[]) => {
  // Find categories with >20% increase
  // Identify underserved areas
  // Calculate resource allocation suggestions
};
```

---

## 4. Multi-Channel Integration

### Data Model Updates

#### [MODIFY] [GrievanceContext.tsx](file:///home/lmjing/praja.AI/src/context/GrievanceContext.tsx)

Add `source` field to Grievance interface:

```typescript
export interface Grievance extends GrievanceLocation {
  // ... existing fields
  source: 'text' | 'voice' | 'social_media';
  sourceDetails?: {
    platform?: string;      // 'twitter', 'facebook', etc
    originalUrl?: string;   // link to social media post
    transcribed?: boolean;  // if voice was transcribed
  };
}
```

### Visual Indicators

Add channel badges in grievance displays:
- 💬 **Text** (blue)
- 🎤 **Voice** (green)
- 📱 **Social** (purple)

#### [MODIFY] [GrievanceTable.tsx](file:///home/lmjing/praja.AI/src/components/admin/GrievanceTable/GrievanceTable.tsx)
Add source badge column showing submission channel.

---

## 5. Social Media Simulation

### Mock Social Media Feed

#### [NEW] [components/SocialMediaFeed/SocialMediaFeed.tsx](file:///home/lmjing/praja.AI/src/components/SocialMediaFeed/SocialMediaFeed.tsx)

**Purpose**: Demonstrate how social media posts would be ingested.

**Features**:
- Display mock tweets/posts about civic issues
- "Import to Praja.AI" button
- Shows how AI would analyze social media content
- Adds to grievances with `source: 'social_media'`

**Sample Mock Posts**:
```typescript
const mockSocialPosts = [
  {
    id: 'tweet_1',
    platform: 'twitter',
    author: '@citizen_voice',
    content: 'No power in our area for 3 hours! This is getting ridiculous. #PowerCut #ImphalEast',
    timestamp: Date.now() - 3600000,
    location: [24.8170, 93.9368]
  }
];
```

---

## Implementation Order (Tonight)

### Phase 1: Voice Input (30 mins)
- [ ] Add microphone button UI
- [ ] Implement Web Speech API
- [ ] Add recording indicators
- [ ] Test with sample phrases

### Phase 2: Citizen Transparency (45 mins)
- [ ] Create MyGrievances page
- [ ] Add filtering by user
- [ ] Display status timeline
- [ ] Add to navigation

### Phase 3: Policy Insights (60 mins)
- [ ] Create PolicyInsights page
- [ ] Implement trend calculations
- [ ] Add recommendation engine
- [ ] Create visualizations

### Phase 4: Multi-Channel Integration (30 mins)
- [ ] Add `source` field to data model
- [ ] Update seed data with varied sources
- [ ] Add channel badges
- [ ] Test all channels displaying

### Phase 5: Social Media Demo (Optional, 20 mins)
- [ ] Create mock social feed component
- [ ] Add import functionality
- [ ] Show in demo

---

## Verification Plan

### Manual Testing
1. **Voice Input**: Record sample grievance, verify transcription
2. **Citizen View**: Login as citizen, see only their grievances
3. **Policy Insights**: Check calculations are accurate
4. **Multi-Channel**: Verify all sources display correctly

### Demo Preparation
1. Record screen demo showing voice input
2. Screenshot citizen transparency features
3. Screenshot policy recommendations
4. Update walkthrough with new features

---

## Success Criteria

✅ Citizens can submit grievances via **voice**
✅ Citizens can **track their own** grievances
✅ Admins see **data-driven policy insights**
✅ System shows **multi-channel** sources (text/voice/social)
✅ All features work smoothly in live demo

This completes all hackathon requirements! 🚀
