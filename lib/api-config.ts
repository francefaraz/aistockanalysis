// API Configuration
// Centralized configuration for backend API endpoints

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5001"

export const API_ENDPOINTS = {
  analyze: `${BACKEND_URL}/api/analyze`,
  history: `${BACKEND_URL}/api/history`,
  pricing: `${BACKEND_URL}/api/pricing`,
  contact: `${BACKEND_URL}/api/contact`,
} as const

export default API_ENDPOINTS

