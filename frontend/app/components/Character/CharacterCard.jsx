'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion'
import {
  Trophy, Compass, Books, Scales, Sparkle, Flame, Target,
} from '@phosphor-icons/react'
import { useUser } from '../../contexts/UserContext'

const ICONS = { Trophy, Compass, Books, Scales }

export default function CharacterCard() {
  const { currentAnalysis, character, progress, theme, quests } = useUser()
  const ref = useRef(null)

  // Magnetic tilt — useMotionValue, NOT useState (Emil's rule)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotX = useSpring(useTransform(my, [-1, 1], [6, -6]), { stiffness: 200, damping: 22 })
  const rotY = useSpring(useTransform(mx, [-1, 1], [-6, 6]), { stiffness: 200, damping: 22 })
  const glowX = useTransform(mx, [-1, 1], [20, 80])
  const glowY = useTransform(my, [-1, 1], [20, 80])

  function handleMove(e) {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1
    mx.set(x)
    my.set(y)
  }
  function handleLeave() {
    mx.set(0)
    my.set(0)
  }

  if (!currentAnalysis) return null

  const Icon = ICONS[theme.profile.icon] || Scales
  const completed = quests.filter(q => q.status === 'completed').length
  const active = quests.filter(q => q.status !== 'completed').length
  const accent = theme.accentHex
  const glow = theme.accentGlow
  const glowAmount = theme.glowAmount

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 1000 }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="relative rounded-card bg-ink-850 border border-ink-700 shadow-card overflow-hidden will-change-transform"
    >
      {/* Animated cursor glow — reactively bound via useMotionTemplate */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{
          background: useMotionTemplate`radial-gradient(400px circle at ${glowX}% ${glowY}%, ${accent}1f, transparent 60%)`,
        }}
      />

      {/* PORTRAIT AREA */}
      <div
        className="relative h-44 overflow-hidden border-b border-ink-700"
        style={{
          background: `
            radial-gradient(ellipse at 50% 120%, ${accent}40 0%, transparent 55%),
            radial-gradient(ellipse at 20% 0%, ${glow}25 0%, transparent 50%),
            linear-gradient(180deg, oklch(0.15 0.020 250) 0%, oklch(0.12 0.018 250) 100%)
          `,
        }}
      >
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `linear-gradient(${accent} 1px, transparent 1px), linear-gradient(90deg, ${accent} 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />

        {/* Floating profile icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            <div
              className="absolute inset-0 blur-2xl"
              style={{ background: glow, opacity: 0.35 + glowAmount * 0.3 }}
            />
            <Icon size={88} weight="duotone" color={accent} className="relative" />
          </motion.div>
        </div>

        {/* Level medallion (top-right) */}
        <div className="absolute top-3 right-3">
          <div className="relative">
            <div
              className="absolute -inset-1 rounded-full blur-md"
              style={{ background: accent, opacity: 0.3 + glowAmount * 0.4 }}
            />
            <div
              className="relative flex items-center justify-center w-12 h-12 rounded-full border-2 bg-ink-900"
              style={{ borderColor: accent }}
            >
              <span className="font-mono text-lg font-bold tabular-nums" style={{ color: accent }}>
                {progress.level}
              </span>
            </div>
          </div>
        </div>

        {/* Tier badge (top-left) */}
        <div className="absolute top-3 left-3">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-ink-900/80 border border-ink-700 backdrop-blur-sm">
            <Sparkle size={11} weight="fill" color={accent} />
            <span className="text-[10px] font-mono uppercase tracking-wider text-ink-200">
              {theme.label}
            </span>
          </div>
        </div>
      </div>

      {/* IDENTITY BLOCK */}
      <div className="p-5 pb-4">
        <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-ink-400 mb-1">
          Profile
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-ink-50 leading-tight">
          {character.profile}
        </h2>
        <p className="text-sm text-ink-300 mt-1.5 leading-relaxed max-w-[40ch]">
          {theme.profile.flavor}
        </p>
      </div>

      {/* XP BAR */}
      <div className="px-5 pb-4">
        <div className="flex items-baseline justify-between mb-2">
          <span className="text-[10px] font-mono uppercase tracking-wider text-ink-400">
            Progression
          </span>
          <span className="text-[11px] font-mono tabular-nums text-ink-300">
            {progress.isMaxLevel
              ? 'MAX'
              : `${progress.xpInLevel} / ${progress.xpNeeded} XP`}
          </span>
        </div>
        <div className="relative h-2 bg-ink-900 rounded-full overflow-hidden border border-ink-700">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress.percent}%` }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-y-0 left-0 rounded-full"
            style={{
              background: `linear-gradient(90deg, ${theme.accentDeep}, ${accent})`,
              boxShadow: `0 0 12px ${accent}80`,
            }}
          >
            {/* Liquid shimmer */}
            <motion.div
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear', repeatDelay: 1 }}
              className="absolute inset-y-0 w-1/3 opacity-50"
              style={{ background: `linear-gradient(90deg, transparent, ${glow}, transparent)` }}
            />
          </motion.div>
        </div>
      </div>

      {/* STATS PILLS */}
      <div className="px-5 pb-5 grid grid-cols-3 gap-2">
        <StatPill
          icon={<Target size={14} weight="duotone" />}
          label="Category"
          value={currentAnalysis.performance_category}
          accent={accent}
        />
        <StatPill
          icon={<Flame size={14} weight="duotone" />}
          label="Score"
          value={currentAnalysis.topsis_score.toFixed(2)}
          accent={accent}
          mono
        />
        <StatPill
          icon={<Sparkle size={14} weight="duotone" />}
          label="Quests"
          value={`${completed}/${completed + active}`}
          accent={accent}
          mono
        />
      </div>

      {/* TIER MESSAGE */}
      <div className="px-5 py-3 border-t border-ink-700 bg-ink-900/40">
        <p className="text-[11px] text-ink-300 italic text-center leading-relaxed">
          {theme.message}
        </p>
      </div>
    </motion.div>
  )
}

function StatPill({ icon, label, value, accent, mono = false }) {
  return (
    <div className="flex flex-col gap-0.5 px-2.5 py-2 rounded-chip bg-ink-900 border border-ink-700">
      <div className="flex items-center gap-1 text-ink-400">
        <span style={{ color: accent }}>{icon}</span>
        <span className="text-[9px] font-mono uppercase tracking-wider">{label}</span>
      </div>
      <span className={`text-xs font-semibold text-ink-100 ${mono ? 'font-mono tabular-nums' : ''}`}>
        {value}
      </span>
    </div>
  )
}
