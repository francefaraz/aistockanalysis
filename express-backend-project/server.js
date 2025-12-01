import express from "express"
import cors from "cors"
import morgan from "morgan"
import dotenv from "dotenv"
import analysisRoutes from "./routes/analysis.route.js"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5001

// Middleware
app.use(cors())
app.use(express.json({ limit: "50mb" }))
app.use(express.urlencoded({ extended: true, limit: "50mb" }))
app.use(morgan("dev"))

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "AI Stock Vision Backend API",
    version: "1.0.0",
    status: "running",
  })
})

// Log all incoming requests
app.use((req, res, next) => {
  console.log(`📥 ${req.method} ${req.path}`)
  next()
})

// Routes
app.use("/api", analysisRoutes)

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({
    error: "Something went wrong!",
    message: err.message,
  })
})

// 404 handler
app.use((req, res) => {
  console.log(`❌ 404 - Route not found: ${req.method} ${req.path}`)
  res.status(404).json({ 
    error: "Route not found",
    method: req.method,
    path: req.path,
    availableRoutes: ["POST /api/analyze", "GET /api/history", "POST /api/history", "GET /api/pricing", "GET /api/contact"]
  })
})

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`)
  console.log(`📍 Health check: http://localhost:${PORT}/`)
  console.log(`📍 Analyze endpoint: http://localhost:${PORT}/api/analyze`)
})
