// In-memory history storage (simulating JSON file)
// In production, this would read/write to history.json or a database

let historyData: any[] = []

export async function getHistory() {
  // Simulate file read delay
  await new Promise((resolve) => setTimeout(resolve, 100))
  return historyData
}

export async function saveHistory(entry: any) {
  // Simulate file write delay
  await new Promise((resolve) => setTimeout(resolve, 100))
  historyData.unshift(entry) // Add to beginning

  // Keep only last 50 entries
  if (historyData.length > 50) {
    historyData = historyData.slice(0, 50)
  }
}

export async function clearHistory() {
  historyData = []
}
