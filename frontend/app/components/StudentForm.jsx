'use client'

import { useState } from 'react'
import {
  BookOpen, CalendarX, ShieldCheck, ShieldWarning,
  UsersThree, Sparkle, Check, ArrowRight,
} from '@phosphor-icons/react'

const STUDY_TIME_OPTIONS = [
  { value: '1', label: '< 2 hours',    description: 'minimal study time per week' },
  { value: '2', label: '2 – 5 hours',  description: 'light study habit' },
  { value: '3', label: '5 – 10 hours', description: 'moderate to strong' },
  { value: '4', label: '10+ hours',    description: 'dedicated study schedule' },
]

const ALC_OPTIONS = [
  { value: '1', label: 'Very low' },
  { value: '2', label: 'Low' },
  { value: '3', label: 'Moderate' },
  { value: '4', label: 'High' },
  { value: '5', label: 'Very high' },
]

export default function StudentForm({ onSubmit, loading }) {
  const [data, setData] = useState({
    studytime:  '2',
    absences:   4,
    dalc:       '1',
    walc:       '2',
    famsup:     '0',
    activities: '0',
  })

  function update(key, value) {
    setData(prev => ({ ...prev, [key]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit(data)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Study time — visual chip group */}
      <Field
        icon={<BookOpen size={16} weight="duotone" />}
        label="Study time per week"
      >
        <div className="grid grid-cols-2 gap-2">
          {STUDY_TIME_OPTIONS.map(opt => (
            <ChipOption
              key={opt.value}
              selected={data.studytime === opt.value}
              onClick={() => update('studytime', opt.value)}
            >
              <span className="text-sm font-medium">{opt.label}</span>
              <span className="text-[10px] text-ink-400 mt-0.5">{opt.description}</span>
            </ChipOption>
          ))}
        </div>
      </Field>

      {/* Absences — slider */}
      <Field
        icon={<CalendarX size={16} weight="duotone" />}
        label="Days absent this term"
        valueDisplay={
          <span className="font-mono tabular-nums text-ink-50">
            {data.absences}<span className="text-ink-400 text-xs ml-0.5">d</span>
          </span>
        }
      >
        <input
          type="range"
          min="0" max="40" step="1"
          value={data.absences}
          onChange={(e) => update('absences', parseInt(e.target.value))}
          className="w-full accent-current"
          style={{ accentColor: 'oklch(0.72 0.15 220)' }}
        />
        <div className="flex justify-between text-[10px] font-mono text-ink-500 mt-1">
          <span>0</span><span>10</span><span>20</span><span>30</span><span>40+</span>
        </div>
      </Field>

      {/* Alcohol — paired segmented */}
      <div className="grid grid-cols-2 gap-4">
        <Field
          icon={<ShieldCheck size={16} weight="duotone" />}
          label="School-day alcohol"
        >
          <SegmentedScale options={ALC_OPTIONS} value={data.dalc} onChange={v => update('dalc', v)} />
        </Field>
        <Field
          icon={<ShieldWarning size={16} weight="duotone" />}
          label="Weekend alcohol"
        >
          <SegmentedScale options={ALC_OPTIONS} value={data.walc} onChange={v => update('walc', v)} />
        </Field>
      </div>

      {/* Family + Activities — toggle cards */}
      <div className="grid grid-cols-2 gap-3">
        <ToggleCard
          icon={<UsersThree size={18} weight="duotone" />}
          label="Family support"
          description="Family encourages your studies"
          enabled={data.famsup === '1'}
          onChange={v => update('famsup', v ? '1' : '0')}
        />
        <ToggleCard
          icon={<Sparkle size={18} weight="duotone" />}
          label="Extracurricular"
          description="Active in clubs or activities"
          enabled={data.activities === '1'}
          onChange={v => update('activities', v ? '1' : '0')}
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-full font-semibold text-sm text-ink-900 bg-cyan disabled:opacity-50 transition-opacity"
      >
        {loading ? 'Analyzing…' : (
          <>
            Generate My Quests
            <ArrowRight size={16} weight="bold" />
          </>
        )}
      </button>
    </form>
  )
}

function Field({ icon, label, valueDisplay, children }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <span className="text-ink-300">{icon}</span>
          <span className="text-[11px] font-mono uppercase tracking-wider text-ink-300">
            {label}
          </span>
        </div>
        {valueDisplay && <div className="text-sm">{valueDisplay}</div>}
      </div>
      {children}
    </div>
  )
}

function ChipOption({ selected, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex flex-col items-start px-3 py-2.5 rounded-chip border text-left transition-colors duration-150
        ${selected
          ? 'border-cyan bg-cyan-deep/20 text-ink-50'
          : 'border-ink-700 bg-ink-900 text-ink-200 hover:border-ink-500'}`}
    >
      {children}
    </button>
  )
}

function SegmentedScale({ options, value, onChange }) {
  return (
    <div className="flex bg-ink-900 border border-ink-700 rounded-input p-0.5 gap-0.5">
      {options.map(opt => {
        const isActive = value === opt.value
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            title={opt.label}
            className={`flex-1 py-1.5 text-[10px] font-mono uppercase rounded-sm transition-colors duration-150
              ${isActive
                ? 'bg-cyan text-ink-900 font-semibold'
                : 'text-ink-400 hover:text-ink-200'}`}
          >
            {opt.value}
          </button>
        )
      })}
    </div>
  )
}

function ToggleCard({ icon, label, description, enabled, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!enabled)}
      className={`relative text-left p-3.5 rounded-chip border transition-colors duration-150
        ${enabled
          ? 'border-cyan bg-cyan-deep/20'
          : 'border-ink-700 bg-ink-900 hover:border-ink-500'}`}
    >
      <div className="flex items-start justify-between mb-1">
        <span className={enabled ? 'text-cyan' : 'text-ink-400'}>{icon}</span>
        <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors
          ${enabled ? 'border-cyan bg-cyan' : 'border-ink-600'}`}>
          {enabled && <Check size={10} weight="bold" className="text-ink-900" />}
        </div>
      </div>
      <p className="text-sm font-medium text-ink-50">{label}</p>
      <p className="text-[11px] text-ink-400 leading-snug mt-0.5">{description}</p>
    </button>
  )
}
