'use client'

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList, Cell,
} from 'recharts'
import { CHART_COLORS, CHART_AXIS_STYLE, CHART_TOOLTIP_STYLE } from './ChartTheme'
import { useAnalytics } from '../../hooks/useAnalytics'
import { LoadingState, ErrorState } from './ChartStates'

export default function RecommendationCountsChart() {
  const { data, loading, error, refetch } = useAnalytics('/api/analytics/recommendation-counts')

  if (loading) return <LoadingState height={260} />
  if (error || !data) return <ErrorState message={error} refetch={refetch} height={260} />

  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data.distribution} margin={{ top: 16, right: 16, left: 0, bottom: 8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
        <XAxis dataKey="count_label" {...CHART_AXIS_STYLE} />
        <YAxis {...CHART_AXIS_STYLE} />
        <Tooltip
          cursor={{ fill: 'oklch(0.18 0.022 250 / 0.5)' }}
          contentStyle={CHART_TOOLTIP_STYLE}
          formatter={(value, name, props) => [`${value} students (${props.payload.percent}%)`, 'Count']}
        />
        <Bar dataKey="students" radius={[3, 3, 0, 0]}>
          {data.distribution.map((entry, i) => {
            const color = entry.count_label === 0
              ? CHART_COLORS.tinggi
              : entry.count_label <= 2
                ? CHART_COLORS.sedang
                : CHART_COLORS.rendah
            return <Cell key={i} fill={color} />
          })}
          <LabelList dataKey="students" position="top" fill={CHART_COLORS.text} fontSize={11} fontFamily="var(--font-geist-mono)" />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

