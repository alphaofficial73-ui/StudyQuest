'use client'

/**
 * CharacterSprite — CSS-rendered pixel character avatar per profile.
 * Each profile has a different palette and accessory.
 * Uses a 16x16 pixel grid via inline SVG for crisp rendering.
 */

// 16x16 pixel sprites encoded as 2D arrays.
// 0 = transparent, 1 = outline, 2 = skin, 3 = hair, 4 = primary, 5 = secondary, 6 = accent

const KNIGHT_SPRITE = [
  // 16x16 — a chunky standing hero
  '0000001111000000',
  '0000011111100000',
  '0000111111110000',
  '0000122222110000',
  '0000122332210000',
  '0000122332210000',
  '0001112222110000',
  '0011144444100000',
  '0114444444411000',
  '1144466666441100',
  '1144466666441100',
  '1144466666441100',
  '0144444444441000',
  '0014444444410000',
  '0001144114410000',
  '0011110011110000',
]

const SCHOLAR_SPRITE = [
  // Scholar with book — slightly slumped, hat-like hair
  '0000113333110000',
  '0001113333111000',
  '0001112222111000',
  '0001122332211000',
  '0001122332211000',
  '0011112222111100',
  '0114444444444110',
  '1144555555554411',
  '1146655555566411',
  '1144555555554411',
  '0144444444444410',
  '0014444444444100',
  '0011144114411000',
  '0001144114410000',
  '0011114411111000',
  '0111100011110000',
]

const SAGE_SPRITE = [
  // Crown-wearing high performer
  '0006060606060000',
  '0066666666666000',
  '0001111111110000',
  '0001122332211000',
  '0001122222211000',
  '0011112222111100',
  '0114444444444110',
  '1146664444666411',
  '1146664444666411',
  '1144444444444411',
  '0144444444444410',
  '0014444444444100',
  '0011144114411000',
  '0001144114410000',
  '0011110011110000',
  '0111100011110000',
]

const ADVENTURER_SPRITE = [
  // Adventurer with bandana
  '0000044444000000',
  '0000444443300000',
  '0000114443300000',
  '0000122223300000',
  '0000122332200000',
  '0001122222110000',
  '0011114444110000',
  '0114444444441100',
  '0144466666441100',
  '0144466666441100',
  '0144444444441100',
  '0114444444411000',
  '0001144114410000',
  '0001144114410000',
  '0011110011110000',
  '0111100011110000',
]

const SPRITES = {
  'High Performer':           { sprite: SAGE_SPRITE,        label: 'Crowned Sage' },
  'Struggling but Diligent':  { sprite: SCHOLAR_SPRITE,     label: 'Hooded Scholar' },
  'Passive Average':          { sprite: ADVENTURER_SPRITE,  label: 'Wandering Adventurer' },
  'Low Engagement':           { sprite: KNIGHT_SPRITE,      label: 'Sleeping Apprentice' },
}

// Per-profile palette (the color numbers in the sprite map)
const PALETTES = {
  'High Performer': {
    1: 'oklch(0.18 0.025 60)',     // outline
    2: 'oklch(0.85 0.04 60)',      // skin
    3: 'oklch(0.32 0.04 60)',      // hair (dark brown)
    4: 'oklch(0.65 0.20 85)',      // armor/clothes (gold)
    5: 'oklch(0.50 0.15 85)',      // secondary clothes
    6: 'oklch(0.85 0.18 85)',      // accent (bright gold/crown)
  },
  'Low Engagement': {
    1: 'oklch(0.18 0.025 60)',
    2: 'oklch(0.82 0.05 60)',
    3: 'oklch(0.40 0.05 60)',
    4: 'oklch(0.55 0.20 25)',      // coral armor
    5: 'oklch(0.40 0.18 25)',
    6: 'oklch(0.78 0.18 25)',
  },
  'Struggling but Diligent': {
    1: 'oklch(0.18 0.025 60)',
    2: 'oklch(0.85 0.04 60)',
    3: 'oklch(0.30 0.04 60)',
    4: 'oklch(0.50 0.20 295)',     // violet
    5: 'oklch(0.40 0.18 295)',
    6: 'oklch(0.80 0.18 295)',
  },
  'Passive Average': {
    1: 'oklch(0.18 0.025 60)',
    2: 'oklch(0.82 0.05 60)',
    3: 'oklch(0.35 0.05 60)',
    4: 'oklch(0.55 0.18 230)',     // sky blue
    5: 'oklch(0.42 0.16 230)',
    6: 'oklch(0.82 0.16 230)',
  },
}

export default function CharacterSprite({ profile = 'Passive Average', size = 128, animate = true, className = '' }) {
  const config = SPRITES[profile] || SPRITES['Passive Average']
  const palette = PALETTES[profile] || PALETTES['Passive Average']
  const pixelSize = size / 16

  return (
    <div
      className={`${animate ? 'animate-pixel-float' : ''} ${className}`}
      style={{ width: size, height: size, imageRendering: 'pixelated' }}
      aria-label={`${config.label} character sprite`}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
      >
        {config.sprite.map((row, y) =>
          row.split('').map((cell, x) => {
            if (cell === '0') return null
            const color = palette[cell] || palette[1]
            return (
              <rect
                key={`${x}-${y}`}
                x={x}
                y={y}
                width={1}
                height={1}
                fill={color}
              />
            )
          })
        )}
      </svg>
    </div>
  )
}

export function getCharacterLabel(profile) {
  return SPRITES[profile]?.label || 'Adventurer'
}
