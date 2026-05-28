'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  X, Camera, ImageSquare, PencilSimpleLine, UploadSimple,
  Lightning, Clock, CheckCircle, Warning,
} from '@phosphor-icons/react'
import { useUser } from '../../contexts/UserContext'
import { apiUrl } from '../../config/api'

const EVIDENCE_META = {
  photo:       { icon: Camera, label: 'Upload a photo', needsFile: true },
  screenshot:  { icon: ImageSquare, label: 'Upload a screenshot', needsFile: true },
  self_report: { icon: PencilSimpleLine, label: 'Write a self-report', needsFile: false },
  text:        { icon: PencilSimpleLine, label: 'Write description', needsFile: false },
}

export default function QuestModal({ quest, onClose }) {
  const { theme, completeQuest } = useUser()
  const [description, setDescription] = useState('')
  const [file, setFile] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  if (!quest) return null

  const evidence = EVIDENCE_META[quest.evidence_type] || EVIDENCE_META.text
  const EvIcon = evidence.icon
  const accent = theme.accentHex

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (description.trim().length < 10) {
      setError('Describe your progress in at least 10 characters.')
      return
    }
    if (evidence.needsFile && !file) {
      setError(`Please attach a ${quest.evidence_type === 'photo' ? 'photo' : 'screenshot'}.`)
      return
    }

    setSubmitting(true)
    try {
      const fd = new FormData()
      fd.append('description', description)
      if (file) fd.append('evidence', file)

      const res = await fetch(apiUrl(`/api/quests/${quest.id}/submit`), {
        method: 'POST',
        body: fd,
      })
      const data = await res.json()

      if (!data.success) {
        setError(data.message || 'Submission failed.')
        setSubmitting(false)
        return
      }

      completeQuest(quest.id, data.xp_earned)
      onClose()
    } catch (err) {
      setError('Network error: ' + err.message)
      setSubmitting(false)
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        onClick={onClose}
        className="fixed inset-0 z-40 bg-ink-950/80 backdrop-blur-sm flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 8 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 8 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-lg bg-ink-850 border border-ink-700 rounded-card shadow-card max-h-[90vh] overflow-y-auto"
        >
          {/* Banner header */}
          <div
            className="relative h-20 border-b border-ink-700 overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${theme.accentDeep}50 0%, ${accent}20 100%)`,
            }}
          >
            <div className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `linear-gradient(${accent} 1px, transparent 1px), linear-gradient(90deg, ${accent} 1px, transparent 1px)`,
                backgroundSize: '20px 20px',
              }}
            />
            <button
              onClick={onClose}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-ink-900/80 border border-ink-700 text-ink-300 hover:text-ink-50 hover:bg-ink-900 flex items-center justify-center"
              aria-label="Close"
            >
              <X size={14} weight="bold" />
            </button>
            <div className="absolute bottom-3 left-5 right-16">
              <p className="text-[10px] font-mono uppercase tracking-wider text-ink-200">
                Mission · Priority #{quest.priority}
              </p>
              <h2 className="text-xl font-semibold text-ink-50 leading-tight mt-0.5">
                {quest.title.replace(/^[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]+\s*/u, '')}
              </h2>
            </div>
          </div>

          <div className="p-5 space-y-5">
            {/* Objective + meta */}
            <div>
              <p className="text-[10px] font-mono uppercase tracking-wider text-ink-400 mb-1">Objective</p>
              <p className="text-base font-medium text-ink-100">{quest.objective}</p>
            </div>

            {/* Meta chips */}
            <div className="flex flex-wrap gap-2">
              <Chip icon={<Lightning size={12} weight="fill" color={accent} />} label={`+${quest.xp_reward} XP`} accent={accent} />
              <Chip icon={<Clock size={12} weight="duotone" />} label={`${quest.deadline_days} days`} />
              <Chip icon={<EvIcon size={12} weight="duotone" />} label={evidence.label.replace('Upload a ', '').replace('Write ', '')} />
            </div>

            {/* Description */}
            <div className="bg-ink-900 border border-ink-700 rounded-chip p-3.5">
              <p className="text-sm text-ink-300 leading-relaxed">{quest.description}</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-ink-300 mb-1.5">
                  Your progress
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  placeholder="What did you do to complete this quest?"
                  className="w-full bg-ink-900 border border-ink-700 rounded-input px-3 py-2.5 text-sm text-ink-100 placeholder:text-ink-500 focus:outline-none focus:border-ink-400 transition-colors"
                />
              </div>

              {evidence.needsFile && (
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-ink-300 mb-1.5">
                    {evidence.label}
                  </label>
                  <label className="flex items-center gap-3 px-3 py-2.5 bg-ink-900 border border-dashed border-ink-700 rounded-input cursor-pointer hover:border-ink-500 transition-colors">
                    <UploadSimple size={18} weight="duotone" className="text-ink-300" />
                    <span className="text-sm text-ink-300 flex-1 truncate">
                      {file ? file.name : 'Click to attach a file'}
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
                <div className="flex items-start gap-2 bg-coral-deep/15 border border-coral/30 rounded-chip px-3 py-2.5">
                  <Warning size={14} weight="fill" className="text-coral flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-coral">{error}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full font-semibold text-sm text-ink-900 disabled:opacity-50"
                style={{ background: accent }}
              >
                {submitting ? (
                  <>Submitting...</>
                ) : (
                  <>
                    <CheckCircle size={16} weight="fill" />
                    Complete Quest · +{quest.xp_reward} XP
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

function Chip({ icon, label, accent }) {
  return (
    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-ink-900 border border-ink-700">
      {icon}
      <span className="text-[11px] font-mono tabular-nums" style={{ color: accent || undefined }}>
        {label}
      </span>
    </div>
  )
}
