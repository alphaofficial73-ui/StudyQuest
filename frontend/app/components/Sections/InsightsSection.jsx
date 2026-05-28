'use client'

import {
  ChartPie, ChartBar, Trophy, ChartLineUp, Lightning, ListChecks,
} from '@phosphor-icons/react'
import ProfileDistributionChart from '../Charts/ProfileDistributionChart'
import CategoryDistributionChart from '../Charts/CategoryDistributionChart'
import RecommendationChart from '../Charts/RecommendationChart'
import RecommendationCountsChart from '../Charts/RecommendationCountsChart'
import TopsisByCategoryChart from '../Charts/TopsisByCategoryChart'
import G3HistogramChart from '../Charts/G3HistogramChart'

export default function InsightsSection() {
  return (
    <section id="insights" className="py-16 border-b border-ink-800 bg-ink-950">
      <div className="max-w-7xl mx-auto px-5">
        <SectionHeader
          eyebrow="02"
          title="Data Insights"
          description="Distribusi profil, kategori, dan rekomendasi di seluruh dataset 1,044 siswa. Setiap chart merepresentasikan satu langkah dalam DSS pipeline — siapa siswa kita, di mana mereka berdiri, dan apa yang mereka butuhkan."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Profile distribution */}
          <ChartCard
            title="Profile Distribution"
            subtitle="4 cluster hasil K-Means. Low Engagement adalah kelompok terbesar dan butuh intervensi paling banyak."
            icon={<ChartPie size={14} weight="duotone" />}
          >
            <ProfileDistributionChart />
          </ChartCard>

          {/* Category distribution */}
          <ChartCard
            title="Performance Category (Decision Tree)"
            subtitle="Klasifikasi siswa berdasarkan G3 final grade — Rendah (&lt;10), Sedang (10–14), Tinggi (≥15)."
            icon={<ChartBar size={14} weight="duotone" />}
          >
            <CategoryDistributionChart />
          </ChartCard>

          {/* G3 histogram */}
          <ChartCard
            title="G3 Final Grade Distribution"
            subtitle="Rata-rata 11.95 dari skala 20. Mayoritas siswa berada di kategori Sedang."
            icon={<ChartLineUp size={14} weight="duotone" />}
          >
            <G3HistogramChart />
          </ChartCard>

          {/* TOPSIS box plot */}
          <ChartCard
            title="TOPSIS Score by Category"
            subtitle="Skor TOPSIS membuktikan klasifikasi: kategori Tinggi punya skor terbaik, Sedang terendah."
            icon={<Lightning size={14} weight="duotone" />}
          >
            <TopsisByCategoryChart />
          </ChartCard>

          {/* Recommendation type */}
          <ChartCard
            title="Priority Recommendation Distribution"
            subtitle="Rekomendasi prioritas #1 yang paling sering muncul. Pengurangan konsumsi alkohol adalah intervensi top."
            icon={<Trophy size={14} weight="duotone" />}
            wide
          >
            <RecommendationChart />
          </ChartCard>

          {/* Recommendation count */}
          <ChartCard
            title="Recommendations per Student"
            subtitle="Berapa banyak intervensi yang dibutuhkan tiap siswa. 11.3% sudah optimal, hanya 1.25% butuh 6 rekomendasi sekaligus."
            icon={<ListChecks size={14} weight="duotone" />}
          >
            <RecommendationCountsChart />
          </ChartCard>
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

function ChartCard({ title, subtitle, icon, children, wide = false }) {
  return (
    <div className={`bg-ink-900 border border-ink-800 rounded-card p-4 ${wide ? 'lg:col-span-2' : ''}`}>
      <div className="mb-4">
        <div className="flex items-center gap-2">
          <span className="text-cyan">{icon}</span>
          <h3 className="text-sm font-semibold text-ink-100">{title}</h3>
        </div>
        <p className="text-[11px] text-ink-400 mt-1 ml-6 max-w-[60ch]">{subtitle}</p>
      </div>
      {children}
    </div>
  )
}
