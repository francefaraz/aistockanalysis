# Start Both Servers Script
# Run this script to start both frontend and backend

Write-Host "🚀 Starting AI Stock Vision Servers..." -ForegroundColor Cyan

# Start Backend
Write-Host "`n📦 Starting Backend Server (Port 5001)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'express-backend-project'; node server.js" -WindowStyle Normal

# Wait a bit for backend to start
Start-Sleep -Seconds 3

# Start Frontend
Write-Host "`n🌐 Starting Frontend Server (Port 3000)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; pnpm run dev" -WindowStyle Normal

Write-Host "`n✅ Both servers are starting!" -ForegroundColor Green
Write-Host "`n📍 Backend: http://localhost:5001" -ForegroundColor Cyan
Write-Host "📍 Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host "`n⚠️  Note: Make sure to restart the frontend if it was already running to pick up the new port (5001)" -ForegroundColor Yellow

