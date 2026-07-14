import { useState } from 'react'
import type { Draft } from '../../hooks/useDraft'

interface Props {
  drafts: Draft[]
  onSave: (label: string) => void
  onLoad: (draft: Draft) => void
  onDelete: (id: string) => void
  onReset: () => void
}

export function DraftManager({ drafts, onSave, onLoad, onDelete, onReset }: Props) {
  const [confirmingReset, setConfirmingReset] = useState(false)

  const handleSave = () => {
    const label = window.prompt('Label for this draft (e.g. candidate name):')
    if (label && label.trim()) onSave(label)
  }

  const handleResetClick = () => {
    if (confirmingReset) {
      onReset()
      setConfirmingReset(false)
    } else {
      setConfirmingReset(true)
    }
  }

  return (
    <div className="border-t border-slate-200 p-4 dark:border-slate-700">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-600 dark:text-slate-300">
          Drafts
        </h2>
        <button
          type="button"
          onClick={handleSave}
          className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          Save Draft
        </button>
      </div>

      <ul className="mb-3 space-y-1">
        {drafts.length === 0 && (
          <li className="text-sm text-slate-400 dark:text-slate-500">
            No saved drafts yet.
          </li>
        )}
        {drafts.map((draft) => (
          <li
            key={draft.id}
            className="flex items-center justify-between rounded-md px-2 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <button
              type="button"
              onClick={() => onLoad(draft)}
              className="flex-1 truncate text-left text-sm text-slate-700 dark:text-slate-200"
            >
              {draft.label}
            </button>
            <button
              type="button"
              onClick={() => onDelete(draft.id)}
              title="Delete draft"
              className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-950"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="h-4 w-4"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={handleResetClick}
        onBlur={() => setConfirmingReset(false)}
        className={`w-full rounded-md border px-3 py-2 text-sm font-medium transition-colors ${
          confirmingReset
            ? 'border-red-500 bg-red-500 text-white hover:bg-red-600'
            : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
        }`}
      >
        {confirmingReset ? 'Click again to confirm reset' : 'Reset Form'}
      </button>
    </div>
  )
}
