# 🚀 Quick Start Guide

## Start Both Servers

### Option 1: Use the PowerShell Script (Easiest)
```powershell
.\start-servers.ps1
```

### Option 2: Manual Start

**Terminal 1 - Backend:**
```bash
cd express-backend-project
node server.js
```

You should see:
```
✅ Analysis routes registered:
   POST /api/analyze
🚀 Server is running on port 5001
📍 Health check: http://localhost:5001/
📍 Analyze endpoint: http://localhost:5001/api/analyze
```

**Terminal 2 - Frontend:**
```bash
pnpm run dev
```

You should see:
```
▲ Next.js 16.0.3 (Turbopack)
- Local:         http://localhost:3000
✓ Ready in XXXms
```

## ✅ Verify Everything is Working

1. **Check Backend:** Open http://localhost:5001/ in your browser
   - Should show: `{"message":"AI Stock Vision Backend API","version":"1.0.0","status":"running"}`

2. **Check Frontend:** Open http://localhost:3000 in your browser
   - Should show your app

3. **Test Analysis:**
   - Go to "Upload Chart" in the app
   - Upload an image
   - Click "Analyze Chart"
   - Check backend terminal for logs: `📥 POST /api/analyze`

## 🔧 Troubleshooting

### Port Already in Use
If you get "port already in use" error:
- Backend: Change port in `express-backend-project/server.js` (currently 5001)
- Frontend: Change port in `package.json` or use `pnpm run dev -p 3001`

### Frontend Still Connecting to Port 5000
- Restart the frontend server to pick up the new port configuration
- Check `lib/api-config.ts` - should be `http://localhost:5001`

### Backend Not Receiving Requests
- Check backend terminal for incoming request logs: `📥 POST /api/analyze`
- Verify CORS is enabled (it should be in server.js)
- Check firewall settings

