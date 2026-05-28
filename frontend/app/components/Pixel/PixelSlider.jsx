'use client'

/**
 * PixelSlider — chunky range slider styled for RPG forms.
 * Uses native <input type="range"> for full a11y + keyboard support (Vercel guideline).
 */
export default function PixelSlider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  unit = '',
  marks,
  tone = 'sky',
  ariaLabel,
}) {
  const tones = {
    sky:    'oklch(0.72 0.18 230)',
    leaf:   'oklch(0.70 0.18 145)',
    rose:   'oklch(0.68 0.20 25)',
    gold:   'oklch(0.82 0.18 85)',
    violet: 'oklch(0.68 0.20 295)',
  }
  const pct = ((value - min) / (max - min)) * 100

  return (
    <div>
      {label && (
        <div className="flex items-baseline justify-between mb-1.5">
          <label className="font-title text-[10px] uppercase text-ink-800 tracking-wider">{label}</label>
          <span className="font-mono text-lg tabular-nums text-ink-900 leading-none">
            {value}<span className="text-ink-500 text-xs ml-1">{unit}</span>
          </span>
        </div>
      )}
      <div className="relative h-6 flex items-center">
        {/* Track */}
        <div className="absolute inset-x-0 h-3 bg-parchment-200 border-2 border-ink-900 shadow-pixel-sm" />
        {/* Fill */}
        <div
          className="absolute left-0 h-3 border-y-2 border-l-2 border-ink-900"
          style={{ width: `${pct}%`, background: tones[tone] }}
        />
        {/* Native input on top for interaction */}
        <input
          type="range"
          value={value}
          onChange={(e) => onChange?.(Number(e.target.value))}
          min={min}
          max={max}
          step={step}
          aria-label={ariaLabel || label}
          className="absolute inset-0 w-full opacity-0 cursor-pointer"
        />
        {/* Thumb (visual only) */}
        <div
          className="absolute w-4 h-6 bg-ink-900 border-2 border-ink-900 pointer-events-none"
          style={{
            left: `calc(${pct}% - 8px)`,
            background: tones[tone],
            boxShadow: '2px 2px 0 0 oklch(0.18 0.025 60)',
          }}
        >
          <div className="absolute top-0.5 left-0.5 right-0.5 h-1 bg-parchment-50 opacity-40" />
        </div>
      </div>
      {marks && (
        <div className="flex justify-between mt-1 font-mono text-[10px] text-ink-500">
          {marks.map((m, i) => <span key={i}>{m}</span>)}
        </div>
      )}
    </div>
  )
}
