'use client'

/**
 * PixelButton — chunky 8-bit RPG button.
 * Hard offset shadow + click moves the button into the shadow (Emil's tactile pattern).
 */
export default function PixelButton({
  children,
  variant = 'primary',  // primary | secondary | ghost | danger
  size = 'md',          // sm | md | lg
  disabled = false,
  loading = false,
  fullWidth = false,
  type = 'button',
  className = '',
  ...props
}) {
  const variants = {
    primary:   'bg-sky text-ink-900 hover:bg-sky-deep hover:text-parchment-50 border-ink-900',
    secondary: 'bg-parchment-200 text-ink-900 hover:bg-parchment-300 border-ink-900',
    success:   'bg-leaf text-ink-900 hover:bg-leaf-deep hover:text-parchment-50 border-ink-900',
    gold:      'bg-gold text-ink-900 hover:bg-gold-deep hover:text-parchment-50 border-ink-900',
    danger:    'bg-rose text-ink-900 hover:bg-rose-deep hover:text-parchment-50 border-ink-900',
    ghost:     'bg-transparent text-ink-700 hover:bg-parchment-200 border-ink-700',
  }
  const sizes = {
    sm: 'px-3 py-1.5 text-[10px] border-2 shadow-pixel-sm',
    md: 'px-5 py-2.5 text-xs border-[3px] shadow-pixel',
    lg: 'px-7 py-3.5 text-sm border-[3px] shadow-pixel',
  }
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`
        pixel-press
        font-title font-normal uppercase tracking-wider
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0
        ${className}
      `}
      {...props}
    >
      {loading ? '...' : children}
    </button>
  )
}
