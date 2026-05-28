'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Rocket, MapPin, BookOpen, Star, Trophy, Lock,
} from '@phosphor-icons/react'
import { useUser } from '../../contexts/UserContext'

const ICON_MAP = {
  first_step:          Rocket,
  attendance_champion: MapPin,
  study_buddy:         BookOpen,
  rising_star:         Star,
  multi_quest_master:  Trophy,
}

export default function AchievementCard({ achievement, unlocked, progressData, index = 0, isFresh = false }) {
  const { theme } = useUser()
  const [hovered, setHovered] = useState(false)
  const Icon = ICON_MAP[achievement.id] || Trophy
  const accent = theme.accentHex
  const progress = progressData ? progressData.current / progressData.target : 0
  const circ = 2 * Math.PI * 22  // radius 22

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="group relative aspect-square w-full rounded-card bg-ink-850 border border-ink-700 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900"
      style={hovered && unlocked ? { boxShadow: `0 0 24px ${accent}40` } : undefined}
    >
      {/* Recently unlocked gold ring */}
      {isFresh && (
        <motion.div
          animate={{ scale: [1, 1.05, 1], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 rounded-card pointer-events-none"
          style={{ boxShadow: `inset 0 0 0 2px oklch(0.80 0.16 85)` }}
        />
      )}

      {unlocked ? (
        // UNLOCKED: badge with accent glow
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Backdrop glow */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: `radial-gradient(circle at center, ${accent}50 0%, transparent 60%)`,
            }}
          />
          <Icon size={36} weight="duotone" color={accent} className="relative drop-shadow-lg" />

          {/* Shimmer on hover */}
          {hovered && (
            <div
              className="absolute inset-0 overflow-hidden rounded-card pointer-events-none"
            >
              <div
                className="absolute inset-y-0 w-1/3 animate-shimmer"
                style={{
                  background: `linear-gradient(90deg, transparent, ${accent}40, transparent)`,
                }}
              />
            </div>
          )}
        </div>
      ) : (
        // LOCKED: silhouette + progress ring
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Progress ring */}
          {progressData && progress > 0 && progress < 1 && (
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 60 60">
              <circle cx="30" cy="30" r="22" fill="none" stroke="oklch(0.25 0.024 250)" strokeWidth="2" />
              <circle
                cx="30" cy="30" r="22"
                fill="none"
                stroke={accent}
                strokeWidth="2"
                strokeDasharray={circ}
                strokeDashoffset={circ * (1 - progress)}
                strokeLinecap="round"
                opacity="0.5"
              />
            </svg>
          )}
          <Icon size={32} weight="duotone" className="text-ink-600" />
          <Lock size={12} weight="fill" className="absolute bottom-2 right-2 text-ink-500" />
        </div>
      )}

      {/* Hover tooltip */}
      {hovered && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 rounded-chip bg-ink-900 border border-ink-700 shadow-lg whitespace-nowrap z-10 pointer-events-none"
        >
          <p className="text-xs font-semibold text-ink-50">{achievement.name}</p>
          <p className="text-[10px] text-ink-400 mt-0.5">{achievement.description}</p>
          {!unlocked && progressData && (
            <p className="text-[10px] font-mono text-ink-300 mt-1 tabular-nums">
              {progressData.current} / {progressData.target}
            </p>
          )}
          {/* Caret */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-ink-900 border-r border-b border-ink-700 rotate-45 -mt-1" />
        </motion.div>
      )}
    </motion.button>
  )
}
