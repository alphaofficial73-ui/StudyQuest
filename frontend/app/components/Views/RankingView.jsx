'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Trophy, BookOpen, Calendar, Shield, Heart, Star, ChartBarBig,
} from 'pixelarticons/react'
import { useUser } from '../../contexts/UserContext'
import PixelCard from '../Pixel/PixelCard'
import PixelBadge from '../Pixel/PixelBadge'
import { useAnalytics } from '../../hooks/useAnalytics'
import { apiUrl } from '../../config/api'

const VAR_ICONS = {
  studytime:  BookOpen,
  absences:   Calendar,
  dalc:       Shield,
  walc:       Shield,
  famsup:     Heart,
  activities: Star,
}

export default function RankingView() {
  const { currentAnalysis } = useUser()
  const { data: overview } = useAnalytics('/api/analytics/overview')
  const [ranking, setRanking] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Auto-fetch ranking based on last analysis input.
  // We re-derive from the analysis result by using the same values that produced it.
  // Since `currentAnalysis` doesn't store the raw input, we use the localStorage `lastInput`.
  const [lastInput, setLastInput] = useState(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      const raw = localStorage.getItem('studyquest_last_input')
      if (raw) setLastInput(JSON.parse(raw))
    } catch {}
  }, [currentAnalysis])

  useEffect(() => {
    if (!lastInput) return
    setLoading(true)
    setError(null)
    fetch(apiUrl('/api/analytics/ranking'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lastInput),
    })
      .then(r => r.ok ? r.json() : Promise.reject('HTTP ' + r.status))
      .then(setRanking)
      .catch(e => setError(String(e)))
      .finally(() => setLoading(false))
  }, [lastInput])

  if (!currentAnalysis || !lastInput) {
    return (
      <PixelCard tone="parchment" size="lg" className="text-center max-w-xl mx-auto">
        <Trophy className="w-12 h-12 mx-auto text-ink-400 mb-2" />
        <p className="font-pixel text-base text-ink-700">
          Belum ada ranking. Isi <strong>Daily Log</strong> dulu untuk dianalisis,
          lalu Ranking akan menampilkan posisimu di antara 1,044 mahasiswa.
        </p>
      </PixelCard>
    )
  }

  // Compute overall position based on average outperforms_pct
  const overallPct = ranking
    ? Math.round(
        Object.values(ranking).reduce((s, v) => s + (v.outperforms_pct || 0), 0) /
        Object.keys(ranking).length
      )
    : null

  return (
    <div className="space-y-6">
      <div>
        <PixelBadge tone="gold" size="sm">RANKING</PixelBadge>
        <h1 className="font-title text-base text-ink-900 mt-3 mb-1 leading-relaxed">
          Posisimu di Tournament.
        </h1>
        <p className="font-pixel text-base text-ink-700 max-w-2xl leading-relaxed">
          Lihat di mana posisimu untuk tiap variabel di antara{' '}
          <strong>{overview?.total_students?.toLocaleString() || '1,044'}</strong> petualang lain
          di database. Persentase menunjukkan berapa banyak mahasiswa yang kamu lampaui.
        </p>
      </div>

      {/* Overall + TOPSIS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <PixelCard tone="gold" size="md">
          <div className="flex items-start gap-3">
            <Trophy className="w-8 h-8 text-ink-900 flex-shrink-0" />
            <div className="flex-1">
              <p className="font-title text-[10px] uppercase text-ink-800 mb-1">Overall Standing</p>
              <p className="font-mono text-4xl tabular-nums text-ink-900 leading-none mb-1">
                {overallPct !== null ? `${overallPct}%` : '—'}
              </p>
              <p className="font-pixel text-sm text-ink-700 leading-snug">
                Rata-rata kamu mengalahkan {overallPct}% mahasiswa di semua kriteria
              </p>
            </div>
          </div>
        </PixelCard>

        <PixelCard tone="violet" size="md">
          <div className="flex items-start gap-3">
            <ChartBarBig className="w-8 h-8 text-ink-900 flex-shrink-0" />
            <div className="flex-1">
              <p className="font-title text-[10px] uppercase text-ink-800 mb-1">TOPSIS Score</p>
              <p className="font-mono text-4xl tabular-nums text-ink-900 leading-none mb-1">
                {currentAnalysis.topsis_score.toFixed(3)}
              </p>
              <p className="font-pixel text-sm text-ink-700 leading-snug">
                Skor multi-kriteria DSS. Avg populasi: <span className="font-mono">{overview?.avg_topsis?.toFixed(3) || '—'}</span>
              </p>
            </div>
          </div>
        </PixelCard>
      </div>

      {/* Per-variable ranking */}
      <section>
        <h2 className="font-title text-xs uppercase text-ink-800 tracking-wider mb-3">
          Ranking per Variabel
        </h2>

        {loading && (
          <PixelCard tone="parchment" size="md" className="text-center">
            <p className="font-pixel text-base text-ink-600">Loading ranking…</p>
          </PixelCard>
        )}

        {error && (
          <PixelCard tone="rose" size="md">
            <p className="font-pixel text-sm text-ink-900">Failed: {error}</p>
          </PixelCard>
        )}

        {ranking && (
          <div className="space-y-3">
            {Object.entries(ranking).map(([key, v], i) => (
              <RankingRow key={key} varKey={key} info={v} index={i} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

function RankingRow({ varKey, info, index }) {
  const Icon = VAR_ICONS[varKey] || ChartBarBig
  const pct = info.outperforms_pct || 0

  // Color band by percentile
  const tone =
    pct >= 75 ? 'leaf' :
    pct >= 50 ? 'gold' :
    pct >= 25 ? 'sky'  : 'rose'

  const tier =
    pct >= 90 ? 'LEGENDARY' :
    pct >= 75 ? 'TOP TIER' :
    pct >= 50 ? 'ABOVE AVG' :
    pct >= 25 ? 'BELOW AVG' : 'NEEDS WORK'

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.2 }}
    >
      <PixelCard tone="parchment" size="md">
        <div className="flex items-start gap-3 mb-3">
          <div className="flex-shrink-0 w-10 h-10 bg-parchment-100 border-2 border-ink-900 flex items-center justify-center">
            <Icon className="w-5 h-5 text-ink-900" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-0.5">
              <h3 className="font-title text-[11px] uppercase text-ink-900 leading-tight">
                {info.label}
              </h3>
              <PixelBadge tone={tone} size="sm">{tier}</PixelBadge>
              {info.approximate && (
                <PixelBadge tone="parchment" size="sm" title="Estimasi karena variabel tidak ada di CSV output">~estimasi</PixelBadge>
              )}
            </div>
            <p className="font-pixel text-sm text-ink-700 leading-snug">{info.interpretation}</p>
          </div>
          <div className="flex-shrink-0 text-right">
            <p className="font-mono text-3xl tabular-nums text-ink-900 leading-none">{pct}%</p>
            <p className="font-mono text-sm text-ink-500 leading-none mt-1">outperform</p>
          </div>
        </div>

        {/* Bar */}
        <div className="relative h-4 bg-parchment-200 border-2 border-ink-900">
          {/* Median marker */}
          <div className="absolute top-0 bottom-0 w-px bg-ink-700 left-1/2" />
          {/* Fill */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.05 }}
            className="h-full"
            style={{
              background:
                tone === 'leaf' ? 'oklch(0.70 0.18 145)' :
                tone === 'gold' ? 'oklch(0.82 0.18 85)'  :
                tone === 'sky'  ? 'oklch(0.72 0.18 230)' : 'oklch(0.68 0.20 25)',
            }}
          >
            <div className="absolute inset-x-0 top-0 h-0.5 bg-parchment-50 opacity-50" />
          </motion.div>
        </div>

        <div className="flex justify-between mt-1 font-mono text-sm text-ink-500">
          <span>0% (terbawah)</span>
          <span>50% (median)</span>
          <span>100% (teratas)</span>
        </div>

        {/* Stats footer */}
        <div className="mt-3 pt-3 border-t-2 border-dashed border-ink-300 flex flex-wrap gap-3 font-mono text-sm text-ink-700">
          <span>Nilaimu: <strong className="text-ink-900">{info.value}{info.unit ? ` ${info.unit}` : ''}</strong></span>
          {info.population_mean !== undefined && (
            <span>Rata populasi: <strong className="text-ink-900">{info.population_mean}</strong></span>
          )}
          {info.population_median !== undefined && (
            <span>Median: <strong className="text-ink-900">{info.population_median}</strong></span>
          )}
          <span className="text-ink-500">({info.is_benefit ? 'higher = better' : 'lower = better'})</span>
        </div>
      </PixelCard>
    </motion.div>
  )
}
