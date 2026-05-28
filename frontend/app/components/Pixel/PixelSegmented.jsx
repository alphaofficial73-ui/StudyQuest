'use client'

/**
 * PixelSegmented — chunky segmented control (like RPG difficulty selector).
 */
export default function PixelSegmented({
  value,
  onChange,
  options,        // [{ value, label, tone? }]
  label,
  ariaLabel,
}) {
  return (
    <div>
      {label && (
        <p className="font-title text-[10px] uppercase text-ink-800 tracking-wider mb-1.5">{label}</p>
      )}
      <div
        role="radiogroup"
        aria-label={ariaLabel || label}
        className="flex border-[3px] border-ink-900 shadow-pixel-sm"
      >
        {options.map((opt, i) => {
          const isActive = value === opt.value
          const isLast = i === options.length - 1
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={isActive}
              onClick={() => onChange?.(opt.value)}
              className={`
                flex-1 px-2 py-2 font-title text-[9px] uppercase tracking-wider
                transition-colors duration-100
                ${isActive
                  ? 'bg-ink-900 text-parchment-50'
                  : 'bg-parchment-100 text-ink-700 hover:bg-parchment-200'
                }
                ${!isLast ? 'border-r-[3px] border-ink-900' : ''}
              `}
            >
              {opt.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
