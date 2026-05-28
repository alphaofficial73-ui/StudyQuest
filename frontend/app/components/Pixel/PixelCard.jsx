'use client'

/**
 * PixelCard — chunky RPG-style frame.
 * Solid background, 2-3px dark border, hard offset shadow.
 */
export default function PixelCard({
  children,
  className = '',
  tone = 'parchment',  // parchment | sky | leaf | rose | gold | violet | coral
  size = 'md',         // sm | md | lg
  as: As = 'div',
  ...props
}) {
  const tones = {
    parchment: 'bg-parchment-50 border-ink-700',
    sky:       'bg-sky-light border-ink-700',
    leaf:      'bg-leaf-light border-ink-700',
    rose:      'bg-rose-light border-ink-700',
    gold:      'bg-gold-light border-ink-700',
    violet:    'bg-violet-light border-ink-700',
    coral:     'bg-coral-light border-ink-700',
    dark:      'bg-ink-900 border-ink-900',
  }
  const sizes = {
    sm: 'p-3 border-2 shadow-pixel-sm',
    md: 'p-4 border-[3px] shadow-pixel',
    lg: 'p-5 border-4 shadow-pixel-lg',
  }
  return (
    <As className={`${tones[tone]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </As>
  )
}
