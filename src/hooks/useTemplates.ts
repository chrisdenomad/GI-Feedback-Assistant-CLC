import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'gi-templates'

export interface Template {
  id: string
  name: string
  text: string
}

function loadTemplates(): Template[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Template[]) : []
  } catch {
    return []
  }
}

export function useTemplates() {
  const [templates, setTemplates] = useState<Template[]>(loadTemplates)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(templates))
  }, [templates])

  const saveTemplate = useCallback((name: string, text: string) => {
    const trimmed = name.trim()
    if (!trimmed) return
    setTemplates((prev) => [
      ...prev,
      { id: crypto.randomUUID(), name: trimmed, text },
    ])
  }, [])

  const updateTemplate = useCallback(
    (id: string, updates: Partial<Pick<Template, 'name' | 'text'>>) => {
      setTemplates((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...updates } : t)),
      )
    },
    [],
  )

  const deleteTemplate = useCallback((id: string) => {
    setTemplates((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return { templates, saveTemplate, updateTemplate, deleteTemplate }
}
