'use client'

/**
 * PixelHeart — Zelda/Stardew-style hearts.
 * Uses inline SVG for crisp scaling.
 */
const HEART_PATH = "M9 2H7v2H5v2H3v2H1v6h2v2h2v2h2v2h2v2h2v-2h2v-2h2v-2h2v-2h2V8h-2V6h-2V4h-2V2h-2v2H9V2z"

export default function PixelHeart({
  filled = 'full',  // full | half | empty
  size = 24,
  className = '',
}) {
  if (filled === 'empty') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={`pixel-art ${className}`}>
        <path d={HEART_PATH} fill="oklch(0.85 0.015 60)" stroke="oklch(0.35 0.035 60)" strokeWidth="0.5" />
      </svg>
    )
  }

  if (filled === 'half') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={`pixel-art ${className}`}>
        <defs>
          <clipPath id="heart-half-clip">
            <rect x="0" y="0" width="12" height="24" />
          </clipPath>
        </defs>
        <path d={HEART_PATH} fill="oklch(0.85 0.015 60)" stroke="oklch(0.35 0.035 60)" strokeWidth="0.5" />
        <path d={HEART_PATH} fill="oklch(0.68 0.20 25)" clipPath="url(#heart-half-clip)" />
      </svg>
    )
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={`pixel-art ${className}`}>
      <path d={HEART_PATH} fill="oklch(0.68 0.20 25)" />
      {/* Pixel highlight */}
      <rect x="6" y="6" width="2" height="2" fill="oklch(0.92 0.12 25)" opacity="0.7" />
    </svg>
  )
}

/**
 * HeartRow — display N hearts based on a 0-1 score.
 * Maps score → discrete hearts (full/half/empty).
 */
export function HeartRow({ score = 0, max = 5, size = 24, className = '' }) {
  const totalHalves = Math.round(score * max * 2)  // 0 to max*2 halves

  return (
    <div className={`flex items-center gap-0.5 ${className}`}>
      {Array.from({ length: max }).map((_, i) => {
        const heartHalves = Math.max(0, Math.min(2, totalHalves - i * 2))
        const state = heartHalves === 2 ? 'full' : heartHalves === 1 ? 'half' : 'empty'
        return <PixelHeart key={i} filled={state} size={size} />
      })}
    </div>
  )
}
