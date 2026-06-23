# Real Estate Virtual Tour & Virtual Staging Platform

A full-stack TypeScript platform for immersive property exploration featuring 360° virtual tours, drag-and-drop virtual staging, construction timeline visualization, AI chatbot, and furniture recommendations.

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React 18, TypeScript, Vite, Three.js, Zustand, React Router |
| Backend | Node.js, Express, TypeScript, MongoDB, Mongoose |
| Auth | JWT, bcryptjs |
| 3D | Three.js, @react-three/fiber, @react-three/drei |

## Features

- **Property Listings** — Search, filter, and browse with responsive cards
- **Property Details** — Image gallery, amenities, inquiry & booking forms
- **360° Virtual Tours** — Room-to-room navigation, orbit & first-person modes, zoom/pan
- **Virtual Staging** — Drag-and-drop furniture, color/finish customization, AI recommendations
- **Construction Timeline** — Phase slider with planned vs completed comparison
- **AI Chatbot** — Context-aware property inquiry assistant
- **Favorites/Wishlist** — Save and manage preferred properties
- **Admin Dashboard** — CRUD properties, image/3D model uploads
- **Role-Based Access** — Admin and User roles with JWT auth
- **AR/VR Ready** — WebXR detection stub for future headset support

## Project Structure

```
VR/
├── backend/          # Express API server
├── frontend/         # React SPA
├── docs/             # API & database documentation
├── ARCHITECTURE.md   # System architecture overview
└── README.md
```

## Prerequisites

- **Node.js** 18+ 
- **MongoDB** 6+ (local or Atlas)
- **npm** 9+

## Setup Instructions

### 1. Clone and install dependencies

```bash
cd VR
npm run install:all
```

### 2. Configure environment

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/real-estate-vr
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

### 3. Start MongoDB

Ensure MongoDB is running locally, or update `MONGODB_URI` to your Atlas connection string.

### 4. Seed sample data

```bash
npm run seed
```

This creates:
- **Admin**: `admin@realestatevr.com` / `admin123`
- **User**: `user@example.com` / `user123`
- 6 sample properties with virtual tour rooms

### 5. Run development servers

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- Health check: http://localhost:5000/api/health

## Demo Accounts

| Role  | Email                    | Password  |
|-------|--------------------------|-----------|
| Admin | admin@realestatevr.com   | admin123  |
| User  | user@example.com         | user123   |

## API Documentation

See [docs/API.md](docs/API.md) for full REST API reference.

## Database Schema

See [docs/DATABASE.md](docs/DATABASE.md) for MongoDB collection schemas.

## Architecture

See [ARCHITECTURE.md](ARCHITECTURE.md) for system design, data flow, and module breakdown.

## Production Build

```bash
npm run build
cd backend && npm start
cd frontend && npm run preview
```

## License

MIT
