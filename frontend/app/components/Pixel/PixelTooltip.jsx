'use client'

import { useState } from 'react'

/**
 * PixelTooltip — RPG-style hover tooltip (parchment scroll feel).
 */
export default function PixelTooltip({ content, children, position = 'top' }) {
  const [open, setOpen] = useState(false)

  const positions = {
    top:    'bottom-full mb-2 left-1/2 -translate-x-1/2',
    bottom: 'top-full mt-2 left-1/2 -translate-x-1/2',
    left:   'right-full mr-2 top-1/2 -translate-y-1/2',
    right:  'left-full ml-2 top-1/2 -translate-y-1/2',
  }

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      {open && (
        <span
          role="tooltip"
          className={`
            absolute ${positions[position]} z-30
            bg-ink-900 text-parchment-50 px-2 py-1
            text-[10px] font-pixel whitespace-nowrap
            border-2 border-ink-700 shadow-pixel-sm
            pointer-events-none
          `}
        >
          {content}
        </span>
      )}
    </span>
  )
}
