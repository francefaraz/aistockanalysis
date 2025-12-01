# Setup Guide - Connecting Frontend to Backend

## Overview
The frontend (Next.js) is now connected to the Express backend. All API calls from the frontend are proxied through Next.js API routes to the Express backend.

## Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd express-backend-project
   ```

2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```

3. Create a `.env` file (optional):
   ```env
   PORT=5000
   ```

4. Start the backend server:
   ```bash
   npm run dev
   # or
   npm start
   ```

   The backend will run on `http://localhost:5000`

## Frontend Setup

1. Navigate to the root directory (where `package.json` is located)

2. Install dependencies (if not already installed):
   ```bash
   npm install
   # or
   pnpm install
   ```

3. Create a `.env.local` file (optional, defaults to `http://localhost:5000`):
   ```env
   NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
   ```

4. Start the frontend development server:
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

   The frontend will run on `http://localhost:3000`

## How It Works

1. **Frontend Components** → Call Next.js API routes (`/api/analyze`, `/api/history`, etc.)
2. **Next.js API Routes** → Proxy requests to Express backend (`http://localhost:5000/api/*`)
3. **Express Backend** → Processes requests and returns responses
4. **Next.js API Routes** → Transform responses to match frontend expectations
5. **Frontend Components** → Receive and display data

## API Endpoints

### Backend (Express)
- `POST /api/analyze` - Analyze stock chart image
- `GET /api/history` - Get analysis history
- `POST /api/history` - Save analysis to history
- `GET /api/pricing` - Get pricing plans
- `GET /api/contact` - Get contact information

### Frontend (Next.js API Routes)
- `POST /api/analyze` - Proxies to backend `/api/analyze`
- `GET /api/history` - Proxies to backend `/api/history`
- `POST /api/history` - Proxies to backend `/api/history`
- `GET /api/pricing` - Proxies to backend `/api/pricing`
- `GET /api/contact` - Proxies to backend `/api/contact`

## Troubleshooting

### Backend not responding
- Make sure the Express backend is running on port 5000
- Check that CORS is enabled (it should be by default)
- Verify the backend URL in `.env.local` matches your backend server

### CORS errors
- The backend already has CORS enabled with `app.use(cors())`
- If you need to restrict origins, update `server.js` in the backend

### Connection refused
- Ensure both servers are running
- Check that the ports (3000 for frontend, 5000 for backend) are not in use
- Verify the `NEXT_PUBLIC_BACKEND_URL` environment variable

