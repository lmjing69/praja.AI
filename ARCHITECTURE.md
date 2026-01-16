# Praja.AI - Architecture Overview

## 🏗️ Project Structure

This project follows a modern full-stack architecture with clear separation of concerns:

```
praja.AI/
├── src/                    # FRONTEND APPLICATION
├── docs/                   # DOCUMENTATION
├── backend/                # BACKEND SERVICES (Supabase)
└── public/                 # STATIC ASSETS
```

---

## Frontend Architecture

**Location:** `src/`

**Framework:** React 18 + TypeScript

**Key Directories:**
- `components/` - Reusable UI components
- `pages/` - Application routes/pages
- `context/` - State management
- `services/` - Business logic & AI
- `utils/` - Helper functions
- `styles/` - Global styling

**State Management:** React Context API

---

## AI/ML Services

**Location:** `src/services/aiService.ts`

**Capabilities:**
- Natural Language Processing
- Smart Categorization
- Priority Calculation
- Impact Assessment
- Sentiment Analysis

**Technology:** Custom JavaScript/TypeScript algorithms

---

## Backend & Database

**Technology:** Supabase (PostgreSQL + Auth)

**Location:** `src/lib/supabase.ts`

**Features:**
- User Authentication
- Real-time subscriptions
- Row-level security
- PostgreSQL database

**Schema:** Designed and ready for production deployment

---

## API Layer

**Primary:** REST-like Context API

**Endpoints:**
- Grievance submission
- AI analysis
- Status updates
- User authentication

**Future:** GraphQL API planned

---

## Deployment Architecture

```
Frontend (Vercel/Netlify)
    ↓
Backend API (Supabase)
    ↓
PostgreSQL Database
```

**CDN:** Static assets via Vercel Edge Network

---

## Technology Stack Summary

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, TypeScript |
| **UI Framework** | Custom components |
| **State** | Context API |
| **Routing** | React Router v6 |
| **Maps** | Leaflet.js |
| **Charts** | Recharts |
| **AI/ML** | Custom NLP algorithms |
| **Backend** | Supabase |
| **Database** | PostgreSQL |
| **Auth** | Supabase Auth |
| **Deployment** | Vercel |

Read specific READMEs in each directory for detailed information.
