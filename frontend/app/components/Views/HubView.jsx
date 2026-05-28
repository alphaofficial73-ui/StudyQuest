'use client'

import { motion } from 'framer-motion'
import {
  BookOpen, Sword, Trophy, Shield, Star,
} from 'pixelarticons/react'
import { useUser } from '../../contexts/UserContext'
import PixelCard from '../Pixel/PixelCard'
import PixelButton from '../Pixel/PixelButton'
import PixelBadge from '../Pixel/PixelBadge'
import PixelXPBar from '../Pixel/PixelXPBar'
import { HeartRow } from '../Pixel/PixelHeart'
import CharacterSprite, { getCharacterLabel } from '../Pixel/CharacterSprite'
import { PROFILE_LABEL, REC_FLAVOR } from '../../config/variables'

export default function HubView({ onNavigate }) {
  const { currentAnalysis, character, progress, quests, achievements } = useUser()

  // First-time state (no analysis yet)
  if (!currentAnalysis) {
    return <EmptyHub onStart={() => onNavigate('log')} />
  }

  const profile = character.profile
  const charLabel = getCharacterLabel(profile)
  const profileTitle = PROFILE_LABEL[profile] || charLabel
  const activeQuests = quests.filter(q => q.status !== 'completed')
  const completedQuests = quests.filter(q => q.status === 'completed')

  return (
    <div className="space-y-6">
      {/* Character header card */}
      <PixelCard size="lg" tone="parchment" className="relative overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-6 items-center">
          {/* Sprite */}
          <div className="flex flex-col items-center">
            <div className="bg-parchment-100 border-[3px] border-ink-900 shadow-pixel-sm p-3">
              <CharacterSprite profile={profile} size={120} animate />
            </div>
            <PixelBadge tone="dark" size="sm" className="mt-3">
              {profileTitle}
            </PixelBadge>
          </div>

          {/* Identity & stats */}
          <div>
            <p className="font-mono text-base text-ink-600 leading-none mb-1">Adventurer</p>
            <h1 className="font-title text-lg text-ink-900 mb-3">
              Lv. {progress.level} · {progress.label}
            </h1>

            {/* XP */}
            <PixelXPBar
              value={progress.percent}
              tone="gold"
              label="Experience"
              current={progress.xpInLevel}
              target={progress.xpNeeded}
            />

            {/* Hearts based on TOPSIS score */}
            <div className="mt-4">
              <div className="flex items-baseline justify-between mb-1.5">
                <p className="font-title text-[10px] uppercase text-ink-800 tracking-wider">Vitality</p>
                <span className="font-mono text-base text-ink-700 leading-none">
                  TOPSIS {currentAnalysis.topsis_score.toFixed(2)}
                </span>
              </div>
              <HeartRow score={currentAnalysis.topsis_score} max={5} size={24} />
            </div>
          </div>
        </div>
      </PixelCard>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard
          icon={<Trophy />}
          label="Class"
          value={currentAnalysis.performance_category}
          tone={
            currentAnalysis.performance_category === 'Tinggi' ? 'leaf' :
            currentAnalysis.performance_category === 'Sedang' ? 'gold' : 'rose'
          }
        />
        <StatCard
          icon={<Sword />}
          label="Rekomendasi Aktif"
          value={activeQuests.length}
          tone="sky"
        />
        <StatCard
          icon={<Shield />}
          label="Sudah Dikerjakan"
          value={completedQuests.length}
          tone="leaf"
        />
        <StatCard
          icon={<Star />}
          label="Achievements"
          value={`${achievements.length}/5`}
          tone="violet"
        />
      </div>

      {/* Rekomendasi preview */}
      <section>
        <SectionHeader
          icon={<Sword className="w-4 h-4" />}
          title="Rekomendasi DSS"
          subtitle={activeQuests.length > 0 ? `${activeQuests.length} rekomendasi prioritas menunggu` : 'Semua rekomendasi sudah dikerjakan!'}
          action={
            <PixelButton size="sm" variant="ghost" onClick={() => onNavigate('rekomendasi')}>
              Lihat Semua →
            </PixelButton>
          }
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {activeQuests.length === 0 ? (
            <PixelCard tone="parchment" className="col-span-full text-center py-6">
              <p className="font-pixel text-base text-ink-600">
                Tidak ada rekomendasi aktif. Update profilmu di tab "Daily Log".
              </p>
            </PixelCard>
          ) : (
            activeQuests.slice(0, 4).map((q, i) => (
              <QuestPreviewCard key={q.id} quest={q} index={i} onOpen={() => onNavigate('rekomendasi')} />
            ))
          )}
        </div>
      </section>

      {/* Quick actions */}
      <PixelCard tone="dark" size="md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <p className="font-title text-xs uppercase text-gold mb-1">Daily Routine</p>
            <p className="font-pixel text-base text-parchment-100">
              Log progressmu hari ini untuk earn XP dan update profile.
            </p>
          </div>
          <PixelButton variant="gold" size="md" onClick={() => onNavigate('log')}>
            Log Today →
          </PixelButton>
        </div>
      </PixelCard>
    </div>
  )
}

function StatCard({ icon, label, value, tone = 'parchment' }) {
  return (
    <PixelCard tone={tone} size="sm">
      <div className="flex items-center gap-2 mb-1 text-ink-700">
        <span className="w-4 h-4">{icon}</span>
        <span className="font-title text-[9px] uppercase">{label}</span>
      </div>
      <p className="font-mono text-2xl tabular-nums text-ink-900 leading-none">{value}</p>
    </PixelCard>
  )
}

function QuestPreviewCard({ quest, index, onOpen }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.2 }}
      onClick={onOpen}
      className="text-left pixel-press bg-parchment-50 border-[3px] border-ink-900 shadow-pixel-sm p-3 hover:bg-parchment-100"
    >
      <div className="flex items-start gap-2">
        <PixelBadge tone="gold" size="sm">+{quest.xp_reward} XP</PixelBadge>
        <PixelBadge tone="dark" size="sm">#{quest.priority}</PixelBadge>
      </div>
      <p className="font-title text-[10px] uppercase text-ink-900 mt-2 leading-tight">
        {quest.title.replace(/^[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]+\s*/u, '')}
      </p>
      <p className="font-pixel text-sm text-ink-600 mt-1 leading-snug line-clamp-2">
        {quest.objective}
      </p>
    </motion.button>
  )
}

function SectionHeader({ icon, title, subtitle, action }) {
  return (
    <div className="flex items-end justify-between mb-3">
      <div>
        <div className="flex items-center gap-2 text-ink-800 mb-0.5">
          {icon}
          <h2 className="font-title text-sm uppercase tracking-wider">{title}</h2>
        </div>
        {subtitle && <p className="font-pixel text-sm text-ink-600 ml-6">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

function EmptyHub({ onStart }) {
  return (
    <div className="max-w-2xl mx-auto py-12">
      <PixelCard tone="parchment" size="lg" className="text-center">
        <div className="flex justify-center mb-4">
          <CharacterSprite profile="Passive Average" size={128} animate />
        </div>
        <h1 className="font-title text-base text-ink-900 mb-2 leading-relaxed">
          Selamat datang, petualang!
        </h1>
        <p className="font-pixel text-base text-ink-700 mb-6 max-w-md mx-auto leading-relaxed">
          Untuk memulai petualanganmu, mari atur profile pertamamu. Sistem akan menentukan archetype-mu dan menyiapkan quest personal.
        </p>
        <PixelButton variant="gold" size="lg" onClick={onStart}>
          Mulai Petualangan →
        </PixelButton>
      </PixelCard>
    </div>
  )
}
