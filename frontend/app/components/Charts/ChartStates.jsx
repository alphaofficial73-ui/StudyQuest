'use client'

import { ArrowsClockwise, WarningCircle, Spinner } from '@phosphor-icons/react'

export function LoadingState({ height = 240 }) {
  return (
    <div className="flex items-center justify-center text-xs font-mono text-ink-500 gap-2" style={{ height }}>
      <Spinner size={14} className="animate-spin" />
      Loading…
    </div>
  )
}

export function ErrorState({ message, refetch, height = 240 }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 text-xs font-mono p-4" style={{ height }}>
      <WarningCircle size={20} weight="duotone" className="text-coral" />
      <div className="text-coral text-center">Failed to load · {message}</div>
      {refetch && (
        <button
          onClick={refetch}
          className="mt-1 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-ink-900 border border-ink-700 text-ink-300 hover:border-ink-500"
        >
          <ArrowsClockwise size={11} weight="bold" />
          Retry
        </button>
      )}
    </div>
  )
}
