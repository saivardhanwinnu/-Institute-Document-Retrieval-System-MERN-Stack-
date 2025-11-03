# Institute Document Retrieval System (MERN)

Secure document management with role-based access (admin/student), JWT auth, REST APIs, and real-time updates.

## Prerequisites
- Node.js 18+
- MongoDB running locally or a URI

## Setup

### Backend
1. Open `backend/` and install deps: `npm install`
2. Create `.env` in `backend/` using the variables shown in `backend/README.md`
3. Seed an admin: `npm run seed:admin`
4. Start server: `npm run dev`

### Frontend
1. Open `client/` and install deps: `npm install`
2. Create `client/.env` (optional):
   - `VITE_API_BASE=http://localhost:4000/api`
3. Start dev server: `npm run dev`

## Default Admin
- Email: `admin@example.com`
- Password: `admin123`

## Features
- JWT authentication and role-based authorization
- Upload/download documents (admin upload; students view permitted docs)
- Real-time UI refresh on document changes via Socket.io


