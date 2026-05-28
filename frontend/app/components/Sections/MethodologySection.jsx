'use client'

import {
  Brain, ChartBar, TreeStructure, Atom, Info,
} from '@phosphor-icons/react'
import AHPWeightsChart from '../Charts/AHPWeightsChart'
import CorrelationChart from '../Charts/CorrelationChart'
import { useAnalytics } from '../../hooks/useAnalytics'

const METHOD_ICONS = {
  AHP: ChartBar,
  TOPSIS: Atom,
  'Decision Tree': TreeStructure,
  'K-Means Clustering': Brain,
}

export default function MethodologySection() {
  const { data: meta } = useAnalytics('/api/analytics/methodology')

  return (
    <section id="methodology" className="py-16 border-b border-ink-800">
      <div className="max-w-7xl mx-auto px-5">
        <SectionHeader
          eyebrow="01"
          title="Methodology"
          description="Empat metode yang bekerja bersama menghasilkan rekomendasi personal: AHP menentukan bobot, TOPSIS menghitung skor, Decision Tree membentuk threshold, K-Means mengelompokkan profil."
        />

        {/* Method cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {meta?.methods?.map(m => {
            const Icon = METHOD_ICONS[m.name] || Info
            return (
              <div key={m.name} className="bg-ink-900 border border-ink-800 rounded-card p-4">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-9 h-9 rounded-chip bg-ink-850 border border-ink-700 flex items-center justify-center">
                    <Icon size={18} weight="duotone" className="text-cyan" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-ink-50">{m.name}</h3>
                    <p className="text-[10px] font-mono text-ink-500 mt-0.5">{m.full}</p>
                  </div>
                </div>
                <p className="text-xs text-ink-300 leading-relaxed mb-2">{m.purpose}</p>
                <p className="text-[11px] text-ink-400 leading-relaxed border-t border-ink-800 pt-2">{m.result}</p>
              </div>
            )
          })}
        </div>

        {/* Two-column: AHP weights + correlations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard
            title="AHP Weights (Data-Driven)"
            subtitle="Bobot kepentingan tiap kriteria berdasarkan korelasi absolut ke G3"
            icon={<ChartBar size={14} weight="duotone" />}
          >
            <AHPWeightsChart />
          </ChartCard>
          <ChartCard
            title="Correlation to G3"
            subtitle="Pearson correlation tiap variabel terhadap nilai akhir siswa"
            icon={<Atom size={14} weight="duotone" />}
          >
            <CorrelationChart />
          </ChartCard>
        </div>

        {/* DSS Criteria table */}
        <div className="mt-6 bg-ink-900 border border-ink-800 rounded-card overflow-hidden">
          <div className="px-4 py-3 border-b border-ink-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Info size={14} weight="duotone" className="text-cyan" />
              <h3 className="text-sm font-semibold text-ink-100">6 DSS Criteria</h3>
            </div>
            <span className="text-[10px] font-mono text-ink-500">Selected from 47 encoded variables</span>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-ink-850">
              <tr className="text-left">
                <th className="px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-ink-400">Variable</th>
                <th className="px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-ink-400">Type</th>
                <th className="px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-ink-400">Description</th>
              </tr>
            </thead>
            <tbody>
              {meta?.criteria?.map(c => (
                <tr key={c.name} className="border-t border-ink-800">
                  <td className="px-4 py-2.5 font-mono text-ink-100">{c.name}</td>
                  <td className="px-4 py-2.5">
                    <span
                      className="inline-block px-2 py-0.5 rounded text-[10px] font-mono uppercase"
                      style={{
                        background: c.type === 'Benefit' ? 'oklch(0.72 0.18 152 / 0.15)' : 'oklch(0.72 0.18 25 / 0.15)',
                        color: c.type === 'Benefit' ? 'oklch(0.72 0.18 152)' : 'oklch(0.72 0.18 25)',
                      }}
                    >
                      {c.type}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-xs text-ink-300">{c.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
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

function ChartCard({ title, subtitle, icon, children }) {
  return (
    <div className="bg-ink-900 border border-ink-800 rounded-card p-4">
      <div className="mb-4">
        <div className="flex items-center gap-2">
          <span className="text-cyan">{icon}</span>
          <h3 className="text-sm font-semibold text-ink-100">{title}</h3>
        </div>
        <p className="text-[11px] text-ink-400 mt-1 ml-6">{subtitle}</p>
      </div>
      {children}
    </div>
  )
}
