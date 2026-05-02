# Premium Dating + Chat + Calls Platform

## Stack
- Frontend: React + Vite (glassmorphism SaaS UI with dark/light mode)
- Backend: Node.js + Express + MongoDB
- Realtime: Socket.io + WebRTC signaling
- Payments: Cashfree PG

## Features
- Auth (email/phone login scaffold + JWT)
- Profiles, discover, likes, mutual matches
- Realtime chat + typing events + seen-ready data model
- Voice/video call lifecycle APIs + WebRTC signaling events
- Wallet, recharge, premium monthly/yearly plans
- Free vs Premium access controls (5 chats/day for free users)

## Installation
### 1) Clone and install
```bash
git clone <repo-url>
cd Ramveer12
cd backend && npm install
cd ../frontend && npm install
```

### 2) Environment setup
Create `backend/.env` from `.env.example`:
```bash
cp backend/.env.example backend/.env
```
Fill:
- `MONGO_URI`
- `JWT_SECRET`
- `CASHFREE_APP_ID`
- `CASHFREE_SECRET_KEY`
- `CASHFREE_ENV` (`sandbox` or `production`)

### 3) Database setup
- Start MongoDB locally or use Atlas.
- Put connection string in `MONGO_URI`.

### 4) Run locally
```bash
cd backend && npm run dev
cd frontend && npm run dev
```
Backend: `http://localhost:5000`
Frontend: `http://localhost:5173`

## Cashfree flow
1. Client calls `POST /api/create-order`
2. Backend creates Cashfree order and returns checkout payload
3. Client opens Cashfree checkout
4. Client calls `POST /api/verify-payment`
5. Backend verifies status and updates wallet/premium

## Main API endpoints
- `POST /api/register`
- `POST /api/login`
- `GET /api/profile`
- `POST /api/send-message`
- `POST /api/start-call`
- `POST /api/end-call`
- `POST /api/recharge-wallet`
- `POST /api/create-order`
- `POST /api/verify-payment`
- `GET /api/wallet`
- `GET /api/user-plan`

## Deployment (production)
1. Backend on Render/Railway/EC2 with env vars.
2. MongoDB Atlas for managed database.
3. Frontend on Vercel/Netlify with API base URL env.
4. Use HTTPS + secure CORS origins.
5. Set `CASHFREE_ENV=production` and production keys.
6. Add reverse proxy/websocket support for Socket.io.

