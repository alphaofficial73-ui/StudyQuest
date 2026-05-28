'use client'

import { Chart, ChartBarBig, MapPin, Trophy, BookOpen } from 'pixelarticons/react'
import PixelCard from '../Pixel/PixelCard'
import PixelBadge from '../Pixel/PixelBadge'
import { useUser } from '../../contexts/UserContext'
import { useAnalytics } from '../../hooks/useAnalytics'
import AHPWeightsChart from '../Charts/AHPWeightsChart'
import ProfileDistributionChart from '../Charts/ProfileDistributionChart'
import RecommendationChart from '../Charts/RecommendationChart'
import RecommendationCountsChart from '../Charts/RecommendationCountsChart'
import G3HistogramChart from '../Charts/G3HistogramChart'
import TopsisByCategoryChart from '../Charts/TopsisByCategoryChart'

export default function InsightsView() {
  const { currentAnalysis } = useUser()
  const { data: overview } = useAnalytics('/api/analytics/overview')

  return (
    <div className="space-y-6">
      <div>
        <PixelBadge tone="sky" size="sm">INSIGHTS</PixelBadge>
        <h1 className="font-title text-base text-ink-900 mt-3 mb-1 leading-relaxed">
          Posisimu di antara 1,044 petualang.
        </h1>
        <p className="font-pixel text-base text-ink-700 max-w-xl leading-relaxed">
          Statistik dari seluruh dataset siswa. Bandingkan profilmu, lihat metodologi DSS,
          dan pahami posisi relatifmu.
        </p>
      </div>

      {/* Personal comparison */}
      {currentAnalysis && (
        <PixelCard tone="gold" size="md">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Metric label="Your TOPSIS" value={currentAnalysis.topsis_score.toFixed(3)} />
            <Metric label="Avg Class" value={overview?.avg_topsis?.toFixed(3) || '—'} />
            <Metric label="Your Category" value={currentAnalysis.performance_category} />
            <Metric label="Recs" value={currentAnalysis.total_recommendations} />
          </div>
        </PixelCard>
      )}

      {/* AHP Weights */}
      <PixelCard tone="parchment" size="md">
        <CardHeader
          icon={<ChartBarBig className="w-4 h-4" />}
          title="AHP Weights"
          subtitle="Bobot kepentingan tiap kriteria dari analisis data-driven"
        />
        <AHPWeightsChart />
      </PixelCard>

      {/* Two-column row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <PixelCard tone="parchment" size="md">
          <CardHeader
            icon={<Chart className="w-4 h-4" />}
            title="Profile Distribution"
            subtitle="4 archetype hasil K-Means clustering"
          />
          <ProfileDistributionChart />
        </PixelCard>

        <PixelCard tone="parchment" size="md">
          <CardHeader
            icon={<BookOpen className="w-4 h-4" />}
            title="Final Grade (G3)"
            subtitle="Distribusi nilai akhir 1,044 siswa"
          />
          <G3HistogramChart />
        </PixelCard>
      </div>

      {/* TOPSIS box plot */}
      <PixelCard tone="parchment" size="md">
        <CardHeader
          icon={<MapPin className="w-4 h-4" />}
          title="TOPSIS Score per Category"
          subtitle="Validasi: kategori Tinggi punya median tertinggi"
        />
        <TopsisByCategoryChart />
      </PixelCard>

      {/* Recommendations row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <PixelCard tone="parchment" size="md">
          <CardHeader
            icon={<Trophy className="w-4 h-4" />}
            title="Top Recommendations"
            subtitle="Intervensi prioritas #1 yang paling sering muncul"
          />
          <RecommendationChart />
        </PixelCard>

        <PixelCard tone="parchment" size="md">
          <CardHeader
            icon={<ChartBarBig className="w-4 h-4" />}
            title="Recommendations Needed"
            subtitle="Berapa banyak intervensi per siswa"
          />
          <RecommendationCountsChart />
        </PixelCard>
      </div>
    </div>
  )
}

function CardHeader({ icon, title, subtitle }) {
  return (
    <div className="mb-4">
      <div className="flex items-center gap-2 text-ink-900 mb-0.5">
        {icon}
        <h2 className="font-title text-xs uppercase tracking-wider">{title}</h2>
      </div>
      {subtitle && <p className="font-pixel text-sm text-ink-600 ml-6 leading-snug">{subtitle}</p>}
    </div>
  )
}

function Metric({ label, value }) {
  return (
    <div>
      <p className="font-title text-[9px] uppercase text-ink-700 mb-0.5">{label}</p>
      <p className="font-mono text-xl tabular-nums text-ink-900 leading-none">{value}</p>
    </div>
  )
}
