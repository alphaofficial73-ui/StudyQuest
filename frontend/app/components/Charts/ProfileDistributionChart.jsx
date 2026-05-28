'use client'

import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
} from 'recharts'
import { CHART_COLORS, CHART_TOOLTIP_STYLE, PROFILE_COLOR_MAP } from './ChartTheme'
import { useAnalytics } from '../../hooks/useAnalytics'
import { LoadingState, ErrorState } from './ChartStates'

export default function ProfileDistributionChart() {
  const { data, loading, error, refetch } = useAnalytics('/api/analytics/profiles')

  if (loading) return <LoadingState height={240} />
  if (error || !data) return <ErrorState message={error} refetch={refetch} height={240} />

  const chartData = data.profiles.map(p => ({
    name: p.profile,
    value: p.count,
    percent: p.percent,
    avg_g3: p.avg_g3,
    avg_topsis: p.avg_topsis,
  }))

  const total = chartData.reduce((s, d) => s + d.value, 0)

  return (
    <div className="flex flex-col md:flex-row gap-4 items-center">
      <div className="relative w-full md:w-56">
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              cx="50%" cy="50%"
              innerRadius={55} outerRadius={88}
              paddingAngle={2}
              startAngle={90} endAngle={-270}
            >
              {chartData.map((entry, i) => (
                <Cell
                  key={i}
                  fill={PROFILE_COLOR_MAP[entry.name] || CHART_COLORS.series[i]}
                  stroke="oklch(0.13 0.020 250)"
                  strokeWidth={2}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={CHART_TOOLTIP_STYLE}
              formatter={(value, name, props) => [
                `${value} (${props.payload.percent}%)`,
                'Students',
              ]}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div className="text-2xl font-mono font-bold text-ink-50 tabular-nums">{total.toLocaleString()}</div>
          <div className="text-[10px] font-mono uppercase tracking-wider text-ink-400">students</div>
        </div>
      </div>

      {/* Legend with stats */}
      <div className="flex-1 w-full space-y-1.5">
        {chartData.map((d) => (
          <div key={d.name} className="flex items-center gap-3 text-sm">
            <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: PROFILE_COLOR_MAP[d.name] }} />
            <span className="flex-1 text-ink-100 truncate">{d.name}</span>
            <span className="font-mono tabular-nums text-ink-300">{d.value}</span>
            <span className="font-mono tabular-nums text-ink-500 w-12 text-right">{d.percent.toFixed(1)}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

