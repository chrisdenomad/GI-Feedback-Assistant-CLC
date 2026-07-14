import { SectionCard, Textarea } from './FormPrimitives'

interface Props {
  isVisible: boolean
  onToggleVisibility: () => void
  text: string
  onTextChange: (value: string) => void
}

export function ProblemSolvingCollaboration({
  isVisible,
  onToggleVisibility,
  text,
  onTextChange,
}: Props) {
  return (
    <SectionCard
      title="Problem-Solving & Collaboration"
      isVisible={isVisible}
      onToggleVisibility={onToggleVisibility}
    >
      <Textarea
        value={text}
        onChange={(e) => onTextChange(e.target.value)}
        placeholder="How does the candidate approach problems and work with others?"
      />
    </SectionCard>
  )
}
