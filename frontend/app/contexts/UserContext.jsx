'use client'

import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { loadUserData, saveUserData, resetUserData } from '../utils/storage'
import {
  getLevelFromXP,
  getProgressInLevel,
  calculateInitialXP,
  didLevelUp,
} from '../utils/levelSystem'
import { checkUnlockedAchievements } from '../utils/achievements'
import { resolveTheme } from '../styles/themes'

const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [state, setState] = useState(() => ({
    userId: null,
    currentAnalysis: null,
    character: { level: 1, xp: 0, totalXpEarned: 0, profile: null },
    quests: [],
    achievements: [],
    // Daily activities log: { 'YYYY-MM-DD': ['activity_id', ...] }
    dailyActivities: {},
    // Mini-game scores: { tictactoe: { lastPlayedDate, wins, todayPlayed } }
    miniGames: {},
  }))
  const [hydrated, setHydrated] = useState(false)
  const [levelUpEvent, setLevelUpEvent] = useState(null)
  const [achievementEvent, setAchievementEvent] = useState(null)

  // Hydrate from LocalStorage on mount
  useEffect(() => {
    const data = loadUserData()
    setState(data)
    setHydrated(true)
  }, [])

  // Persist to LocalStorage on every state change (after hydration)
  useEffect(() => {
    if (hydrated) saveUserData(state)
  }, [state, hydrated])

  // Set analysis result + initial character
  const setAnalysis = useCallback((analysis) => {
    setState(prev => {
      const isNewProfile = prev.character.profile !== analysis.profile
      let character = prev.character

      // Start fresh character if profile changes OR first time
      if (isNewProfile || prev.character.totalXpEarned === 0) {
        const initialXP = calculateInitialXP(analysis.topsis_score)
        character = {
          level: getLevelFromXP(initialXP),
          xp: initialXP,
          totalXpEarned: initialXP,
          profile: analysis.profile,
        }
      } else {
        character = { ...character, profile: analysis.profile }
      }

      return {
        ...prev,
        currentAnalysis: analysis,
        character,
      }
    })
  }, [])

  // Add quests from backend
  const setQuests = useCallback((newQuests) => {
    setState(prev => {
      // Keep completed quests, replace available ones
      const completed = prev.quests.filter(q => q.status === 'completed')
      const completedIds = new Set(completed.map(q => q.id))
      const fresh = newQuests.filter(q => !completedIds.has(q.id))
      return { ...prev, quests: [...completed, ...fresh] }
    })
  }, [])

  // Complete a quest → add XP, update status, check achievements/level up
  const completeQuest = useCallback((questId, xpEarned) => {
    setState(prev => {
      const updatedQuests = prev.quests.map(q =>
        q.id === questId
          ? { ...q, status: 'completed', completedAt: new Date().toISOString() }
          : q
      )

      const oldXP = prev.character.totalXpEarned
      let newTotalXP = oldXP + xpEarned

      // Check achievements (may grant bonus XP)
      const completedQuests = updatedQuests.filter(q => q.status === 'completed')
      const tempLevel = getLevelFromXP(newTotalXP)
      const newlyUnlocked = checkUnlockedAchievements({
        completedQuests,
        level: tempLevel,
        achievements: prev.achievements,
      })

      const bonusXP = newlyUnlocked.reduce((sum, a) => sum + (a.xpBonus || 0), 0)
      newTotalXP += bonusXP

      const newLevel = getLevelFromXP(newTotalXP)
      const leveledUp = didLevelUp(oldXP, newTotalXP)

      if (leveledUp) {
        setLevelUpEvent({
          fromLevel: prev.character.level,
          toLevel: newLevel,
          timestamp: Date.now(),
        })
      }

      if (newlyUnlocked.length > 0) {
        setAchievementEvent({
          achievements: newlyUnlocked,
          timestamp: Date.now(),
        })
      }

      return {
        ...prev,
        quests: updatedQuests,
        character: {
          ...prev.character,
          level: newLevel,
          xp: newTotalXP,
          totalXpEarned: newTotalXP,
        },
        achievements: [...prev.achievements, ...newlyUnlocked],
      }
    })
  }, [])

  // Generic XP grant — used by mini-games and activities
  const addXP = useCallback((amount, reason = '') => {
    setState(prev => {
      const oldXP = prev.character.totalXpEarned
      const newTotalXP = oldXP + amount
      const newLevel = getLevelFromXP(newTotalXP)
      const leveledUp = didLevelUp(oldXP, newTotalXP)

      if (leveledUp) {
        setLevelUpEvent({
          fromLevel: prev.character.level,
          toLevel: newLevel,
          timestamp: Date.now(),
          reason,
        })
      }

      return {
        ...prev,
        character: {
          ...prev.character,
          level: newLevel,
          xp: newTotalXP,
          totalXpEarned: newTotalXP,
        },
      }
    })
  }, [])

  // Log a daily activity — returns true if newly logged, false if already done today
  const logDailyActivity = useCallback((activityId, xpReward) => {
    const today = new Date().toISOString().slice(0, 10)
    let alreadyDone = false

    setState(prev => {
      const prevDaily = prev.dailyActivities || {}
      const todayLog = prevDaily[today] || []
      if (todayLog.includes(activityId)) {
        alreadyDone = true
        return prev
      }
      const oldXP = prev.character.totalXpEarned
      const newTotalXP = oldXP + xpReward
      const newLevel = getLevelFromXP(newTotalXP)
      const leveledUp = didLevelUp(oldXP, newTotalXP)

      if (leveledUp) {
        setLevelUpEvent({
          fromLevel: prev.character.level,
          toLevel: newLevel,
          timestamp: Date.now(),
        })
      }

      return {
        ...prev,
        dailyActivities: {
          ...prevDaily,
          [today]: [...todayLog, activityId],
        },
        character: {
          ...prev.character,
          level: newLevel,
          xp: newTotalXP,
          totalXpEarned: newTotalXP,
        },
      }
    })
    return !alreadyDone
  }, [])

  // Record mini-game result (once per day)
  const recordMiniGame = useCallback((gameId, result, xpReward) => {
    const today = new Date().toISOString().slice(0, 10)
    setState(prev => {
      const prevGames = prev.miniGames || {}
      const gameState = prevGames[gameId] || { wins: 0, losses: 0, draws: 0, lastPlayedDate: null }
      const alreadyPlayedToday = gameState.lastPlayedDate === today
      if (alreadyPlayedToday) return prev

      const oldXP = prev.character.totalXpEarned
      const newTotalXP = oldXP + xpReward
      const newLevel = getLevelFromXP(newTotalXP)
      const leveledUp = didLevelUp(oldXP, newTotalXP)

      if (leveledUp) {
        setLevelUpEvent({
          fromLevel: prev.character.level,
          toLevel: newLevel,
          timestamp: Date.now(),
        })
      }

      return {
        ...prev,
        miniGames: {
          ...prevGames,
          [gameId]: {
            wins:   gameState.wins   + (result === 'win'  ? 1 : 0),
            losses: gameState.losses + (result === 'lose' ? 1 : 0),
            draws:  gameState.draws  + (result === 'draw' ? 1 : 0),
            lastPlayedDate: today,
            lastResult: result,
          },
        },
        character: {
          ...prev.character,
          level: newLevel,
          xp: newTotalXP,
          totalXpEarned: newTotalXP,
        },
      }
    })
  }, [])

  // Helpers for views to check "today" state
  const todayKey = new Date().toISOString().slice(0, 10)
  const todayActivities = (state.dailyActivities || {})[todayKey] || []

  const resetAll = useCallback(() => {
    const fresh = resetUserData()
    setState(fresh)
    setLevelUpEvent(null)
    setAchievementEvent(null)
  }, [])

  const clearLevelUpEvent = useCallback(() => setLevelUpEvent(null), [])
  const clearAchievementEvent = useCallback(() => setAchievementEvent(null), [])

  // Derived values
  const progress = getProgressInLevel(state.character.totalXpEarned)
  const theme = resolveTheme(state.character.profile, progress.tier)

  const value = {
    ...state,
    hydrated,
    progress,
    theme,
    levelUpEvent,
    achievementEvent,
    todayKey,
    todayActivities,
    setAnalysis,
    setQuests,
    completeQuest,
    addXP,
    logDailyActivity,
    recordMiniGame,
    resetAll,
    clearLevelUpEvent,
    clearAchievementEvent,
  }

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}

export function useUser() {
  const ctx = useContext(UserContext)
  if (!ctx) throw new Error('useUser must be used within UserProvider')
  return ctx
}
