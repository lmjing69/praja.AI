# Frontend Application

## Overview

This directory contains the complete React frontend application for Praja.AI.

## Structure

```
src/
├── components/         # Reusable UI Components
│   ├── common/        # Buttons, Inputs, TextArea
│   ├── admin/         # Admin-specific components
│   ├── charts/        # Data visualization
│   ├── map/           # Geospatial components
│   ├── layout/        # Header, Footer
│   └── social/        # Social media feed
│
├── pages/             # Application Pages/Routes
│   ├── CitizenGrievance/  # Grievance submission
│   ├── MyGrievances/      # Citizen transparency
│   ├── AdminDashboard/    # Admin panel
│   ├── PolicyInsights/    # Analytics dashboard
│   ├── MapPage/           # Interactive map
│   └── Auth/              # Login & Signup
│
├── context/           # State Management
│   ├── AuthContext.tsx        # User auth state
│   └── GrievanceContext.tsx   # Grievance data
│
├── services/          # Business Logic & AI
│   └── aiService.ts   # AI analysis engine
│
├── lib/               # External Integrations
│   └── supabase.ts    # Supabase client
│
├── utils/             # Utilities
│   └── constants.ts   # App constants
│
├── styles/            # Global Styles
│   └── globals.css    # CSS variables, reset
│
├── App.tsx            # Main application
└── main.tsx           # Entry point
```

## Key Technologies

- **React 18** - UI library
- **TypeScript** - Type safety
- **React Router** - Navigation
- **Context API** - State management
- **Vite** - Build tool

## Component Architecture

### Design Patterns

1. **Functional Components** - All components use hooks
2. **Context for State** - No prop drilling
3. **Custom Hooks** - Reusable logic (useGrievance, useAuth)
4. **Type Safety** - Full TypeScript coverage

### Naming Conventions

- Components: PascalCase (`Button.tsx`)
- Hooks: camelCase with 'use' prefix (`useAuth.ts`)
- Utils: camelCase (`formatDate.ts`)
- Constants: UPPER_SNAKE_CASE

## Running Frontend

```bash
npm run dev     # Development server
npm run build   # Production build
npm run preview # Preview build
```

## Environment Variables

Create `.env`:
```
VITE_SUPABASE_URL=your_url
VITE_SUPABASE_ANON_KEY=your_key
```

## Code Style

- **Indentation:** 4 spaces
- **Quotes:** Single quotes
- **Semicolons:** Yes
- **Trailing commas:** Yes

See individual component READMEs for specific documentation.
