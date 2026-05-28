// Level & XP progression system
// Level 1-5 untuk MVP

export const LEVEL_THRESHOLDS = [
  { level: 1, xpMin: 0,   xpMax: 100,  label: 'Beginner',   tier: 'starter' },
  { level: 2, xpMin: 100, xpMax: 250,  label: 'Apprentice', tier: 'starter' },
  { level: 3, xpMin: 250, xpMax: 450,  label: 'Adept',      tier: 'progress' },
  { level: 4, xpMin: 450, xpMax: 700,  label: 'Expert',     tier: 'progress' },
  { level: 5, xpMin: 700, xpMax: 1000, label: 'Master',     tier: 'mastery' },
]

export const MAX_LEVEL = 5

export function getLevelFromXP(totalXP) {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (totalXP >= LEVEL_THRESHOLDS[i].xpMin) {
      return LEVEL_THRESHOLDS[i].level
    }
  }
  return 1
}

export function getLevelInfo(level) {
  return LEVEL_THRESHOLDS.find(l => l.level === level) || LEVEL_THRESHOLDS[0]
}

export function getProgressInLevel(totalXP) {
  const level = getLevelFromXP(totalXP)
  const info = getLevelInfo(level)
  const xpInLevel = totalXP - info.xpMin
  const xpNeeded = info.xpMax - info.xpMin
  const percent = Math.min(100, Math.round((xpInLevel / xpNeeded) * 100))

  return {
    level,
    label: info.label,
    tier: info.tier,
    xpInLevel,
    xpNeeded,
    xpToNextLevel: Math.max(0, info.xpMax - totalXP),
    percent,
    isMaxLevel: level === MAX_LEVEL,
  }
}

export function calculateInitialXP(topsisScore) {
  // Map TOPSIS (0-1) → initial XP for a fresh character
  // Higher TOPSIS → better starting profile → higher level
  if (topsisScore >= 0.85) return 700  // Level 5
  if (topsisScore >= 0.70) return 450  // Level 4
  if (topsisScore >= 0.55) return 250  // Level 3
  if (topsisScore >= 0.40) return 100  // Level 2
  return 0                              // Level 1
}

export function didLevelUp(oldXP, newXP) {
  return getLevelFromXP(newXP) > getLevelFromXP(oldXP)
}
