'use client'

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList, Cell,
} from 'recharts'
import { CHART_COLORS, CHART_AXIS_STYLE, CHART_TOOLTIP_STYLE } from './ChartTheme'
import { useAnalytics } from '../../hooks/useAnalytics'
import { LoadingState, ErrorState } from './ChartStates'

export default function RecommendationChart() {
  const { data, loading, error, refetch } = useAnalytics('/api/analytics/recommendations')

  if (loading) return <LoadingState height={320} />
  if (error || !data) return <ErrorState message={error} refetch={refetch} height={320} />

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data.recommendations} layout="vertical" margin={{ top: 8, right: 32, left: 16, bottom: 8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} horizontal={false} />
        <XAxis type="number" {...CHART_AXIS_STYLE} />
        <YAxis type="category" dataKey="recommendation" {...CHART_AXIS_STYLE} width={160} />
        <Tooltip
          cursor={{ fill: 'oklch(0.18 0.022 250 / 0.5)' }}
          contentStyle={CHART_TOOLTIP_STYLE}
          formatter={(value, name, props) => [`${value} students (${props.payload.percent}%)`, 'Priority #1']}
        />
        <Bar dataKey="count" radius={[0, 4, 4, 0]}>
          {data.recommendations.map((entry, i) => (
            <Cell
              key={i}
              fill={entry.recommendation === 'Sudah Optimal'
                ? CHART_COLORS.tinggi
                : CHART_COLORS.series[i % CHART_COLORS.series.length]}
            />
          ))}
          <LabelList
            dataKey="count"
            position="right"
            fill={CHART_COLORS.text}
            fontSize={11}
            fontFamily="var(--font-geist-mono)"
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

