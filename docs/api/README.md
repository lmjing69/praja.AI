# API Documentation

## Overview

Praja.AI exposes both internal Context API and external REST-like endpoints.

---

## Context API (Internal)

### GrievanceContext

**Location:** `src/context/GrievanceContext.tsx`

#### Methods

**1. addGrievance**

Add new grievance to the system.

```typescript
addGrievance(
  grievance: Omit<Grievance, 'id' | 'date' | 'status' | 'timestamp' | 'adminActions'>,
  aiAnalysis?: AIAnalysisResult
): void
```

**Parameters:**
```typescript
{
  position: [number, number],      // [lat, lng]
  category: string,
  priority: 'critical' | 'high' | 'medium' | 'low',
  description: string,
  sentiment: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL',
  reportedBy: {
    id: string,
    name: string,
    email: string,
    phone?: string,
    role: 'citizen' | 'admin'
  },
  source: 'text' | 'voice' | 'social_media',
  sourceDetails?: {
    platform?: string,
    originalUrl?: string,
    transcribed?: boolean
  }
}
```

**2. updateGrievanceStatus**

Update grievance status and add admin action.

```typescript
updateGrievanceStatus(
  grievanceId: string,
  status: 'pending' | 'in-progress' | 'resolved' | 'rejected',
  action: Omit<AdminAction, 'timestamp'>
): void
```

**3. stats**

Get dashboard statistics.

```typescript
stats: {
  total: number,
  critical: number,
  high: number,
  medium: number,
  low: number,
  pending: number,
  inProgress: number,
  resolved: number
}
```

---

### AuthContext

**Location:** `src/context/AuthContext.tsx`

#### Methods

**1. login**

```typescript
login(email: string, password: string): Promise<boolean>
```

**2. signup**

```typescript
signup(
  user: Omit<User, 'id'>,
  password: string
): Promise<boolean>
```

**3. logout**

```typescript
logout(): void
```

**4. user**

```typescript
user: User | null
```

---

## AI Analysis API

### analyzeGrievance

**Location:** `src/services/aiService.ts`

**Function:** Analyze grievance text with AI

```typescript
analyzeGrievance(text: string): Promise<AIAnalysisResult>
```

**Request:**
```typescript
{
  text: "No water for 3 days in Thangmeiband area!"
}
```

**Response:**
```typescript
{
  category: "Water Supply",
  priority: "🔴 CRITICAL",
  sentiment: "NEGATIVE",
  reasoning: "Duration indicator (3 days) + system failure + community impact = IMMEDIATE ACTION REQUIRED",
  citizenRequest: "Water supply provision/resources",
  urgencyFactors: [
    "duration: 3 days",
    "system failure: no",
    "community infrastructure affected"
  ],
  impact: "Community",
  estimatedPeople: "~400 people"
}
```

---

## REST API (Future - Supabase)

### Endpoints (Planned)

**Base URL:** `https://[project-id].supabase.co/rest/v1`

#### Grievances

**GET /grievances**
- List all grievances
- Query params: status, category, priority
- Auth: Required

**POST /grievances**
- Create new grievance
- Body: Grievance object
- Auth: Required

**PATCH /grievances/:id**
- Update grievance status
- Body: { status, adminAction }
- Auth: Admin only

**GET /grievances/:id**
- Get single grievance
- Auth: Required

#### Users

**GET /users/me**
- Get current user profile
- Auth: Required

**PATCH /users/me**
- Update user profile
- Body: User updates
- Auth: Required

---

## WebSocket API (Real-time)

### Channels

**grievances:new**
- Subscribe to new grievances
- Payload: Grievance object

**grievances:updated**
- Subscribe to status updates
- Payload: { id, status, action }

**Example:**
```typescript
supabase
  .channel('grievances:new')
  .on('INSERT', (payload) => {
    console.log('New grievance:', payload.new)
  })
  .subscribe()
```

---

## Error Responses

**Format:**
```typescript
{
  error: {
    code: string,
    message: string,
    details?: any
  }
}
```

**Common Codes:**
- `UNAUTHORIZED` - Auth required
- `FORBIDDEN` - Insufficient permissions
- `NOT_FOUND` - Resource not found
- `VALIDATION_ERROR` - Invalid input
- `INTERNAL_ERROR` - Server error

---

## Rate Limiting

**Limits:**
- 100 requests/minute (authenticated)
- 20 requests/minute (anonymous)

**Headers:**
- `X-RateLimit-Limit`
- `X-RateLimit-Remaining`
- `X-RateLimit-Reset`

---

## Authentication

**Method:** Bearer Token (JWT)

**Header:**
```
Authorization: Bearer [jwt_token]
```

**Token Expiry:** 1 hour

**Refresh:** Automatic via Supabase

---

## Postman Collection

See `docs/api/praja-ai-postman.json` for complete Postman collection (coming soon).

---

## GraphQL API (Roadmap)

Future enhancement to provide flexible querying.

**Example Query:**
```graphql
query {
  grievances(status: "pending", limit: 10) {
    id
    description
    category
    priority
    aiAnalysis {
      reasoning
      impact
    }
  }
}
```

---

For more details, see inline code documentation.
