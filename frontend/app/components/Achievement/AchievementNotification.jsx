'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { Trophy, Star, BookOpen, Bookmark, Heart } from 'pixelarticons/react'
import { useUser } from '../../contexts/UserContext'

const ICON_MAP = {
  first_step:          Bookmark,
  attendance_champion: Trophy,
  study_buddy:         BookOpen,
  rising_star:         Star,
  multi_quest_master:  Trophy,
}

export default function AchievementNotification() {
  const { achievementEvent, clearAchievementEvent } = useUser()

  useEffect(() => {
    if (achievementEvent) {
      const t = setTimeout(() => clearAchievementEvent(), 4000)
      return () => clearTimeout(t)
    }
  }, [achievementEvent, clearAchievementEvent])

  if (!achievementEvent) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed top-6 right-6 z-40 max-w-xs space-y-2 pointer-events-none"
      >
        {achievementEvent.achievements.map((a, i) => {
          const Icon = ICON_MAP[a.id] || Trophy
          return (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.3, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-gold-light border-[3px] border-ink-900 shadow-pixel pointer-events-auto"
              role="status"
              aria-live="polite"
            >
              <div className="bg-ink-900 px-3 py-1 font-title text-[9px] uppercase tracking-wider text-gold">
                Achievement Unlocked
              </div>
              <div className="p-3 flex items-center gap-3">
                <div className="bg-parchment-50 border-2 border-ink-900 p-2">
                  <Icon className="w-5 h-5 text-ink-900" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-title text-xs text-ink-900 leading-tight">{a.name}</p>
                  <p className="font-mono text-base text-ink-700 mt-0.5 tabular-nums">
                    +{a.xpBonus} XP
                  </p>
                </div>
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </AnimatePresence>
  )
}
