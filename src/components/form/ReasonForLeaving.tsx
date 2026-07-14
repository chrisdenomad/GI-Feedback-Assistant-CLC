import { SectionCard, Textarea } from './FormPrimitives'

interface Props {
  isVisible: boolean
  onToggleVisibility: () => void
  text: string
  onTextChange: (value: string) => void
}

export function ReasonForLeaving({
  isVisible,
  onToggleVisibility,
  text,
  onTextChange,
}: Props) {
  return (
    <SectionCard
      title="Reason for Leaving"
      isVisible={isVisible}
      onToggleVisibility={onToggleVisibility}
    >
      <Textarea
        value={text}
        onChange={(e) => onTextChange(e.target.value)}
        placeholder="Why is the candidate looking to leave their current role?"
      />
    </SectionCard>
  )
}
