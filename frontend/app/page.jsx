'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sword, Trophy, Chart, ClipboardNote, Clipboard, Gamepad, Reload, Power,
} from 'pixelarticons/react'
import { useUser } from './contexts/UserContext'
import LevelUpNotification from './components/Character/LevelUpNotification'
import AchievementNotification from './components/Achievement/AchievementNotification'
import BackendStatusBanner from './components/BackendStatusBanner'
import HubView from './components/Views/HubView'
import LogView from './components/Views/LogView'
import RekomendasiView from './components/Views/RekomendasiView'
import QuestView from './components/Views/QuestView'
import RankingView from './components/Views/RankingView'
import InsightsView from './components/Views/InsightsView'
import PixelButton from './components/Pixel/PixelButton'
import PixelBadge from './components/Pixel/PixelBadge'
import PixelXPBar from './components/Pixel/PixelXPBar'

const TABS = [
  { id: 'hub',          label: 'Hub',         icon: Gamepad },
  { id: 'log',          label: 'Daily Log',   icon: ClipboardNote },
  { id: 'rekomendasi',  label: 'Rekomendasi', icon: Clipboard },
  { id: 'quest',        label: 'Quest',       icon: Sword },
  { id: 'ranking',      label: 'Ranking',     icon: Trophy },
  { id: 'insights',     label: 'Insights',    icon: Chart },
]

export default function Home() {
  const { hydrated, currentAnalysis, character, progress, theme, setAnalysis, setQuests, resetAll } = useUser()
  const [activeTab, setActiveTab] = useState('hub')

  // Smart redirect: first-time visitors land on log
  useEffect(() => {
    if (hydrated && !currentAnalysis && activeTab === 'hub') {
      // Stay on hub but show the empty-state CTA
    }
  }, [hydrated, currentAnalysis, activeTab])

  function handleAnalyzed(analysis, newQuests) {
    setAnalysis(analysis)
    setQuests(newQuests)
    setActiveTab('hub')
  }

  function handleReset() {
    if (confirm('Reset semua progress? Tindakan ini tidak bisa dibatalkan.')) {
      resetAll()
      setActiveTab('hub')
    }
  }

  if (!hydrated) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-parchment-100">
        <div className="font-title text-xs uppercase text-ink-700 animate-pixel-blink">Loading…</div>
      </div>
    )
  }

  return (
    <div className="min-h-[100dvh] parchment-bg text-ink-900">
      <LevelUpNotification />
      <AchievementNotification />
      <BackendStatusBanner />

      {/* TOP NAV — game HUD style */}
      <header className="sticky top-0 z-30 bg-ink-900 text-parchment-50 border-b-[3px] border-ink-900 shadow-pixel">
        <div className="max-w-7xl mx-auto px-4 sm:px-5">
          <div className="h-14 flex items-center justify-between gap-3">
            {/* Brand */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <div className="bg-gold border-2 border-parchment-50 px-1.5 py-1">
                <Gamepad className="w-4 h-4 text-ink-900" />
              </div>
              <div className="leading-tight">
                <p className="font-title text-[11px] uppercase tracking-wider">StudyQuest</p>
                <p className="font-mono text-sm text-parchment-300 leading-none">v0.3 · Pixel Edition</p>
              </div>
            </div>

            {/* Right HUD: level + XP (if analysis exists) */}
            {currentAnalysis && (
              <div className="hidden md:flex items-center gap-3">
                <PixelBadge tone="gold" size="md">
                  Lv. {progress.level}
                </PixelBadge>
                <div className="w-32">
                  <PixelXPBar
                    value={progress.percent}
                    tone="gold"
                    showLabel={false}
                  />
                </div>
                <span className="font-mono text-sm tabular-nums text-parchment-300">
                  {progress.xpInLevel}/{progress.xpNeeded}
                </span>
                <button
                  onClick={handleReset}
                  aria-label="Reset all progress"
                  className="pixel-press p-1 border-2 border-parchment-300 text-parchment-300 hover:bg-rose-deep hover:text-parchment-50 hover:border-rose"
                >
                  <Power className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>

          {/* TAB BAR */}
          <nav className="flex gap-1 -mb-px overflow-x-auto" aria-label="Navigation">
            {TABS.map(tab => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`
                    pixel-press
                    flex items-center gap-2 px-3 sm:px-4 py-2 border-x-2 border-t-2
                    font-title text-[10px] uppercase tracking-wider
                    flex-shrink-0
                    ${isActive
                      ? 'bg-parchment-50 text-ink-900 border-ink-900 -mb-[3px]'
                      : 'bg-ink-800 text-parchment-300 border-ink-700 hover:bg-ink-700'
                    }
                  `}
                >
                  <Icon className="w-3 h-3" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </nav>
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-7xl mx-auto px-4 sm:px-5 py-6 sm:py-8" id="main-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
          >
            {activeTab === 'hub'         && <HubView         onNavigate={setActiveTab} />}
            {activeTab === 'log'         && <LogView         onAnalyzed={handleAnalyzed} />}
            {activeTab === 'rekomendasi' && <RekomendasiView />}
            {activeTab === 'quest'       && <QuestView />}
            {activeTab === 'ranking'     && <RankingView />}
            {activeTab === 'insights'    && <InsightsView />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* FOOTER */}
      <footer className="border-t-[3px] border-ink-900 bg-ink-900 text-parchment-300 py-3 mt-8">
        <div className="max-w-7xl mx-auto px-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono text-sm">
          <span>StudyQuest · TOPSIS + AHP + Decision Tree + K-Means</span>
          <span>UCI Student Performance · 1,044 records</span>
        </div>
      </footer>
    </div>
  )
}
