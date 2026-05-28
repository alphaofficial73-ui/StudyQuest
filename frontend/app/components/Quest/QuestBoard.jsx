'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useUser } from '../../contexts/UserContext'
import QuestCard from './QuestCard'
import QuestModal from './QuestModal'

const FILTERS = [
  { id: 'all',       label: 'All' },
  { id: 'active',    label: 'Active' },
  { id: 'completed', label: 'Done' },
]

export default function QuestBoard() {
  const { quests, theme, currentAnalysis } = useUser()
  const [selectedQuest, setSelectedQuest] = useState(null)
  const [filter, setFilter] = useState('all')
  const tabsRef = useRef(null)
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 })

  useEffect(() => {
    const tabsEl = tabsRef.current
    if (!tabsEl) return
    const activeTab = tabsEl.querySelector(`[data-tab="${filter}"]`)
    if (activeTab) {
      setIndicatorStyle({
        left: activeTab.offsetLeft,
        width: activeTab.offsetWidth,
      })
    }
  }, [filter, quests.length])

  if (!currentAnalysis) return null

  const active    = quests.filter(q => q.status !== 'completed')
  const completed = quests.filter(q => q.status === 'completed')
  const visible   = filter === 'active' ? active : filter === 'completed' ? completed : quests

  return (
    <section>
      <div className="flex items-end justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-ink-50">
            Mission Board
          </h2>
          <p className="text-sm text-ink-400 mt-0.5">
            Top recommendations turned into actionable quests
          </p>
        </div>

        {/* Segmented filter tabs */}
        <div
          ref={tabsRef}
          className="relative flex bg-ink-850 border border-ink-700 rounded-full p-1"
        >
          {/* Animated indicator */}
          <motion.div
            animate={{ left: indicatorStyle.left, width: indicatorStyle.width }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-1 bottom-1 rounded-full"
            style={{ background: theme.accentHex }}
          />
          {FILTERS.map(f => {
            const count = f.id === 'active' ? active.length : f.id === 'completed' ? completed.length : quests.length
            const isActive = filter === f.id
            return (
              <button
                key={f.id}
                data-tab={f.id}
                onClick={() => setFilter(f.id)}
                className={`relative z-10 px-3.5 py-1 text-[12px] font-medium rounded-full transition-colors duration-200
                  ${isActive ? 'text-ink-900' : 'text-ink-300 hover:text-ink-100'}`}
              >
                {f.label}
                {count > 0 && (
                  <span className={`ml-1.5 font-mono tabular-nums text-[10px] ${isActive ? 'opacity-70' : 'opacity-50'}`}>
                    {count}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {visible.length === 0 ? (
        <EmptyState filter={filter} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {visible.map((q, i) => (
              <QuestCard
                key={q.id}
                quest={q}
                index={i}
                onOpen={setSelectedQuest}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {selectedQuest && (
        <QuestModal
          quest={selectedQuest}
          onClose={() => setSelectedQuest(null)}
        />
      )}
    </section>
  )
}

function EmptyState({ filter }) {
  const messages = {
    all:       'No active quests. Run an analysis to generate your first missions.',
    active:    'All missions complete. Re-analyze to generate new strategies.',
    completed: 'No completed missions yet. Start one above.',
  }
  return (
    <div className="rounded-card border border-dashed border-ink-700 px-6 py-12 text-center bg-ink-900/40">
      <p className="text-sm text-ink-400">{messages[filter]}</p>
    </div>
  )
}
