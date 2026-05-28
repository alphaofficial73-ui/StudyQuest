'use client'

import { useEffect, useState } from 'react'
import { Reload, Notification } from 'pixelarticons/react'
import { API_BASE_URL } from '../config/api'

const API = API_BASE_URL

export default function BackendStatusBanner() {
  const [online, setOnline] = useState(true)
  const [checking, setChecking] = useState(false)

  useEffect(() => {
    let cancelled = false
    async function check() {
      try {
        const r = await fetch(`${API}/api/health`, { cache: 'no-store' })
        if (!cancelled) setOnline(r.ok)
      } catch {
        if (!cancelled) setOnline(false)
      }
    }
    check()
    const interval = setInterval(check, 5000)
    return () => { cancelled = true; clearInterval(interval) }
  }, [])

  async function retry() {
    setChecking(true)
    try {
      const r = await fetch(`${API}/api/health`, { cache: 'no-store' })
      setOnline(r.ok)
    } catch {
      setOnline(false)
    } finally {
      setChecking(false)
    }
  }

  if (online) return null

  return (
    <div
      role="alert"
      aria-live="polite"
      className="sticky top-0 z-50 bg-rose border-b-[3px] border-ink-900 shadow-pixel"
    >
      <div className="max-w-7xl mx-auto px-5 py-2 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="animate-pixel-blink">⚠</span>
          <p className="font-pixel text-base text-ink-900">
            <span className="font-title text-xs uppercase">Backend offline.</span>
            <span className="ml-2 hidden sm:inline">
              Jalankan: <code className="font-mono bg-ink-900 text-parchment-50 px-1.5 py-0.5">python main.py</code>
            </span>
          </p>
        </div>
        <button
          onClick={retry}
          disabled={checking}
          className="pixel-press flex items-center gap-1 px-2.5 py-1 bg-parchment-50 border-2 border-ink-900 font-title text-[10px] uppercase tracking-wider text-ink-900 disabled:opacity-50"
        >
          <Reload className="w-3 h-3" />
          {checking ? 'Cek…' : 'Retry'}
        </button>
      </div>
    </div>
  )
}
