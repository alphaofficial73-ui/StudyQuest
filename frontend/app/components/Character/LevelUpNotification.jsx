'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { ArrowUp, Trophy } from 'pixelarticons/react'
import { useUser } from '../../contexts/UserContext'
import { getLevelInfo } from '../../utils/levelSystem'

export default function LevelUpNotification() {
  const { levelUpEvent, clearLevelUpEvent } = useUser()

  useEffect(() => {
    if (levelUpEvent) {
      const t = setTimeout(() => clearLevelUpEvent(), 3500)
      return () => clearTimeout(t)
    }
  }, [levelUpEvent, clearLevelUpEvent])

  return (
    <AnimatePresence>
      {levelUpEvent && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none bg-ink-900/40"
          role="status"
          aria-live="polite"
        >
          <motion.div
            initial={{ scale: 0.7, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="bg-parchment-50 border-[4px] border-ink-900 shadow-pixel-lg px-8 py-6 text-center pointer-events-auto max-w-xs"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 0.6, repeat: 3 }}
              className="flex justify-center mb-2"
            >
              <Trophy className="w-10 h-10 text-gold-deep" />
            </motion.div>

            <p className="font-title text-[10px] uppercase tracking-[0.3em] text-ink-700 mb-2">
              Level Up
            </p>

            <div className="flex items-baseline justify-center gap-2 mb-2">
              <span className="font-mono text-2xl text-ink-400 tabular-nums leading-none">
                {levelUpEvent.fromLevel}
              </span>
              <ArrowUp className="w-4 h-4 text-gold-deep" />
              <span className="font-mono text-5xl text-gold-deep tabular-nums leading-none">
                {levelUpEvent.toLevel}
              </span>
            </div>

            <p className="font-title text-xs text-ink-900 uppercase">
              {getLevelInfo(levelUpEvent.toLevel).label}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
