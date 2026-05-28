'use client'

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell, LabelList,
} from 'recharts'
import { CHART_COLORS, CHART_AXIS_STYLE, CHART_TOOLTIP_STYLE } from './ChartTheme'
import { useAnalytics } from '../../hooks/useAnalytics'
import { LoadingState, ErrorState } from './ChartStates'

export default function CorrelationChart() {
  const { data, loading, error, refetch } = useAnalytics('/api/analytics/correlations')

  if (loading) return <LoadingState height={300} />
  if (error || !data) return <ErrorState message={error} refetch={refetch} height={300} />

  const chartData = [...data.correlations].sort((a, b) => a.correlation - b.correlation)

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={chartData} layout="vertical" margin={{ top: 8, right: 24, left: 16, bottom: 8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} horizontal={false} />
        <XAxis
          type="number"
          domain={[-0.3, 0.3]}
          ticks={[-0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3]}
          {...CHART_AXIS_STYLE}
        />
        <YAxis type="category" dataKey="variable" {...CHART_AXIS_STYLE} width={88} />
        <ReferenceLine x={0} stroke={CHART_COLORS.label} strokeWidth={1} />
        <Tooltip
          cursor={{ fill: 'oklch(0.18 0.022 250 / 0.5)' }}
          contentStyle={CHART_TOOLTIP_STYLE}
          formatter={(value, name, props) => [
            `r = ${value.toFixed(3)}`,
            props.payload.interpretation,
          ]}
        />
        <Bar dataKey="correlation" radius={4}>
          {chartData.map((entry, i) => (
            <Cell key={i} fill={entry.correlation >= 0 ? CHART_COLORS.benefit : CHART_COLORS.cost} />
          ))}
          <LabelList
            dataKey="correlation"
            position="right"
            formatter={(v) => v.toFixed(3)}
            fill={CHART_COLORS.text}
            fontSize={11}
            fontFamily="var(--font-geist-mono)"
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

