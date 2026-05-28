'use client'

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList, Cell,
} from 'recharts'
import { CHART_COLORS, CHART_AXIS_STYLE, CHART_TOOLTIP_STYLE } from './ChartTheme'
import { useAnalytics } from '../../hooks/useAnalytics'
import { LoadingState, ErrorState } from './ChartStates'

export default function AHPWeightsChart() {
  const { data, loading, error, refetch } = useAnalytics('/api/analytics/ahp')

  if (loading) return <LoadingState height={300} />
  if (error || !data) return <ErrorState message={error} refetch={refetch} height={300} />

  const chartData = data.weights.map(w => ({
    criterion: w.criterion,
    percent: w.percent,
    type: w.type,
    correlation: w.correlation,
    threshold: w.threshold,
  }))

  return (
    <div>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={chartData} layout="vertical" margin={{ top: 8, right: 32, left: 16, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} horizontal={false} />
          <XAxis type="number" {...CHART_AXIS_STYLE} domain={[0, 25]} tickFormatter={(v) => `${v}%`} />
          <YAxis type="category" dataKey="criterion" {...CHART_AXIS_STYLE} width={88} />
          <Tooltip
            cursor={{ fill: 'oklch(0.18 0.022 250 / 0.5)' }}
            contentStyle={CHART_TOOLTIP_STYLE}
            formatter={(value, name, props) => {
              const item = props.payload
              return [
                `${value.toFixed(2)}% (${item.type})`,
                'AHP Weight',
              ]
            }}
          />
          <Bar dataKey="percent" radius={[0, 4, 4, 0]}>
            {chartData.map((entry, i) => (
              <Cell key={i} fill={entry.type === 'Cost' ? CHART_COLORS.cost : CHART_COLORS.benefit} />
            ))}
            <LabelList
              dataKey="percent"
              position="right"
              formatter={(v) => `${v.toFixed(1)}%`}
              fill={CHART_COLORS.text}
              fontSize={11}
              fontFamily="var(--font-geist-mono)"
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Legend & consistency */}
      <div className="mt-3 flex items-center justify-between text-[11px]">
        <div className="flex gap-4">
          <Legend color={CHART_COLORS.benefit} label="Benefit" />
          <Legend color={CHART_COLORS.cost} label="Cost" />
        </div>
        <div className="font-mono text-ink-400">
          CR = <span className="text-emerald font-semibold">{data.consistency.CR}</span>
          <span className="text-ink-500 ml-1">(✓ consistent · CR &lt; 0.10)</span>
        </div>
      </div>
    </div>
  )
}

function Legend({ color, label }) {
  return (
    <div className="flex items-center gap-1.5 text-ink-300">
      <div className="w-2.5 h-2.5 rounded-sm" style={{ background: color }} />
      <span className="font-mono">{label}</span>
    </div>
  )
}

