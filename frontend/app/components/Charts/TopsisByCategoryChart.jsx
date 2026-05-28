'use client'

import { useAnalytics } from '../../hooks/useAnalytics'
import { CHART_COLORS, CATEGORY_COLOR_MAP } from './ChartTheme'
import { LoadingState, ErrorState } from './ChartStates'

export default function TopsisByCategoryChart() {
  const { data, loading, error, refetch } = useAnalytics('/api/analytics/topsis')

  if (loading) return <LoadingState height={220} />
  if (error || !data) return <ErrorState message={error} refetch={refetch} height={220} />

  // Custom mini box-plot rendering
  // Domain of the x-axis: based on global TOPSIS min/max
  const globalMin = Math.min(...data.stats.map(s => s.min))
  const globalMax = Math.max(...data.stats.map(s => s.max))
  const range = globalMax - globalMin || 1

  const scale = (v) => ((v - globalMin) / range) * 100

  return (
    <div className="space-y-5">
      {data.stats.map((s) => {
        const minPct = scale(s.min)
        const q1Pct  = scale(s.q1)
        const medPct = scale(s.median)
        const q3Pct  = scale(s.q3)
        const maxPct = scale(s.max)
        const color = CATEGORY_COLOR_MAP[s.category]

        return (
          <div key={s.category}>
            <div className="flex items-baseline justify-between mb-1.5">
              <div className="flex items-baseline gap-2">
                <span className="text-sm font-semibold text-ink-100">{s.category}</span>
                <span className="text-[11px] font-mono text-ink-500">n = {s.n}</span>
              </div>
              <div className="text-[11px] font-mono tabular-nums text-ink-400">
                median = <span className="text-ink-200">{s.median}</span> · μ = {s.mean} · σ = {s.std}
              </div>
            </div>
            {/* Box plot */}
            <div className="relative h-8 bg-ink-900 rounded-sm border border-ink-800">
              {/* Whisker (min-to-max line) */}
              <div
                className="absolute top-1/2 -translate-y-1/2 h-px"
                style={{
                  left: `${minPct}%`,
                  width: `${maxPct - minPct}%`,
                  background: color,
                  opacity: 0.5,
                }}
              />
              {/* Min tick */}
              <div
                className="absolute top-1/2 -translate-y-1/2 w-px h-3"
                style={{ left: `${minPct}%`, background: color, opacity: 0.7 }}
              />
              {/* Max tick */}
              <div
                className="absolute top-1/2 -translate-y-1/2 w-px h-3"
                style={{ left: `${maxPct}%`, background: color, opacity: 0.7 }}
              />
              {/* Box (Q1-Q3) */}
              <div
                className="absolute top-1 bottom-1 rounded-sm border"
                style={{
                  left: `${q1Pct}%`,
                  width: `${q3Pct - q1Pct}%`,
                  background: `${color}40`,
                  borderColor: color,
                }}
              />
              {/* Median line */}
              <div
                className="absolute top-1 bottom-1 w-0.5"
                style={{ left: `${medPct}%`, background: color }}
              />
            </div>
            {/* Axis labels (only on last row) */}
          </div>
        )
      })}
      {/* X axis */}
      <div className="relative h-4 mt-1 border-t border-ink-800">
        <div className="absolute -top-2 left-0 text-[10px] font-mono text-ink-500">{globalMin.toFixed(2)}</div>
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 text-[10px] font-mono text-ink-500">TOPSIS Score</div>
        <div className="absolute -top-2 right-0 text-[10px] font-mono text-ink-500">{globalMax.toFixed(2)}</div>
      </div>
    </div>
  )
}

