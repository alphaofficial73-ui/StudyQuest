// Theme system v2: ONE dark family, per-profile accent commitment.
// Page never inverts. Accents map to PROFILE (identity), not level (mood).

// Per-profile accent tokens — used for character card frame, glows, CTAs
export const PROFILE_THEMES = {
  'High Performer': {
    icon: 'Trophy',
    accent: 'emerald',
    accentHex:    'oklch(0.72 0.18 152)',
    accentGlow:   'oklch(0.78 0.20 152)',
    accentDeep:   'oklch(0.45 0.16 152)',
    flavor:       'You operate at the top of your class. Stay sharp.',
  },
  'Low Engagement': {
    icon: 'Compass',
    accent: 'coral',
    accentHex:    'oklch(0.72 0.18 25)',
    accentGlow:   'oklch(0.78 0.20 25)',
    accentDeep:   'oklch(0.50 0.18 25)',
    flavor:       'Disengaged for now. Your path is rebuilding momentum.',
  },
  'Struggling but Diligent': {
    icon: 'Books',
    accent: 'violet',
    accentHex:    'oklch(0.68 0.20 290)',
    accentGlow:   'oklch(0.74 0.22 290)',
    accentDeep:   'oklch(0.42 0.18 290)',
    flavor:       'You show up. Now we sharpen the strategy.',
  },
  'Passive Average': {
    icon: 'Scales',
    accent: 'cyan',
    accentHex:    'oklch(0.72 0.15 220)',
    accentGlow:   'oklch(0.78 0.17 220)',
    accentDeep:   'oklch(0.45 0.15 220)',
    flavor:       'Steady, but unchallenged. Time to step up.',
  },
}

// Level tier — affects accent intensity only, not page family
export const LEVEL_TIERS = {
  starter:  { label: 'Initiate',  saturationMod: 0.85, glowIntensity: 0.0,  message: 'Every master begins here.' },
  progress: { label: 'Ascendant', saturationMod: 1.0,  glowIntensity: 0.5,  message: 'Momentum is on your side.' },
  mastery:  { label: 'Sovereign', saturationMod: 1.1,  glowIntensity: 1.0,  message: 'You define the standard now.' },
}

export function getProfileTheme(profile) {
  return PROFILE_THEMES[profile] || PROFILE_THEMES['Passive Average']
}

export function getTier(tier) {
  return LEVEL_TIERS[tier] || LEVEL_TIERS.starter
}

// Resolves to a final theme object the rest of the app consumes
export function resolveTheme(profile, tier) {
  const p = getProfileTheme(profile)
  const t = getTier(tier)
  return {
    profile: p,
    tier: t,
    // Composite tokens consumed by components
    label:       t.label,
    message:     t.message,
    accentHex:   p.accentHex,
    accentGlow:  p.accentGlow,
    accentDeep:  p.accentDeep,
    accentName:  p.accent,
    glowAmount:  t.glowIntensity,
  }
}

// Legacy fallback for places that haven't migrated yet
export const THEMES = {
  starter: resolveTheme('Passive Average', 'starter'),
  progress: resolveTheme('Passive Average', 'progress'),
  mastery: resolveTheme('Passive Average', 'mastery'),
}

export function getThemeByTier(tier) {
  return resolveTheme('Passive Average', tier)
}
