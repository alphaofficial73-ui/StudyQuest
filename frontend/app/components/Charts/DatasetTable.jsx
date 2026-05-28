'use client'

import { useState } from 'react'
import { useAnalytics } from '../../hooks/useAnalytics'
import { PROFILE_COLOR_MAP, CATEGORY_COLOR_MAP } from './ChartTheme'

const PROFILE_FILTERS = ['All', 'High Performer', 'Low Engagement', 'Struggling but Diligent', 'Passive Average']
const CATEGORY_FILTERS = ['All', 'Rendah', 'Sedang', 'Tinggi']

export default function DatasetTable() {
  const [profile, setProfile] = useState('All')
  const [category, setCategory] = useState('All')
  const [page, setPage] = useState(0)
  const limit = 25

  const queryParams = new URLSearchParams({ limit, offset: page * limit })
  if (profile !== 'All') queryParams.set('profile', profile)
  if (category !== 'All') queryParams.set('category', category)

  const { data, loading } = useAnalytics(`/api/analytics/dataset?${queryParams.toString()}`)

  function changeFilter(setter, value) {
    setter(value)
    setPage(0)
  }

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 mb-4">
        <FilterGroup label="Profile" value={profile} options={PROFILE_FILTERS} onChange={(v) => changeFilter(setProfile, v)} />
        <FilterGroup label="Category" value={category} options={CATEGORY_FILTERS} onChange={(v) => changeFilter(setCategory, v)} />
      </div>

      {/* Table */}
      <div className="border border-ink-700 rounded-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-ink-900 border-b border-ink-700">
              <tr className="text-left">
                <th className="px-3 py-2.5 font-mono text-[10px] uppercase tracking-wider text-ink-400">ID</th>
                <th className="px-3 py-2.5 font-mono text-[10px] uppercase tracking-wider text-ink-400">G1</th>
                <th className="px-3 py-2.5 font-mono text-[10px] uppercase tracking-wider text-ink-400">G2</th>
                <th className="px-3 py-2.5 font-mono text-[10px] uppercase tracking-wider text-ink-400">G3</th>
                <th className="px-3 py-2.5 font-mono text-[10px] uppercase tracking-wider text-ink-400">Study</th>
                <th className="px-3 py-2.5 font-mono text-[10px] uppercase tracking-wider text-ink-400">Abs</th>
                <th className="px-3 py-2.5 font-mono text-[10px] uppercase tracking-wider text-ink-400">Fam</th>
                <th className="px-3 py-2.5 font-mono text-[10px] uppercase tracking-wider text-ink-400">Act</th>
                <th className="px-3 py-2.5 font-mono text-[10px] uppercase tracking-wider text-ink-400">Profile</th>
                <th className="px-3 py-2.5 font-mono text-[10px] uppercase tracking-wider text-ink-400">Cat</th>
                <th className="px-3 py-2.5 font-mono text-[10px] uppercase tracking-wider text-ink-400">TOPSIS</th>
                <th className="px-3 py-2.5 font-mono text-[10px] uppercase tracking-wider text-ink-400">Recs</th>
                <th className="px-3 py-2.5 font-mono text-[10px] uppercase tracking-wider text-ink-400">Priority #1</th>
              </tr>
            </thead>
            <tbody>
              {loading || !data ? (
                <tr><td colSpan="13" className="px-3 py-8 text-center text-ink-500 font-mono text-xs">Loading…</td></tr>
              ) : data.records.length === 0 ? (
                <tr><td colSpan="13" className="px-3 py-8 text-center text-ink-500 font-mono text-xs">No matching records.</td></tr>
              ) : (
                data.records.map((r) => (
                  <tr key={r.id} className="border-t border-ink-800 hover:bg-ink-900/50 transition-colors">
                    <td className="px-3 py-2 font-mono text-[11px] text-ink-500 tabular-nums">{r.id}</td>
                    <td className="px-3 py-2 font-mono tabular-nums text-ink-200">{r.G1.toFixed(0)}</td>
                    <td className="px-3 py-2 font-mono tabular-nums text-ink-200">{r.G2.toFixed(0)}</td>
                    <td className="px-3 py-2 font-mono tabular-nums font-semibold text-ink-100">{r.G3.toFixed(0)}</td>
                    <td className="px-3 py-2 font-mono tabular-nums text-ink-300">{r.studytime}</td>
                    <td className="px-3 py-2 font-mono tabular-nums text-ink-300">{r.absences}</td>
                    <td className="px-3 py-2 font-mono tabular-nums text-ink-300">{r.famsup ? '✓' : '—'}</td>
                    <td className="px-3 py-2 font-mono tabular-nums text-ink-300">{r.activities ? '✓' : '—'}</td>
                    <td className="px-3 py-2">
                      <span className="inline-flex items-center gap-1.5 text-xs">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: PROFILE_COLOR_MAP[r.profile] }} />
                        <span className="text-ink-200">{r.profile.split(' ')[0]}</span>
                      </span>
                    </td>
                    <td className="px-3 py-2">
                      <span
                        className="inline-block px-1.5 py-0.5 rounded text-[10px] font-mono uppercase"
                        style={{ background: `${CATEGORY_COLOR_MAP[r.category]}25`, color: CATEGORY_COLOR_MAP[r.category] }}
                      >
                        {r.category}
                      </span>
                    </td>
                    <td className="px-3 py-2 font-mono tabular-nums text-ink-200">{r.topsis_score.toFixed(3)}</td>
                    <td className="px-3 py-2 font-mono tabular-nums text-ink-200">{r.n_recommendations}</td>
                    <td className="px-3 py-2 text-xs text-ink-300 whitespace-nowrap">{r.priority_1}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {data && (
        <div className="flex items-center justify-between mt-3 text-xs">
          <span className="font-mono text-ink-400">
            Showing <span className="text-ink-200">{page * limit + 1}–{Math.min((page + 1) * limit, data.total)}</span> of <span className="text-ink-200">{data.total}</span>
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setPage(p => Math.max(0, p - 1))}
              disabled={page === 0}
              className="px-3 py-1 rounded-full bg-ink-900 border border-ink-700 text-ink-300 hover:border-ink-500 disabled:opacity-40 disabled:cursor-not-allowed font-mono"
            >
              ← Prev
            </button>
            <button
              onClick={() => setPage(p => p + 1)}
              disabled={(page + 1) * limit >= data.total}
              className="px-3 py-1 rounded-full bg-ink-900 border border-ink-700 text-ink-300 hover:border-ink-500 disabled:opacity-40 disabled:cursor-not-allowed font-mono"
            >
              Next →
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function FilterGroup({ label, value, options, onChange }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] font-mono uppercase tracking-wider text-ink-400">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-ink-900 border border-ink-700 rounded-input px-2 py-1 text-xs text-ink-200 focus:outline-none focus:border-ink-500"
      >
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  )
}
