import express from "express"
import * as analysisController from "../controllers/analysis.controller.js"

const router = express.Router()

// Log route registration
console.log("✅ Analysis routes registered:")
console.log("   POST /api/analyze")

// Analysis endpoints
router.post("/analyze", async (req, res, next) => {
  try {
    console.log("🎯 Route /api/analyze matched, calling controller...")
    await analysisController.analyzeStock(req, res)
  } catch (error) {
    console.error("❌ Error in route handler:", error)
    next(error)
  }
})

// Health check
router.get("/health", (req, res) => res.json({ ok: true }))

// History endpoints
router.get("/history", analysisController.getHistory)
router.post("/history", analysisController.saveHistory)

// Additional endpoints
router.get("/pricing", analysisController.getPricing)
router.get("/contact", analysisController.getContact)

export default router
