'use client'

/**
 * PixelBadge — small label chip for stats, status, counts.
 */
export default function PixelBadge({
  children,
  tone = 'parchment',
  icon,
  size = 'md',
  className = '',
}) {
  const tones = {
    parchment: 'bg-parchment-100 text-ink-800 border-ink-700',
    sky:       'bg-sky-light text-ink-900 border-ink-900',
    leaf:      'bg-leaf-light text-ink-900 border-ink-900',
    gold:      'bg-gold-light text-ink-900 border-ink-900',
    rose:      'bg-rose-light text-ink-900 border-ink-900',
    violet:    'bg-violet-light text-ink-900 border-ink-900',
    coral:     'bg-coral-light text-ink-900 border-ink-900',
    dark:      'bg-ink-900 text-parchment-100 border-ink-900',
  }
  const sizes = {
    sm: 'text-[9px] px-1.5 py-0.5 border-2 gap-1',
    md: 'text-[10px] px-2 py-1 border-2 gap-1.5',
    lg: 'text-xs px-2.5 py-1 border-[3px] gap-1.5',
  }
  return (
    <span className={`inline-flex items-center font-title uppercase tracking-wider ${tones[tone]} ${sizes[size]} ${className}`}>
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </span>
  )
}
