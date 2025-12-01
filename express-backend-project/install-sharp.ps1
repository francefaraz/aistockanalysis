# Sharp Installation Script for Windows
# Run this script to properly install sharp with native binaries

Write-Host "🔧 Installing Sharp with native binaries..." -ForegroundColor Cyan

# Try using npm directly (more reliable for sharp)
cd "$PSScriptRoot"

Write-Host "📦 Installing sharp using npm..." -ForegroundColor Yellow
npm install sharp --ignore-scripts=false

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Sharp installed successfully!" -ForegroundColor Green
    Write-Host "🚀 You can now start the server with: node server.js" -ForegroundColor Green
} else {
    Write-Host "⚠️ npm install failed, trying pnpm..." -ForegroundColor Yellow
    
    # Try pnpm with build approval
    Write-Host "📦 Approving build scripts for sharp..." -ForegroundColor Yellow
    pnpm approve-builds sharp tesseract.js
    
    Write-Host "📦 Rebuilding sharp..." -ForegroundColor Yellow
    pnpm rebuild sharp
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Sharp installed successfully!" -ForegroundColor Green
    } else {
        Write-Host "❌ Installation failed. The app will use fallback mode (mock data)." -ForegroundColor Red
        Write-Host "💡 The app will still work, but image processing will use simulated data." -ForegroundColor Yellow
    }
}

