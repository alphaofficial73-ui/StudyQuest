'use client'

import { useEffect, useState, useCallback } from 'react'
import { API_BASE_URL } from '../config/api'

const API = API_BASE_URL

export function useAnalytics(endpoint) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [refetchKey, setRefetchKey] = useState(0)

  const refetch = useCallback(() => setRefetchKey(k => k + 1), [])

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    fetch(`${API}${endpoint}`)
      .then(async (r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json()
      })
      .then(d => {
        if (!cancelled) {
          setData(d)
          setLoading(false)
        }
      })
      .catch(e => {
        if (!cancelled) {
          setError(e.message || 'Failed to fetch')
          setLoading(false)
        }
      })
    return () => { cancelled = true }
  }, [endpoint, refetchKey])

  return { data, loading, error, refetch }
}
