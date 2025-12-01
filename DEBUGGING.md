# Debugging Guide - Analyze Chart Feature

## Common Issues and Solutions

### 1. Backend Not Running
**Symptoms:**
- Error: "Backend server is not available"
- Status 503 in browser console

**Solution:**
```bash
cd express-backend-project
npm run dev
```
Make sure you see: `Server is running on port 5000`

### 2. CORS Errors
**Symptoms:**
- CORS error in browser console
- Network request blocked

**Solution:**
- Check that `cors()` middleware is enabled in `server.js` (it should be)
- Verify backend is running on port 5000

### 3. Connection Refused
**Symptoms:**
- "ECONNREFUSED" error
- Cannot connect to backend

**Solution:**
1. Check if backend is running: `curl http://localhost:5000`
2. Verify port 5000 is not in use by another application
3. Check firewall settings

### 4. Invalid Response Format
**Symptoms:**
- "Received incomplete analysis data" error
- Missing fields in response

**Solution:**
- Check backend console logs for errors
- Verify all required fields are returned: `trend`, `pattern`, `signal`, `confidence`

## Debugging Steps

### Step 1: Check Backend Logs
When you upload an image, you should see in the backend console:
```
📊 Analysis request received
🖼️ Processing image...
✅ Image processed: { processed: true }
🔍 Detecting patterns...
📈 Patterns detected: 0
📊 Analyzing trends...
✅ Trends analyzed: { overall: { direction: 'neutral', confidence: 50 } }
🎯 Finding support/resistance...
✅ Levels found: { support: 0, resistance: 0 }
🤖 Generating decision...
✅ Decision generated: { action: 'HOLD', confidence: 50 }
✅ Analysis complete, sending response
```

### Step 2: Check Frontend API Logs
In the browser console, you should see:
```
🚀 Starting analysis...
📡 Response status: 200
✅ Analysis complete: { trend: 'Neutral', pattern: 'No Pattern Detected', ... }
✅ Result prepared: { ... }
```

### Step 3: Test Backend Directly
Test the backend API directly:
```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"image":"data:image/png;base64,iVBORw0KGgoAAAANS..."}'
```

### Step 4: Check Network Tab
1. Open browser DevTools (F12)
2. Go to Network tab
3. Upload an image
4. Look for `/api/analyze` request
5. Check:
   - Request payload (should have `image` field)
   - Response status (should be 200)
   - Response body (should have all required fields)

## Expected Response Format

The backend should return:
```json
{
  "success": true,
  "trend": "Neutral",
  "pattern": "No Pattern Detected",
  "supportResistance": "No key levels detected",
  "signal": "WAIT",
  "suggestedTimeframe": "1D",
  "confidence": 50,
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

The frontend API route transforms this to:
```json
{
  "trend": "Neutral",
  "pattern": "No Pattern Detected",
  "supportResistance": "No key levels detected",
  "signal": "WAIT",
  "suggestedTimeframe": "1D",
  "confidence": 50
}
```

## Quick Test

1. **Start Backend:**
   ```bash
   cd express-backend-project
   npm run dev
   ```

2. **Start Frontend:**
   ```bash
   npm run dev
   ```

3. **Test in Browser:**
   - Open http://localhost:3000
   - Go to Upload Chart
   - Select an image
   - Click "Analyze Chart"
   - Check browser console and backend console for logs

## Still Not Working?

1. Check both console logs (browser + backend)
2. Verify environment variable: `NEXT_PUBLIC_BACKEND_URL=http://localhost:5000`
3. Try accessing backend directly: http://localhost:5000
4. Check if ports are correct (3000 for frontend, 5000 for backend)

