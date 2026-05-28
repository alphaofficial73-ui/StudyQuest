'use client'

import { motion } from 'framer-motion'
import {
  Users, ChartLineUp, Target, Brain, Database, GraduationCap,
} from '@phosphor-icons/react'
import { useAnalytics } from '../../hooks/useAnalytics'

export default function HeroSection() {
  const { data: kpis } = useAnalytics('/api/analytics/overview')
  const { data: meta } = useAnalytics('/api/analytics/methodology')

  return (
    <section className="relative pt-12 pb-16 border-b border-ink-800 overflow-hidden">
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(oklch(0.72 0.15 220) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.15 220) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-ink-700 bg-ink-900 text-[10px] font-mono uppercase tracking-wider text-ink-300">
              <Brain size={11} weight="duotone" className="text-cyan" />
              Decision Support System
            </span>
            <span className="text-[10px] font-mono uppercase tracking-wider text-ink-500">
              v0.2 · Prototype
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-ink-50 leading-[1.05] max-w-3xl">
            {meta?.title || 'Sistem Pendukung Keputusan Performa Siswa'}
          </h1>
          <p className="text-base md:text-lg text-ink-300 mt-3 max-w-2xl leading-relaxed">
            {meta?.subtitle || 'AHP + TOPSIS + Decision Tree + K-Means Clustering'}
          </p>
          <p className="text-sm text-ink-400 mt-5 max-w-2xl leading-relaxed">
            {meta?.objective || 'Loading…'}
          </p>
        </motion.div>

        {/* KPI Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mt-10">
          <KPICard icon={<Users size={16} weight="duotone" />} label="Total students" value={kpis?.total_students?.toLocaleString() || '—'} sub="UCI dataset" />
          <KPICard icon={<GraduationCap size={16} weight="duotone" />} label="Subjects" value={kpis ? `${kpis.math_count}+${kpis.portuguese_count}` : '—'} sub="Math · Portuguese" />
          <KPICard icon={<Target size={16} weight="duotone" />} label="Profile types" value={kpis?.profile_count || '—'} sub="K-Means clusters" />
          <KPICard icon={<ChartLineUp size={16} weight="duotone" />} label="AHP criteria" value={kpis?.ahp_criteria || '—'} sub="CR = 0.0023" />
          <KPICard icon={<Brain size={16} weight="duotone" />} label="Avg TOPSIS" value={kpis?.avg_topsis?.toFixed(3) || '—'} sub="0 → 1 scale" />
          <KPICard icon={<Database size={16} weight="duotone" />} label="Already optimal" value={kpis?.optimal_students || '—'} sub={`${kpis ? `${(kpis.optimal_students / kpis.total_students * 100).toFixed(1)}%` : ''} of total`} />
        </div>

        {/* Section nav */}
        <nav className="mt-10 flex flex-wrap gap-2">
          {[
            { href: '#methodology',   label: 'Methodology' },
            { href: '#insights',      label: 'Data Insights' },
            { href: '#analyze',       label: 'Analyze Yourself' },
            { href: '#dataset',       label: 'Browse Dataset' },
          ].map(link => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-1.5 rounded-full bg-ink-900 border border-ink-700 text-xs text-ink-200 hover:border-ink-500 hover:text-ink-50 transition-colors font-mono"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  )
}

function KPICard({ icon, label, value, sub }) {
  return (
    <div className="bg-ink-900 border border-ink-800 rounded-card p-3.5">
      <div className="flex items-center gap-1.5 text-ink-400 mb-2">
        <span className="text-cyan">{icon}</span>
        <span className="text-[9px] font-mono uppercase tracking-wider">{label}</span>
      </div>
      <div className="text-2xl font-mono font-semibold tabular-nums text-ink-50 leading-none">{value}</div>
      <div className="text-[10px] font-mono text-ink-500 mt-1">{sub}</div>
    </div>
  )
}
