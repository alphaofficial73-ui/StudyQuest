'use client'

/**
 * PixelToggle — chunky on/off switch styled for RPG.
 */
export default function PixelToggle({
  checked,
  onChange,
  label,
  description,
  tone = 'leaf',
  ariaLabel,
}) {
  const tones = {
    leaf: 'bg-leaf',
    sky:  'bg-sky',
    gold: 'bg-gold',
  }

  return (
    <label className="flex items-start gap-3 cursor-pointer group">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={ariaLabel || label}
        onClick={() => onChange?.(!checked)}
        className={`
          relative flex-shrink-0 w-14 h-7 mt-0.5 border-[3px] border-ink-900 shadow-pixel-sm
          ${checked ? tones[tone] : 'bg-parchment-200'}
          transition-colors duration-100
        `}
      >
        <span
          className={`
            absolute top-0 left-0 w-6 h-full bg-ink-900 border-r-[3px] border-ink-900
            transition-transform duration-100 ${checked ? 'translate-x-6' : 'translate-x-0'}
          `}
        >
          <span className="absolute top-1 left-1 right-1 h-0.5 bg-parchment-50 opacity-40" />
        </span>
      </button>
      <div className="flex-1 min-w-0">
        <p className="font-title text-[10px] uppercase text-ink-900 leading-tight">{label}</p>
        {description && (
          <p className="text-xs text-ink-600 mt-1 leading-snug">{description}</p>
        )}
      </div>
    </label>
  )
}
