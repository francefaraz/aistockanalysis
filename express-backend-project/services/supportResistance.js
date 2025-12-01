/**
 * Support and Resistance Level Detection Service
 * Identifies key price levels where reversals may occur
 */

export const findLevels = (processedImage) => {
  const supportLevels = findSupportLevels(processedImage)
  const resistanceLevels = findResistanceLevels(processedImage)

  return {
    support: supportLevels,
    resistance: resistanceLevels,
    keyLevels: identifyKeyLevels(supportLevels, resistanceLevels),
  }
}

const findSupportLevels = (processedImage) => {
  // TODO: Identify price levels where stock has bounced up multiple times
  return [
    // { price: 150.25, strength: 85, touches: 3 }
  ]
}

const findResistanceLevels = (processedImage) => {
  // TODO: Identify price levels where stock has been rejected multiple times
  return [
    // { price: 165.50, strength: 80, touches: 2 }
  ]
}

const identifyKeyLevels = (support, resistance) => {
  // Combine and rank most significant levels
  const allLevels = [
    ...support.map((s) => ({ ...s, type: "support" })),
    ...resistance.map((r) => ({ ...r, type: "resistance" })),
  ]

  // Sort by strength
  return allLevels.sort((a, b) => b.strength - a.strength).slice(0, 5)
}

export const calculateLevelStrength = (level, touches, volume) => {
  // Calculate how strong a support/resistance level is
  let strength = touches * 20 // Base strength from number of touches

  // Adjust for volume at level
  if (volume > 1000000) strength += 20

  return Math.min(strength, 100)
}
