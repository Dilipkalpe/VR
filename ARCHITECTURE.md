# System Architecture

## Overview

Real Estate Virtual Tour & Virtual Staging Platform — a full-stack TypeScript monorepo with React frontend, Express backend, and MongoDB persistence.

```
┌─────────────────────────────────────────────────────────────────┐
│                        Client (Browser)                         │
│  React + TypeScript │ Three.js │ Zustand │ React Router         │
└────────────────────────────┬────────────────────────────────────┘
                             │ REST / JWT
┌────────────────────────────▼────────────────────────────────────┐
│                     Express API (Node.js)                       │
│  Auth │ Properties │ Tours │ Bookings │ AI │ Uploads            │
└────────────────────────────┬────────────────────────────────────┘
                             │ Mongoose ODM
┌────────────────────────────▼────────────────────────────────────┐
│                         MongoDB                                 │
│  Users │ Properties │ Tours │ Bookings │ Inquiries │ Favorites  │
└─────────────────────────────────────────────────────────────────┘
```

## Folder Structure

```
VR/
├── backend/                 # Node.js + Express + TypeScript API
│   ├── src/
│   │   ├── config/          # DB, env, multer
│   │   ├── controllers/     # Route handlers
│   │   ├── middleware/      # Auth, error handling, validation
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # Express routers
│   │   ├── services/        # Business logic (AI, recommendations)
│   │   ├── utils/           # Helpers
│   │   └── index.ts         # Entry point
│   ├── uploads/             # Uploaded images & 3D assets
│   └── seed/                # Sample data seeder
├── frontend/                # React + Vite + TypeScript SPA
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── hooks/           # Custom React hooks
│   │   ├── pages/           # Route pages
│   │   ├── services/        # API client layer
│   │   ├── store/           # Zustand state stores
│   │   ├── three/           # Three.js virtual tour & staging
│   │   ├── types/           # Shared TypeScript types
│   │   └── utils/           # Helpers
│   └── public/
├── docs/
│   ├── API.md               # REST API documentation
│   └── DATABASE.md          # MongoDB schema reference
└── README.md                # Setup instructions
```

## Core Modules

### 1. Property Management
- CRUD for listings with search, filters (price, beds, type, location)
- Image gallery, floor plans, construction timeline metadata
- Admin dashboard for upload and lifecycle management

### 2. 3D Virtual Tour (Three.js)
- Panoramic 360° room viewing with equirectangular textures
- Hotspot-based room-to-room navigation
- First-person controls: WASD movement, mouse look, zoom, pan
- Future-ready WebXR hooks for AR/VR headsets

### 3. Virtual Staging
- Empty room base mesh with drag-and-drop furniture placement
- Category catalog: Sofa, Bed, Dining Table, Wardrobe, Lighting, etc.
- Color/finish customization per item
- Scene state persisted per property tour session

### 4. Under-Construction Visualization
- Timeline slider mapping construction phases (Foundation → Structure → Finishing → Complete)
- Side-by-side planned vs completed view comparison
- Progress percentage and milestone markers

### 5. AI Features
- **Furniture Recommendations**: Rule-based + style-matching engine suggesting items by room type, budget, and existing selections
- **Property Inquiry Chatbot**: Context-aware responses using property data; extensible to LLM API

### 6. Authentication & Roles
- JWT access tokens (7-day expiry)
- Roles: `admin` (full CRUD) | `user` (browse, favorites, bookings, inquiries)

## Data Flow

```
User → Login → JWT stored in localStorage
     → Browse Properties → GET /api/properties?filters
     → Property Detail → GET /api/properties/:id
     → Virtual Tour → GET /api/tours/:propertyId → Three.js scene
     → Virtual Staging → Local scene state + POST /api/tours/:id/staging
     → Favorites → POST/DELETE /api/favorites
     → Booking/Inquiry → POST /api/bookings | /api/inquiries
     → AI Chat → POST /api/ai/chat
     → AI Furniture → POST /api/ai/furniture-recommendations
```

## Technology Stack

| Layer        | Technology                          |
|-------------|--------------------------------------|
| Frontend    | React 18, TypeScript, Vite, Three.js |
| State       | Zustand                              |
| Routing     | React Router v6                      |
| Styling     | CSS Modules + CSS Variables          |
| Backend     | Node.js, Express, TypeScript         |
| Database    | MongoDB, Mongoose                    |
| Auth        | JWT, bcryptjs                        |
| Uploads     | Multer                               |
| 3D          | Three.js, @react-three/fiber         |

## Future AR/VR Support

- WebXR session manager stub in `frontend/src/three/xr/`
- Device capability detection (Quest, Vision Pro, mobile AR)
- Stereo rendering pipeline hooks in tour renderer
