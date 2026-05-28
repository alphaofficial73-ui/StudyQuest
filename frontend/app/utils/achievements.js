// Achievement definitions and unlock logic

export const ACHIEVEMENTS = [
  {
    id: 'first_step',
    name: 'First Step',
    icon: '🚀',
    description: 'Complete your first quest',
    xpBonus: 50,
    check: ({ completedQuests }) => completedQuests.length >= 1,
    progress: ({ completedQuests }) => ({
      current: Math.min(completedQuests.length, 1),
      target: 1,
    }),
  },
  {
    id: 'attendance_champion',
    name: 'Attendance Champion',
    icon: '📍',
    description: 'Complete the attendance quest',
    xpBonus: 50,
    check: ({ completedQuests }) =>
      completedQuests.some(q => q.feature === 'absences'),
    progress: ({ completedQuests }) => ({
      current: completedQuests.some(q => q.feature === 'absences') ? 1 : 0,
      target: 1,
    }),
  },
  {
    id: 'study_buddy',
    name: 'Study Buddy',
    icon: '📚',
    description: 'Complete the study time quest',
    xpBonus: 50,
    check: ({ completedQuests }) =>
      completedQuests.some(q => q.feature === 'studytime'),
    progress: ({ completedQuests }) => ({
      current: completedQuests.some(q => q.feature === 'studytime') ? 1 : 0,
      target: 1,
    }),
  },
  {
    id: 'rising_star',
    name: 'Rising Star',
    icon: '⭐',
    description: 'Reach level 3',
    xpBonus: 50,
    check: ({ level }) => level >= 3,
    progress: ({ level }) => ({
      current: Math.min(level, 3),
      target: 3,
    }),
  },
  {
    id: 'multi_quest_master',
    name: 'Multi-Quest Master',
    icon: '🏆',
    description: 'Complete 3 quests total',
    xpBonus: 50,
    check: ({ completedQuests }) => completedQuests.length >= 3,
    progress: ({ completedQuests }) => ({
      current: Math.min(completedQuests.length, 3),
      target: 3,
    }),
  },
]

export function checkUnlockedAchievements(state) {
  const { completedQuests = [], level = 1, achievements = [] } = state
  const earned = new Set(achievements.map(a => a.id))
  const newly = []

  for (const def of ACHIEVEMENTS) {
    if (earned.has(def.id)) continue
    if (def.check({ completedQuests, level })) {
      newly.push({
        id: def.id,
        name: def.name,
        icon: def.icon,
        xpBonus: def.xpBonus,
        unlockedAt: new Date().toISOString(),
      })
    }
  }
  return newly
}

export function getAchievementDefinition(id) {
  return ACHIEVEMENTS.find(a => a.id === id)
}
