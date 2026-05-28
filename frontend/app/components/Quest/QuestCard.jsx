'use client'

import { motion } from 'framer-motion'
import {
  Calendar, BookOpen, ShieldCheck, Sparkle, UsersThree, Lightning,
  Camera, ImageSquare, PencilSimpleLine, ArrowRight, CheckCircle, Clock,
} from '@phosphor-icons/react'
import { useUser } from '../../contexts/UserContext'

const QUEST_ICONS = {
  absences:   Calendar,
  studytime:  BookOpen,
  Dalc:       ShieldCheck,
  Walc:       ShieldCheck,
  activities: Sparkle,
  famsup:     UsersThree,
}

const EVIDENCE_ICONS = {
  photo:       Camera,
  screenshot:  ImageSquare,
  self_report: PencilSimpleLine,
  text:        PencilSimpleLine,
}

// Each quest type gets a distinct banner pattern (not identical cards)
function BannerPattern({ feature, accent }) {
  const patterns = {
    absences: (
      // Calendar grid
      <div className="absolute inset-0 grid grid-cols-7 gap-px p-3 opacity-30">
        {Array.from({ length: 14 }).map((_, i) => (
          <div key={i} className="aspect-square rounded-sm" style={{ background: i < 7 ? accent : 'transparent', opacity: 0.4 - i * 0.04 }} />
        ))}
      </div>
    ),
    studytime: (
      // Horizontal bar chart
      <div className="absolute inset-0 flex flex-col justify-end gap-1 p-3 opacity-30">
        {[60, 80, 45, 90, 70].map((w, i) => (
          <div key={i} className="h-1 rounded-full" style={{ width: `${w}%`, background: accent }} />
        ))}
      </div>
    ),
    Dalc: (
      // Shield outline + diagonal lines
      <div className="absolute inset-0 opacity-25">
        <svg className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <pattern id="d-diag" patternUnits="userSpaceOnUse" width="12" height="12" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="12" stroke={accent} strokeWidth="2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#d-diag)" />
        </svg>
      </div>
    ),
    Walc: (
      // Wave/weekend pattern
      <div className="absolute inset-0 opacity-25 overflow-hidden">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 200 80">
          <path d="M0,40 Q25,10 50,40 T100,40 T150,40 T200,40" fill="none" stroke={accent} strokeWidth="2" />
          <path d="M0,55 Q25,25 50,55 T100,55 T150,55 T200,55" fill="none" stroke={accent} strokeWidth="2" opacity="0.5" />
        </svg>
      </div>
    ),
    activities: (
      // Sparkle dots
      <div className="absolute inset-0 opacity-30">
        {[[15,30],[40,60],[70,25],[85,55],[25,70],[55,15],[80,80],[10,55]].map(([x,y],i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{ left: `${x}%`, top: `${y}%`, width: '6px', height: '6px', background: accent, boxShadow: `0 0 8px ${accent}` }}
          />
        ))}
      </div>
    ),
    famsup: (
      // Connection network
      <div className="absolute inset-0 opacity-25">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 200 80">
          <circle cx="40" cy="40" r="4" fill={accent} />
          <circle cx="100" cy="20" r="4" fill={accent} />
          <circle cx="100" cy="60" r="4" fill={accent} />
          <circle cx="160" cy="40" r="4" fill={accent} />
          <line x1="40" y1="40" x2="100" y2="20" stroke={accent} strokeWidth="1.5" />
          <line x1="40" y1="40" x2="100" y2="60" stroke={accent} strokeWidth="1.5" />
          <line x1="100" y1="20" x2="160" y2="40" stroke={accent} strokeWidth="1.5" />
          <line x1="100" y1="60" x2="160" y2="40" stroke={accent} strokeWidth="1.5" />
        </svg>
      </div>
    ),
  }
  return patterns[feature] || null
}

export default function QuestCard({ quest, onOpen, index = 0 }) {
  const { theme } = useUser()
  const isCompleted = quest.status === 'completed'
  const Icon = QUEST_ICONS[quest.feature] || Sparkle
  const EvIcon = EVIDENCE_ICONS[quest.evidence_type] || PencilSimpleLine
  const accent = theme.accentHex

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative rounded-card overflow-hidden border bg-ink-850 transition-shadow duration-200
        ${isCompleted
          ? 'border-ink-700 opacity-70'
          : 'border-ink-700 hover:shadow-card-hover'}`}
    >
      {/* Top: banner with pattern */}
      <div
        className="relative h-20 overflow-hidden border-b border-ink-700"
        style={{
          background: `linear-gradient(135deg, ${theme.accentDeep}40 0%, ${accent}15 100%)`,
        }}
      >
        <BannerPattern feature={quest.feature} accent={accent} />

        {/* Quest icon badge */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2">
          <div
            className="relative w-12 h-12 rounded-full flex items-center justify-center border-2 bg-ink-900"
            style={{ borderColor: accent }}
          >
            <div className="absolute inset-0 rounded-full blur-md opacity-30" style={{ background: accent }} />
            <Icon size={22} weight="duotone" color={accent} className="relative" />
          </div>
        </div>

        {/* XP pill (top-right) */}
        {!isCompleted ? (
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-ink-900 border border-ink-700">
            <Lightning size={11} weight="fill" color={accent} />
            <span className="text-[11px] font-mono font-semibold tabular-nums" style={{ color: accent }}>
              +{quest.xp_reward}
            </span>
          </div>
        ) : (
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-deep/30 border border-emerald/40">
            <CheckCircle size={11} weight="fill" className="text-emerald" />
            <span className="text-[10px] font-mono uppercase tracking-wider text-emerald">Done</span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-4 pt-3">
        <p className="text-[10px] font-mono uppercase tracking-wider text-ink-400 mb-1">
          Priority #{quest.priority}
        </p>
        <h3 className="text-base font-semibold text-ink-50 leading-tight mb-1.5">
          {quest.title.replace(/^[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]+\s*/u, '')}
        </h3>
        <p className="text-sm text-ink-300 leading-snug">
          {quest.objective}
        </p>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-ink-700">
          <div className="flex items-center gap-1.5 text-ink-400">
            <EvIcon size={13} weight="duotone" />
            <span className="text-[11px] font-mono">{quest.evidence_type.replace('_', ' ')}</span>
          </div>
          <div className="flex items-center gap-1.5 text-ink-400">
            <Clock size={13} weight="duotone" />
            <span className="text-[11px] font-mono tabular-nums">{quest.deadline_days}d</span>
          </div>
        </div>

        {!isCompleted && (
          <button
            onClick={() => onOpen(quest)}
            className="mt-3 w-full flex items-center justify-center gap-1.5 py-2 rounded-full font-medium text-sm text-ink-900 transition-colors duration-150"
            style={{ background: accent }}
          >
            Start Quest
            <ArrowRight size={14} weight="bold" />
          </button>
        )}
      </div>
    </motion.div>
  )
}
