'use client'

/**
 * PixelXPBar — chunky RPG progress bar with segmented tick marks.
 */
export default function PixelXPBar({
  value = 0,         // 0-100 percent
  label,
  showLabel = true,
  tone = 'gold',     // gold | sky | leaf | rose | violet
  segments = 0,      // 0 = smooth, >0 = segmented
  className = '',
  current,           // optional explicit numerator
  target,            // optional explicit denominator
}) {
  const tones = {
    gold:   { fill: 'oklch(0.82 0.18 85)',  shine: 'oklch(0.94 0.12 85)' },
    sky:    { fill: 'oklch(0.72 0.18 230)', shine: 'oklch(0.88 0.12 230)' },
    leaf:   { fill: 'oklch(0.70 0.18 145)', shine: 'oklch(0.88 0.12 145)' },
    rose:   { fill: 'oklch(0.68 0.20 25)',  shine: 'oklch(0.90 0.10 25)' },
    violet: { fill: 'oklch(0.68 0.20 295)', shine: 'oklch(0.90 0.10 295)' },
  }
  const colors = tones[tone]
  const pct = Math.max(0, Math.min(100, value))

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex items-baseline justify-between mb-1">
          {label && <span className="font-title text-[9px] uppercase text-ink-700">{label}</span>}
          {(current !== undefined && target !== undefined) && (
            <span className="font-mono text-base tabular-nums text-ink-800 leading-none">
              {current}<span className="text-ink-500">/{target}</span>
            </span>
          )}
        </div>
      )}
      {/* Bar frame: chunky pixel border */}
      <div className="relative h-5 bg-parchment-200 border-[3px] border-ink-900 shadow-pixel-sm overflow-hidden">
        {/* Fill */}
        <div
          className="h-full transition-all duration-500 ease-out relative"
          style={{ width: `${pct}%`, background: colors.fill }}
        >
          {/* Top pixel shine line */}
          <div
            className="absolute top-0 left-0 right-0 h-1"
            style={{ background: colors.shine }}
          />
        </div>
        {/* Segment ticks */}
        {segments > 0 && pct > 0 &&
          Array.from({ length: segments - 1 }).map((_, i) => (
            <div
              key={i}
              className="absolute top-0 bottom-0 w-px bg-ink-900/30"
              style={{ left: `${((i + 1) / segments) * 100}%` }}
            />
          ))
        }
      </div>
    </div>
  )
}
