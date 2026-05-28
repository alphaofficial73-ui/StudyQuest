'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Warning, ArrowsClockwise, ArrowCounterClockwise, GameController } from '@phosphor-icons/react'
import { useUser } from '../../contexts/UserContext'
import { apiUrl } from '../../config/api'
import StudentForm from '../StudentForm'
import CharacterCard from '../Character/CharacterCard'
import QuestBoard from '../Quest/QuestBoard'
import AchievementGallery from '../Achievement/AchievementGallery'

export default function AnalyzeSection() {
  const { currentAnalysis, character, setAnalysis, setQuests, resetAll } = useUser()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)

  async function handleAnalyze(studentData) {
    setLoading(true)
    setError('')
    try {
      const r1 = await fetch(apiUrl('/api/analyze'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studytime: parseInt(studentData.studytime),
          absences: parseInt(studentData.absences),
          dalc: parseInt(studentData.dalc),
          walc: parseInt(studentData.walc),
          famsup: parseInt(studentData.famsup),
          activities: parseInt(studentData.activities),
        }),
      })
      if (!r1.ok) throw new Error('Analysis failed')
      const analysis = await r1.json()
      setAnalysis(analysis)

      if (analysis.recommendations?.length > 0) {
        const r2 = await fetch(apiUrl('/api/quests/generate'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            recommendations: analysis.recommendations,
            student_profile: analysis.profile,
          }),
        })
        if (r2.ok) {
          const q = await r2.json()
          setQuests(q.quests)
        }
      } else {
        setQuests([])
      }
      setShowForm(false)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const showFormView = !currentAnalysis || showForm

  return (
    <section id="analyze" className="py-16 border-b border-ink-800">
      <div className="max-w-7xl mx-auto px-5">
        <SectionHeader
          eyebrow="03"
          title="Analyze Yourself"
          description="Masukkan profil perilaku belajarmu. Sistem akan map ke salah satu dari 4 archetype dan generate 3 quest personal sesuai gap utama."
        />

        <AnimatePresence mode="wait">
          {showFormView ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              <div className="bg-ink-900 border border-ink-800 rounded-card p-6">
                <h3 className="text-base font-semibold text-ink-50 mb-1">Student profile inputs</h3>
                <p className="text-xs text-ink-400 mb-5">6 variables · same as DSS criteria</p>
                <StudentForm onSubmit={handleAnalyze} loading={loading} />
                {error && (
                  <div className="mt-4 flex items-start gap-2 bg-coral-deep/15 border border-coral/30 rounded-chip px-3 py-2.5">
                    <Warning size={14} weight="fill" className="text-coral flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-coral">{error}</p>
                  </div>
                )}
                {currentAnalysis && (
                  <button
                    onClick={() => setShowForm(false)}
                    className="mt-4 text-xs text-ink-400 hover:text-ink-100 font-mono"
                  >
                    ← Back to dashboard
                  </button>
                )}
              </div>

              <div className="bg-ink-900 border border-ink-800 rounded-card p-6 space-y-4">
                <h3 className="text-base font-semibold text-ink-50">How the analysis works</h3>
                <Step n="1" title="Min-Max Normalization">
                  Setiap input dinormalisasi ke skala 0–1 menggunakan theoretical range tiap variabel.
                </Step>
                <Step n="2" title="AHP Weighting">
                  Setiap variabel dikalikan bobot AHP — absences punya bobot tertinggi (23.26%).
                </Step>
                <Step n="3" title="TOPSIS Scoring">
                  Hitung jarak ke ideal positif (best-case) dan ideal negatif (worst-case). Skor = D⁻ / (D⁺ + D⁻).
                </Step>
                <Step n="4" title="Decision Tree Classification">
                  Klasifikasi ke Rendah / Sedang / Tinggi berdasarkan threshold yang sudah di-derive.
                </Step>
                <Step n="5" title="Gap-Based Recommendations">
                  Untuk tiap kriteria, hitung gap ke threshold × bobot AHP. Top 3 jadi quest.
                </Step>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              {/* Action bar */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <GameController size={18} weight="duotone" className="text-cyan" />
                  <span className="text-sm font-semibold text-ink-100">Active session · {character.profile}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowForm(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-ink-900 border border-ink-700 hover:border-ink-500 text-xs text-ink-200 font-mono"
                  >
                    <ArrowsClockwise size={12} weight="bold" /> Re-analyze
                  </button>
                  <button
                    onClick={() => { if (confirm('Reset all progress?')) resetAll() }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-ink-900 border border-coral/40 hover:bg-coral-deep/20 text-xs text-coral font-mono"
                  >
                    <ArrowCounterClockwise size={12} weight="bold" /> Reset
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-4">
                  <CharacterCard />
                </div>
                <div className="lg:col-span-8 space-y-8">
                  <QuestBoard />
                  <AchievementGallery />
                  <FullRecommendationsList />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

function FullRecommendationsList() {
  const { currentAnalysis, theme, quests } = useUser()
  if (!currentAnalysis) return null
  const recs = currentAnalysis.recommendations || []

  return (
    <section>
      <h3 className="text-base font-semibold text-ink-100 mb-2">All Recommendations</h3>
      <p className="text-xs text-ink-400 mb-3">Top 3 become active quests · remaining are backlog.</p>
      {recs.length === 0 ? (
        <div className="rounded-card border border-emerald/30 bg-emerald-deep/10 px-4 py-3">
          <p className="text-sm text-emerald">All indicators optimal. No interventions required.</p>
        </div>
      ) : (
        <ul className="divide-y divide-ink-800 border-y border-ink-800">
          {recs.map(rec => {
            const clean = rec.label.replace(/^[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]+\s*/u, '')
            const isQuest = rec.priority <= 3
            return (
              <li key={rec.priority} className="flex items-center gap-3 py-2.5">
                <span className="font-mono text-xs text-ink-500 tabular-nums w-6">{String(rec.priority).padStart(2, '0')}</span>
                <span className="flex-1 text-sm text-ink-100">{clean}</span>
                {isQuest ? (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase" style={{ background: `${theme.accentHex}25`, color: theme.accentHex }}>Quest</span>
                ) : (
                  <span className="text-[10px] font-mono uppercase text-ink-500">Backlog</span>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

function Step({ n, title, children }) {
  return (
    <div className="flex gap-3">
      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-deep/30 border border-cyan/40 flex items-center justify-center">
        <span className="text-[10px] font-mono font-semibold text-cyan tabular-nums">{n}</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-ink-100">{title}</p>
        <p className="text-xs text-ink-400 leading-relaxed mt-0.5">{children}</p>
      </div>
    </div>
  )
}

function SectionHeader({ eyebrow, title, description }) {
  return (
    <div className="mb-8 max-w-3xl">
      <div className="flex items-center gap-3 mb-2">
        <span className="font-mono text-[11px] tabular-nums text-cyan">{eyebrow}</span>
        <div className="h-px bg-ink-700 flex-1 max-w-[60px]" />
      </div>
      <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink-50">{title}</h2>
      <p className="text-sm text-ink-400 mt-2 leading-relaxed">{description}</p>
    </div>
  )
}
