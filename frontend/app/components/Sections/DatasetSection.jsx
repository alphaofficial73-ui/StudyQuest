'use client'

import { Table } from '@phosphor-icons/react'
import DatasetTable from '../Charts/DatasetTable'

export default function DatasetSection() {
  return (
    <section id="dataset" className="py-16 border-b border-ink-800 bg-ink-950">
      <div className="max-w-7xl mx-auto px-5">
        <SectionHeader
          eyebrow="04"
          title="Browse Dataset"
          description="Setiap siswa di dataset dengan input asli + hasil DSS-nya. Filter berdasarkan profile atau kategori untuk melihat pola tertentu."
        />

        <div className="bg-ink-900 border border-ink-800 rounded-card p-4">
          <div className="flex items-center gap-2 mb-4">
            <Table size={14} weight="duotone" className="text-cyan" />
            <h3 className="text-sm font-semibold text-ink-100">All Students</h3>
            <span className="text-[10px] font-mono text-ink-500">student_dss_final_v2.csv</span>
          </div>
          <DatasetTable />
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
