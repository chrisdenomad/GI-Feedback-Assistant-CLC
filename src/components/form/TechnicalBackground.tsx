import { SectionCard, Label, Textarea, Chip, TagInput } from './FormPrimitives'
import { AI_TOOLS } from '../../hooks/useFormState'
import type { Template } from '../../hooks/useTemplates'

interface Props {
  isVisible: boolean
  onToggleVisibility: () => void
  yearsOfExperience: string
  onYearsChange: (value: string) => void
  notes: string
  onNotesChange: (value: string) => void
  templates: Template[]
  onSaveTemplate: (name: string, text: string) => void
  onUpdateTemplate: (
    id: string,
    updates: Partial<Pick<Template, 'name' | 'text'>>,
  ) => void
  onDeleteTemplate: (id: string) => void
  aiCustomTools: string[]
  aiSelectedTools: string[]
  onToggleAiTool: (tool: string) => void
  onAddCustomAiTool: (tool: string) => void
  aiUseCaseNotes: string
  onAiUseCaseNotesChange: (value: string) => void
}

export function TechnicalBackground({
  isVisible,
  onToggleVisibility,
  yearsOfExperience,
  onYearsChange,
  notes,
  onNotesChange,
  templates,
  onSaveTemplate,
  onUpdateTemplate,
  onDeleteTemplate,
  aiCustomTools,
  aiSelectedTools,
  onToggleAiTool,
  onAddCustomAiTool,
  aiUseCaseNotes,
  onAiUseCaseNotesChange,
}: Props) {
  const allAiTools = [...AI_TOOLS, ...aiCustomTools]

  const handleSaveTemplate = () => {
    const name = window.prompt('Template name:')
    if (name && name.trim()) onSaveTemplate(name, notes)
  }

  const handleEditTemplate = (template: Template) => {
    const name = window.prompt('Template name:', template.name)
    if (name && name.trim()) onUpdateTemplate(template.id, { name: name.trim() })
  }

  return (
    <SectionCard
      title="Technical Background"
      isVisible={isVisible}
      onToggleVisibility={onToggleVisibility}
    >
      <div>
        <Label>Years of Experience</Label>
        <input
          type="number"
          min={0}
          value={yearsOfExperience}
          onChange={(e) => onYearsChange(e.target.value)}
          placeholder="e.g. 5"
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
        />
      </div>
      <div>
        <Label>Notes</Label>
        <Textarea
          value={notes}
          onChange={(e) => onNotesChange(e.target.value)}
          placeholder="Technical depth, stack familiarity, notable projects..."
        />
      </div>

      <div>
        <Label>Templates</Label>
        <div className="mb-2 flex flex-wrap gap-2">
          {templates.map((template) => (
            <span
              key={template.id}
              className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white py-1 pl-3 pr-1.5 text-sm text-slate-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300"
            >
              <button
                type="button"
                onClick={() => onNotesChange(template.text)}
                className="hover:text-purple-600 dark:hover:text-purple-400"
              >
                {template.name}
              </button>
              <button
                type="button"
                onClick={() => handleEditTemplate(template)}
                title="Edit"
                className="rounded p-0.5 hover:bg-black/10"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  className="h-3.5 w-3.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487z"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => onDeleteTemplate(template.id)}
                title="Delete"
                className="rounded p-0.5 hover:bg-black/10"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  className="h-3.5 w-3.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={handleSaveTemplate}
          className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          Save current text as template
        </button>
      </div>

      <div className="border-t border-slate-200 pt-3 dark:border-slate-700">
        <Label>AI Apply</Label>
        <div className="mb-2 flex flex-wrap gap-2">
          {allAiTools.map((tool) => (
            <Chip
              key={tool}
              label={tool}
              active={aiSelectedTools.includes(tool)}
              onClick={() => onToggleAiTool(tool)}
            />
          ))}
        </div>
        <TagInput onAdd={onAddCustomAiTool} placeholder="Add another tool and press Enter" />
        <div className="mt-3">
          <Label>AI Use-Case Notes</Label>
          <Textarea
            value={aiUseCaseNotes}
            onChange={(e) => onAiUseCaseNotesChange(e.target.value)}
            placeholder="How does the candidate use AI tools in their workflow?"
          />
        </div>
      </div>
    </SectionCard>
  )
}
