'use client'

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList, Cell,
} from 'recharts'
import { CHART_COLORS, CHART_AXIS_STYLE, CHART_TOOLTIP_STYLE, CATEGORY_COLOR_MAP } from './ChartTheme'
import { useAnalytics } from '../../hooks/useAnalytics'
import { LoadingState, ErrorState } from './ChartStates'

export default function CategoryDistributionChart() {
  const { data, loading, error, refetch } = useAnalytics('/api/analytics/categories')

  if (loading) return <LoadingState height={260} />
  if (error || !data) return <ErrorState message={error} refetch={refetch} height={260} />

  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data.categories} margin={{ top: 16, right: 24, left: 0, bottom: 8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
        <XAxis dataKey="category" {...CHART_AXIS_STYLE} />
        <YAxis {...CHART_AXIS_STYLE} />
        <Tooltip
          cursor={{ fill: 'oklch(0.18 0.022 250 / 0.5)' }}
          contentStyle={CHART_TOOLTIP_STYLE}
          formatter={(value, name, props) => [
            `${value} (${props.payload.percent}%) · avg G3: ${props.payload.avg_g3}`,
            'Students',
          ]}
        />
        <Bar dataKey="count" radius={[4, 4, 0, 0]}>
          {data.categories.map((entry, i) => (
            <Cell key={i} fill={CATEGORY_COLOR_MAP[entry.category]} />
          ))}
          <LabelList
            dataKey="count"
            position="top"
            fill={CHART_COLORS.text}
            fontSize={11}
            fontFamily="var(--font-geist-mono)"
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

