// LocalStorage persistence layer untuk user data
const STORAGE_KEY = 'dss_gamification_user'

const DEFAULT_STATE = {
  userId: null,
  currentAnalysis: null,
  character: {
    level: 1,
    xp: 0,
    totalXpEarned: 0,
    profile: null,
  },
  quests: [],
  achievements: [],
  dailyActivities: {},  // { 'YYYY-MM-DD': ['activity_id', ...] }
  miniGames: {},        // { gameId: { wins, losses, draws, lastPlayedDate, lastResult } }
  lastUpdated: null,
}

function generateUserId() {
  return 'user_' + Math.random().toString(36).slice(2, 11) + Date.now().toString(36)
}

export function loadUserData() {
  if (typeof window === 'undefined') return DEFAULT_STATE

  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      const initial = { ...DEFAULT_STATE, userId: generateUserId() }
      saveUserData(initial)
      return initial
    }
    const parsed = JSON.parse(raw)
    return { ...DEFAULT_STATE, ...parsed }
  } catch (e) {
    console.error('Failed to load user data:', e)
    return { ...DEFAULT_STATE, userId: generateUserId() }
  }
}

export function saveUserData(data) {
  if (typeof window === 'undefined') return
  try {
    const payload = { ...data, lastUpdated: new Date().toISOString() }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  } catch (e) {
    console.error('Failed to save user data:', e)
  }
}

export function resetUserData() {
  if (typeof window === 'undefined') return
  const fresh = { ...DEFAULT_STATE, userId: generateUserId() }
  saveUserData(fresh)
  return fresh
}
