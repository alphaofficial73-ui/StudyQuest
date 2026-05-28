'use client'

import { useUser } from '../../contexts/UserContext'
import { ACHIEVEMENTS } from '../../utils/achievements'
import AchievementCard from './AchievementCard'

export default function AchievementGallery() {
  const { achievements, quests, character, theme, currentAnalysis } = useUser()

  if (!currentAnalysis) return null

  const unlockedIds = new Set(achievements.map(a => a.id))
  const completedQuests = quests.filter(q => q.status === 'completed')
  const unlockedCount = ACHIEVEMENTS.filter(a => unlockedIds.has(a.id)).length

  // Fresh = unlocked in last 24h
  const now = Date.now()
  const freshIds = new Set(
    achievements
      .filter(a => now - new Date(a.unlockedAt).getTime() < 86_400_000)
      .map(a => a.id)
  )

  return (
    <section>
      <div className="flex items-end justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-ink-50">
            Trophy Cabinet
          </h2>
          <p className="text-sm text-ink-400 mt-0.5">
            Unlock badges by completing missions
          </p>
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl font-mono font-semibold tabular-nums text-ink-50">
            {unlockedCount}
          </span>
          <span className="text-sm text-ink-400 font-mono">
            / {ACHIEVEMENTS.length}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-3">
        {ACHIEVEMENTS.map((a, i) => (
          <AchievementCard
            key={a.id}
            achievement={a}
            unlocked={unlockedIds.has(a.id)}
            progressData={a.progress({ completedQuests, level: character.level })}
            index={i}
            isFresh={freshIds.has(a.id)}
          />
        ))}
      </div>
    </section>
  )
}
