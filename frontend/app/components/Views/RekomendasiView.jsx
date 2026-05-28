'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Calendar, BookOpen, Shield, Heart, Star, Clipboard, ClipboardNote, Check, ArrowRight, Clock, Upload,
} from 'pixelarticons/react'
import { useUser } from '../../contexts/UserContext'
import { apiUrl } from '../../config/api'
import PixelCard from '../Pixel/PixelCard'
import PixelButton from '../Pixel/PixelButton'
import PixelBadge from '../Pixel/PixelBadge'
import PixelDialog from '../Pixel/PixelDialog'

// Map quest feature → icon + plain-language action
const REC_META = {
  absences:   { icon: Calendar,   tone: 'sky',    action: 'Datang ke kampus secara konsisten' },
  studytime:  { icon: BookOpen,   tone: 'leaf',   action: 'Tingkatkan jam belajar terstruktur' },
  Dalc:       { icon: Shield,     tone: 'rose',   action: 'Kurangi distraksi di hari sekolah' },
  Walc:       { icon: Shield,     tone: 'rose',   action: 'Kurangi distraksi di akhir pekan' },
  activities: { icon: Star,       tone: 'gold',   action: 'Aktif di kegiatan ekstrakurikuler' },
  famsup:     { icon: Heart,      tone: 'violet', action: 'Komunikasi dengan keluarga soal studi' },
}

export default function RekomendasiView() {
  const { quests, currentAnalysis } = useUser()
  const [selected, setSelected] = useState(null)

  if (!currentAnalysis) {
    return (
      <PixelCard tone="parchment" size="lg" className="text-center max-w-xl mx-auto">
        <ClipboardNote className="w-12 h-12 mx-auto text-ink-400 mb-2" />
        <p className="font-pixel text-base text-ink-700">
          Belum ada rekomendasi. Isi <strong>Daily Log</strong> dulu untuk dapat rekomendasi personal dari sistem DSS.
        </p>
      </PixelCard>
    )
  }

  const active = quests.filter(q => q.status !== 'completed')
  const done = quests.filter(q => q.status === 'completed')

  return (
    <div className="space-y-6">
      <div>
        <PixelBadge tone="sky" size="sm">DSS OUTPUT</PixelBadge>
        <h1 className="font-title text-base text-ink-900 mt-3 mb-1 leading-relaxed">
          Rekomendasi untukmu
        </h1>
        <p className="font-pixel text-base text-ink-700 max-w-2xl leading-relaxed">
          Hasil analisis sistem berdasarkan input terakhirmu. Sistem mendeteksi {currentAnalysis.total_recommendations} area
          yang perlu diperbaiki, dan memilih top {Math.min(3, quests.length)} sebagai rekomendasi prioritas.
        </p>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <PixelCard tone="parchment" size="sm">
          <p className="font-title text-[9px] uppercase text-ink-700 mb-1">Profile</p>
          <p className="font-pixel text-base text-ink-900 leading-tight">{currentAnalysis.profile}</p>
        </PixelCard>
        <PixelCard tone="parchment" size="sm">
          <p className="font-title text-[9px] uppercase text-ink-700 mb-1">Kategori Performa</p>
          <p className="font-pixel text-base text-ink-900 leading-tight">{currentAnalysis.performance_category}</p>
        </PixelCard>
        <PixelCard tone="parchment" size="sm">
          <p className="font-title text-[9px] uppercase text-ink-700 mb-1">Skor TOPSIS</p>
          <p className="font-mono text-xl tabular-nums text-ink-900 leading-none">{currentAnalysis.topsis_score.toFixed(3)}</p>
        </PixelCard>
      </div>

      {/* Priority recommendations */}
      <section>
        <h2 className="font-title text-xs uppercase text-ink-800 tracking-wider mb-3">
          Rekomendasi Prioritas
        </h2>

        {active.length === 0 && done.length === 0 ? (
          <PixelCard tone="leaf" size="md" className="text-center">
            <p className="font-pixel text-base text-ink-900">
              ✓ Semua indikator sudah optimal. Pertahankan!
            </p>
          </PixelCard>
        ) : (
          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {[...active, ...done].map((rec, i) => (
                <RecommendationRow
                  key={rec.id}
                  rec={rec}
                  index={i}
                  onOpen={() => setSelected(rec)}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </section>

      {/* Full backlog list */}
      <section>
        <h2 className="font-title text-xs uppercase text-ink-800 tracking-wider mb-2">
          Semua Temuan Sistem
        </h2>
        <PixelCard tone="parchment" size="md">
          <ul className="divide-y-2 divide-dashed divide-ink-300">
            {currentAnalysis.recommendations.map(rec => {
              const cleanLabel = rec.label.replace(/^[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]+\s*/u, '')
              const isPriority = rec.priority <= 3
              return (
                <li key={rec.priority} className="flex items-center gap-3 py-2.5">
                  <span className="font-mono text-base text-ink-500 tabular-nums w-7 leading-none">
                    {String(rec.priority).padStart(2, '0')}
                  </span>
                  <span className="flex-1 font-pixel text-base text-ink-900">{cleanLabel}</span>
                  {isPriority ? (
                    <PixelBadge tone="gold" size="sm">PRIORITAS</PixelBadge>
                  ) : (
                    <PixelBadge tone="parchment" size="sm">BACKLOG</PixelBadge>
                  )}
                </li>
              )
            })}
          </ul>
        </PixelCard>
      </section>

      <PixelDialog
        open={!!selected}
        onClose={() => setSelected(null)}
        title="Detail Rekomendasi"
      >
        {selected && <DetailForm rec={selected} onDone={() => setSelected(null)} />}
      </PixelDialog>
    </div>
  )
}

function RecommendationRow({ rec, index, onOpen }) {
  const meta = REC_META[rec.feature] || { icon: ClipboardNote, tone: 'parchment', action: rec.objective }
  const Icon = meta.icon
  const isDone = rec.status === 'completed'
  const cleanTitle = rec.title.replace(/^[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]+\s*/u, '')

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2, delay: index * 0.04 }}
    >
      <PixelCard tone={isDone ? 'leaf' : meta.tone} size="md">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 bg-parchment-50 border-2 border-ink-900 flex items-center justify-center">
            <Icon className="w-6 h-6 text-ink-900" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <PixelBadge tone="dark" size="sm">#{rec.priority}</PixelBadge>
              {isDone ? (
                <PixelBadge tone="leaf" size="sm"><Check className="w-2.5 h-2.5" /> Selesai</PixelBadge>
              ) : (
                <PixelBadge tone="gold" size="sm">+{rec.xp_reward} XP</PixelBadge>
              )}
            </div>

            <h3 className="font-title text-[11px] uppercase text-ink-900 leading-tight mb-1.5">
              {cleanTitle}
            </h3>

            <p className="font-pixel text-base text-ink-800 leading-snug mb-2">
              <strong className="text-ink-900">Tindakan:</strong> {rec.objective}
            </p>

            <p className="font-pixel text-sm text-ink-700 leading-snug border-t border-dashed border-ink-400 pt-2">
              {rec.description}
            </p>

            {!isDone && (
              <div className="mt-3 flex items-center gap-3">
                <PixelButton variant="primary" size="sm" onClick={onOpen}>
                  Tandai Selesai →
                </PixelButton>
                <span className="font-mono text-sm text-ink-600">
                  <Clock className="inline w-3 h-3 mr-1" />
                  {rec.deadline_days} hari
                </span>
              </div>
            )}
          </div>
        </div>
      </PixelCard>
    </motion.div>
  )
}

function DetailForm({ rec, onDone }) {
  const { completeQuest } = useUser()
  const [desc, setDesc] = useState('')
  const [file, setFile] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const needsFile = rec.evidence_type === 'photo' || rec.evidence_type === 'screenshot'

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (desc.trim().length < 10) {
      setError('Tulis minimal 10 karakter tentang apa yang sudah kamu lakukan.')
      return
    }
    if (needsFile && !file) {
      setError(`Lampirkan ${rec.evidence_type === 'photo' ? 'foto' : 'screenshot'} sebagai bukti.`)
      return
    }
    setSubmitting(true)
    try {
      const fd = new FormData()
      fd.append('description', desc)
      if (file) fd.append('evidence', file)

      const r = await fetch(apiUrl(`/api/quests/${rec.id}/submit`), {
        method: 'POST',
        body: fd,
      })
      const data = await r.json()
      if (!data.success) {
        setError(data.message || 'Submission gagal.')
        setSubmitting(false)
        return
      }
      completeQuest(rec.id, data.xp_earned)
      onDone?.()
    } catch (err) {
      setError('Network error: ' + err.message)
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <p className="font-title text-[10px] uppercase text-ink-700 mb-1">Tindakan</p>
        <p className="font-pixel text-base text-ink-900">{rec.objective}</p>
      </div>

      <p className="font-pixel text-sm text-ink-700 leading-relaxed bg-parchment-100 border-2 border-ink-700 p-3">
        {rec.description}
      </p>

      <div>
        <label htmlFor={`desc-${rec.id}`} className="block font-title text-[10px] uppercase text-ink-800 mb-1.5">
          Apa yang sudah kamu lakukan?
        </label>
        <textarea
          id={`desc-${rec.id}`}
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          rows={3}
          spellCheck={false}
          placeholder="Ceritakan progressmu untuk rekomendasi ini..."
          className="w-full bg-parchment-100 border-[3px] border-ink-900 px-3 py-2 font-pixel text-base text-ink-900 placeholder:text-ink-400 focus:outline-none focus:border-sky-deep"
        />
      </div>

      {needsFile && (
        <div>
          <label className="block font-title text-[10px] uppercase text-ink-800 mb-1.5">
            Upload {rec.evidence_type === 'photo' ? 'Foto' : 'Screenshot'} Bukti
          </label>
          <label className="flex items-center gap-2 px-3 py-2.5 bg-parchment-100 border-[3px] border-dashed border-ink-700 cursor-pointer hover:border-ink-900">
            <Upload className="w-4 h-4 text-ink-700" />
            <span className="font-pixel text-base text-ink-700 flex-1 truncate">
              {file ? file.name : 'Pilih file...'}
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files[0])}
              className="sr-only"
            />
          </label>
        </div>
      )}

      {error && (
        <div role="alert" aria-live="polite" className="bg-rose-light border-2 border-rose-deep p-2">
          <p className="font-pixel text-sm text-ink-900">⚠ {error}</p>
        </div>
      )}

      <PixelButton type="submit" variant="gold" size="md" fullWidth loading={submitting}>
        {submitting ? 'Submitting…' : `Tandai Selesai · +${rec.xp_reward} XP`}
      </PixelButton>
    </form>
  )
}
