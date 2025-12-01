# AI Stock Vision Backend

Express.js backend API for AI-powered stock chart analysis.

## Features

- Stock chart image analysis
- Candlestick pattern detection
- Trend analysis
- Support/Resistance level identification
- Trading decision recommendations

## Installation

\`\`\`bash
npm install
\`\`\`

## Configuration

Copy `.env.example` to `.env` and configure your environment variables:

\`\`\`bash
cp .env.example .env
\`\`\`

## Running the Server

Development mode (with auto-reload):
\`\`\`bash
npm run dev
\`\`\`

Production mode:
\`\`\`bash
npm start
\`\`\`

The server will start on `http://localhost:3000`

## API Endpoints

### POST /api/analyze
Analyze a stock chart image and get trading recommendations.

**Request Body:**
\`\`\`json
{
  "image": "base64_encoded_image_data",
  "ticker": "AAPL",
  "timeframe": "1D"
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "analysis": {
    "ticker": "AAPL",
    "timeframe": "1D",
    "patterns": [],
    "trends": {},
    "levels": {},
    "decision": {}
  },
  "timestamp": "2025-01-01T00:00:00.000Z"
}
\`\`\`

### GET /api/history
Get analysis history.

### POST /api/history
Save analysis to history.

### GET /api/pricing
Get pricing plans.

### GET /api/contact
Get contact information.

## Project Structure

\`\`\`
├── server.js                          # Main application entry
├── routes/
│   └── analysis.route.js             # API route definitions
├── controllers/
│   └── analysis.controller.js        # Request handlers
├── services/
│   ├── imageProcessor.js             # Image processing logic
│   ├── candlePattern.js              # Pattern detection
│   ├── trendDetector.js              # Trend analysis
│   ├── supportResistance.js          # S/R level detection
│   └── decisionEngine.js             # Trading decision logic
└── package.json
\`\`\`

## Next Steps

1. Implement actual image processing logic
2. Add database integration for history
3. Implement ML models for pattern detection
4. Add authentication and rate limiting
5. Set up proper error logging
6. Add unit and integration tests

## License

ISC
