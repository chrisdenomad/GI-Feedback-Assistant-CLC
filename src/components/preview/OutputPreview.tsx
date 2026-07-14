import { useState } from 'react'

interface Props {
  output: string
}

export function OutputPreview({ output }: Props) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = output
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-700">
        <h2 className="text-sm font-semibold text-slate-600 dark:text-slate-300">
          Live Preview
        </h2>
        <button
          type="button"
          onClick={handleCopy}
          className="rounded-md bg-purple-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-purple-600"
        >
          {copied ? 'Copied!' : 'Copy to Clipboard'}
        </button>
      </div>
      <pre className="flex-1 overflow-auto whitespace-pre-wrap break-words p-4 font-mono text-sm text-slate-800 dark:text-slate-100">
        {output}
      </pre>
    </div>
  )
}
