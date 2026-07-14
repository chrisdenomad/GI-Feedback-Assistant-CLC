import { useCallback, useEffect, useState } from 'react'
import type { FormState } from './useFormState'

const STORAGE_KEY = 'gi-drafts'

export interface Draft {
  id: string
  label: string
  savedAt: string
  formState: FormState
}

function loadDrafts(): Draft[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Draft[]) : []
  } catch {
    return []
  }
}

export function useDraft() {
  const [drafts, setDrafts] = useState<Draft[]>(loadDrafts)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts))
  }, [drafts])

  const saveDraft = useCallback((label: string, formState: FormState) => {
    const trimmed = label.trim()
    if (!trimmed) return
    setDrafts((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        label: trimmed,
        savedAt: new Date().toISOString(),
        formState,
      },
    ])
  }, [])

  const deleteDraft = useCallback((id: string) => {
    setDrafts((prev) => prev.filter((d) => d.id !== id))
  }, [])

  return { drafts, saveDraft, deleteDraft }
}
