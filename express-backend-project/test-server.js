// Quick test script to verify server is working
import fetch from "node-fetch"

const testBackend = async () => {
  try {
    console.log("🧪 Testing backend server...")
    
    // Test health endpoint
    const healthResponse = await fetch("http://localhost:5001/api/health")
    const healthData = await healthResponse.json()
    console.log("✅ Health check:", healthData)
    
    // Test analyze endpoint with minimal data
    const testImage = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
    
    const analyzeResponse = await fetch("http://localhost:5001/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image: testImage })
    })
    
    const analyzeData = await analyzeResponse.json()
    console.log("✅ Analyze endpoint response:", {
      success: analyzeData.success,
      trend: analyzeData.trend,
      pattern: analyzeData.pattern,
      signal: analyzeData.signal,
      confidence: analyzeData.confidence
    })
    
    console.log("\n✅ Backend is working!")
  } catch (error) {
    console.error("❌ Test failed:", error.message)
  }
}

testBackend()

