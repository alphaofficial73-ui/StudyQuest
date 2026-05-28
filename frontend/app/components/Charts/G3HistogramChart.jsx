'use client'

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine,
} from 'recharts'
import { CHART_COLORS, CHART_AXIS_STYLE, CHART_TOOLTIP_STYLE } from './ChartTheme'
import { useAnalytics } from '../../hooks/useAnalytics'
import { LoadingState, ErrorState } from './ChartStates'

export default function G3HistogramChart() {
  const { data, loading, error, refetch } = useAnalytics('/api/analytics/g3')

  if (loading) return <LoadingState height={260} />
  if (error || !data) return <ErrorState message={error} refetch={refetch} height={260} />

  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data.distribution} margin={{ top: 16, right: 16, left: 0, bottom: 8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
        <XAxis dataKey="bin" {...CHART_AXIS_STYLE} />
        <YAxis {...CHART_AXIS_STYLE} />
        <ReferenceLine x="10–12" stroke={CHART_COLORS.sedang} strokeDasharray="4 4" label={{ value: 'mean ≈ 11.95', position: 'top', fill: CHART_COLORS.sedang, fontSize: 10 }} />
        <Tooltip
          cursor={{ fill: 'oklch(0.18 0.022 250 / 0.5)' }}
          contentStyle={CHART_TOOLTIP_STYLE}
          formatter={(value) => [`${value} students`, 'Count']}
        />
        <Bar dataKey="students" radius={[3, 3, 0, 0]}>
          {data.distribution.map((entry, i) => {
            const mid = entry.midpoint
            const color = mid < 10 ? CHART_COLORS.rendah : mid < 15 ? CHART_COLORS.sedang : CHART_COLORS.tinggi
            return <Cell key={i} fill={color} />
          })}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

