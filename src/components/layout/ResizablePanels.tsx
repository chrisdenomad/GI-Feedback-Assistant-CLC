import { useCallback, useRef, useState, type ReactNode } from 'react'

const MIN_PERCENT = 25
const MAX_PERCENT = 75

interface Props {
  left: ReactNode
  right: ReactNode
}

export function ResizablePanels({ left, right }: Props) {
  const [leftWidth, setLeftWidth] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const handlePointerMove = useCallback((e: PointerEvent) => {
    if (!dragging.current || !containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const percent = ((e.clientX - rect.left) / rect.width) * 100
    setLeftWidth(Math.min(MAX_PERCENT, Math.max(MIN_PERCENT, percent)))
  }, [])

  const stopDragging = useCallback(() => {
    dragging.current = false
    window.removeEventListener('pointermove', handlePointerMove)
    window.removeEventListener('pointerup', stopDragging)
  }, [handlePointerMove])

  const startDragging = useCallback(() => {
    dragging.current = true
    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', stopDragging)
  }, [handlePointerMove, stopDragging])

  return (
    <div ref={containerRef} className="flex min-h-0 flex-1">
      <div
        style={{ width: `${leftWidth}%` }}
        className="min-h-0 overflow-y-auto"
      >
        {left}
      </div>
      <div
        onPointerDown={startDragging}
        className="w-1.5 shrink-0 cursor-col-resize bg-slate-200 transition-colors hover:bg-purple-400 dark:bg-slate-700 dark:hover:bg-purple-500"
      />
      <div
        style={{ width: `${100 - leftWidth}%` }}
        className="min-h-0 overflow-y-auto"
      >
        {right}
      </div>
    </div>
  )
}
