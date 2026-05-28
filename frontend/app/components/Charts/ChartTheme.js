// Shared chart visual tokens
export const CHART_COLORS = {
  // Profile colors
  highPerformer:  'oklch(0.72 0.18 152)',
  lowEngagement:  'oklch(0.72 0.18 25)',
  strugglingDiligent: 'oklch(0.68 0.20 290)',
  passiveAverage: 'oklch(0.72 0.15 220)',

  // Category colors (Decision Tree)
  rendah: 'oklch(0.72 0.18 25)',   // coral - red zone
  sedang: 'oklch(0.78 0.15 75)',   // amber/gold
  tinggi: 'oklch(0.72 0.18 152)',  // emerald - green zone

  // Type indicators
  benefit: 'oklch(0.72 0.18 152)',
  cost:    'oklch(0.72 0.18 25)',

  // Neutrals (light parchment theme)
  grid:  'oklch(0.78 0.055 70)',
  text:  'oklch(0.25 0.030 60)',
  label: 'oklch(0.45 0.030 60)',

  // Accent palette for generic series
  series: [
    'oklch(0.72 0.15 220)',  // cyan
    'oklch(0.72 0.18 152)',  // emerald
    'oklch(0.78 0.15 75)',   // amber
    'oklch(0.68 0.20 290)',  // violet
    'oklch(0.72 0.18 25)',   // coral
    'oklch(0.76 0.14 180)',  // teal
  ],
}

export const PROFILE_COLOR_MAP = {
  'High Performer':           CHART_COLORS.highPerformer,
  'Low Engagement':           CHART_COLORS.lowEngagement,
  'Struggling but Diligent':  CHART_COLORS.strugglingDiligent,
  'Passive Average':          CHART_COLORS.passiveAverage,
}

export const CATEGORY_COLOR_MAP = {
  'Rendah': CHART_COLORS.rendah,
  'Sedang': CHART_COLORS.sedang,
  'Tinggi': CHART_COLORS.tinggi,
}

export const CHART_AXIS_STYLE = {
  stroke: CHART_COLORS.label,
  fontSize: 11,
  fontFamily: 'var(--font-geist-mono, monospace)',
}

export const CHART_TOOLTIP_STYLE = {
  backgroundColor: 'oklch(0.18 0.025 60)',
  border: '2px solid oklch(0.18 0.025 60)',
  borderRadius: 0,
  fontFamily: 'var(--font-pixelify), sans-serif',
  fontSize: '13px',
  color: 'oklch(0.97 0.025 80)',
  padding: '6px 10px',
  boxShadow: '3px 3px 0 0 oklch(0.18 0.025 60)',
}
