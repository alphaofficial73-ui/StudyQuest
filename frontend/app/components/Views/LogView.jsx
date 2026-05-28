'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  BookOpen, Calendar, Heart, Star, Shield, Bell, CheckCircle, Edit,
} from 'pixelarticons/react'
import PixelCard from '../Pixel/PixelCard'
import PixelButton from '../Pixel/PixelButton'
import PixelBadge from '../Pixel/PixelBadge'
import PixelSlider from '../Pixel/PixelSlider'
import PixelToggle from '../Pixel/PixelToggle'
import PixelSegmented from '../Pixel/PixelSegmented'
import { useUser } from '../../contexts/UserContext'
import { apiUrl } from '../../config/api'

const ICONS = {
  'book-open':    BookOpen,
  'calendar-x':   Calendar,
  'flame':        Bell,
  'heart':        Heart,
  'star':         Star,
}

export default function LogView({ onAnalyzed, onError }) {
  const { currentAnalysis } = useUser()
  const [data, setData] = useState({
    studytime:  2,
    absences:   currentAnalysis ? 4 : 2,
    dalc:       1,
    walc:       2,
    famsup:     0,
    activities: 0,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function update(key, value) {
    setData(prev => ({ ...prev, [key]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const payload = {
        studytime: Number(data.studytime),
        absences:  Number(data.absences),
        dalc:      Number(data.dalc),
        walc:      Number(data.walc),
        famsup:    Number(data.famsup),
        activities: Number(data.activities),
      }
      // Persist for Ranking view
      try { localStorage.setItem('studyquest_last_input', JSON.stringify(payload)) } catch {}

      const r = await fetch(apiUrl('/api/analyze'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!r.ok) throw new Error(`HTTP ${r.status}`)
      const analysis = await r.json()

      // Generate quests
      if (analysis.recommendations?.length > 0) {
        const q = await fetch(apiUrl('/api/quests/generate'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            recommendations: analysis.recommendations,
            student_profile: analysis.profile,
          }),
        })
        const qData = await q.json()
        onAnalyzed?.(analysis, qData.quests || [])
      } else {
        onAnalyzed?.(analysis, [])
      }
    } catch (err) {
      const msg = err.message || 'Gagal menganalisis. Backend down?'
      setError(msg)
      onError?.(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <PixelBadge tone="gold" size="sm">DAILY LOG</PixelBadge>
        <h1 className="font-title text-base text-ink-900 mt-3 mb-1 leading-relaxed">
          Update statusmu, petualang.
        </h1>
        <p className="font-pixel text-base text-ink-700 max-w-xl leading-relaxed">
          Isi 6 parameter berikut sesuai kondisi belajarmu saat ini. Sistem akan menganalisis
          dan menyiapkan quest yang fit dengan kelemahanmu.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* DAILY SECTION */}
        <PixelCard tone="sky" size="md">
          <SectionTitle icon={<Calendar />} title="Daily Stats" />

          {/* Study time */}
          <div className="mt-4">
            <PixelSegmented
              label="Jam Belajar Minggu Ini"
              ariaLabel="Pilih kategori jam belajar"
              value={String(data.studytime)}
              onChange={(v) => update('studytime', Number(v))}
              options={[
                { value: '1', label: '< 2 jam' },
                { value: '2', label: '2-5 jam' },
                { value: '3', label: '5-10 jam' },
                { value: '4', label: '> 10 jam' },
              ]}
            />
          </div>

          {/* Absences */}
          <div className="mt-5">
            <PixelSlider
              label="Total Hari Tidak Hadir"
              ariaLabel="Total hari tidak hadir semester ini"
              value={data.absences}
              onChange={(v) => update('absences', v)}
              min={0}
              max={40}
              unit="hari"
              marks={['0', '10', '20', '30', '40+']}
              tone="sky"
            />
          </div>
        </PixelCard>

        {/* WEEKLY BEHAVIOR */}
        <PixelCard tone="violet" size="md">
          <SectionTitle icon={<Shield />} title="Weekly Behavior" />

          <div className="mt-4">
            <PixelSlider
              label="Distraksi Hari Kerja"
              ariaLabel="Tingkat distraksi hari sekolah"
              value={data.dalc}
              onChange={(v) => update('dalc', v)}
              min={1}
              max={5}
              unit=""
              marks={['Min', '', '', '', 'Max']}
              tone="violet"
            />
          </div>

          <div className="mt-5">
            <PixelSlider
              label="Distraksi Weekend"
              ariaLabel="Tingkat distraksi akhir pekan"
              value={data.walc}
              onChange={(v) => update('walc', v)}
              min={1}
              max={5}
              unit=""
              marks={['Min', '', '', '', 'Max']}
              tone="rose"
            />
          </div>
        </PixelCard>

        {/* SUPPORT NETWORK */}
        <PixelCard tone="leaf" size="md" className="lg:col-span-2">
          <SectionTitle icon={<Heart />} title="Support Network" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <PixelToggle
              label="Family Buff Aktif"
              description="Keluargamu mendukung & memonitor studimu"
              checked={data.famsup === 1}
              onChange={(v) => update('famsup', v ? 1 : 0)}
              tone="leaf"
            />
            <PixelToggle
              label="Side Quests Aktif"
              description="Kamu ikut ekstrakurikuler / komunitas"
              checked={data.activities === 1}
              onChange={(v) => update('activities', v ? 1 : 0)}
              tone="gold"
            />
          </div>
        </PixelCard>

        {/* SUBMIT */}
        <div className="lg:col-span-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <PixelButton
            type="submit"
            variant="gold"
            size="lg"
            loading={loading}
            fullWidth
            className="sm:w-auto sm:px-12"
          >
            {loading ? 'Analyzing…' : 'Generate Analysis →'}
          </PixelButton>
          <div className="font-pixel text-sm text-ink-600 leading-snug flex-1">
            Klik untuk run TOPSIS + Decision Tree analysis dan generate questmu.
          </div>
        </div>

        {error && (
          <PixelCard tone="rose" size="sm" className="lg:col-span-2" role="alert" aria-live="polite">
            <p className="font-pixel text-sm text-ink-900">⚠ {error}</p>
          </PixelCard>
        )}
      </form>
    </div>
  )
}

function SectionTitle({ icon, title }) {
  return (
    <div className="flex items-center gap-2 text-ink-900">
      <span className="w-4 h-4">{icon}</span>
      <h2 className="font-title text-xs uppercase tracking-wider">{title}</h2>
    </div>
  )
}
