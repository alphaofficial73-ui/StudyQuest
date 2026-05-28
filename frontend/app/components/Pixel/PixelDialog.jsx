'use client'

import { useEffect } from 'react'

/**
 * PixelDialog — modal styled like an RPG dialog/quest popup.
 */
export default function PixelDialog({ open, onClose, title, children, size = 'md' }) {
  // Lock body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
      return () => { document.body.style.overflow = '' }
    }
  }, [open])

  // Esc to close (Vercel a11y)
  useEffect(() => {
    if (!open) return
    function onKey(e) {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const sizes = {
    sm: 'max-w-sm',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-900/60"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`
          relative w-full ${sizes[size]} bg-parchment-50
          border-[3px] border-ink-900 shadow-pixel-lg
          animate-pixel-bounce-in
          max-h-[90vh] overflow-y-auto
        `}
      >
        {/* Title bar */}
        {title && (
          <div className="bg-ink-900 text-parchment-50 px-4 py-2 flex items-center justify-between">
            <h2 className="font-title text-xs uppercase tracking-wider">{title}</h2>
            <button
              onClick={onClose}
              aria-label="Close dialog"
              className="font-title text-xs px-2 py-0.5 hover:bg-rose-deep"
            >
              ✕
            </button>
          </div>
        )}
        <div className="p-5">{children}</div>
      </div>
    </div>
  )
}
