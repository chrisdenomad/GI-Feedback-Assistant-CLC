import { SectionCard, Textarea } from './FormPrimitives'

interface Props {
  isVisible: boolean
  onToggleVisibility: () => void
  text: string
  onTextChange: (value: string) => void
}

export function ConcernsRedFlags({
  isVisible,
  onToggleVisibility,
  text,
  onTextChange,
}: Props) {
  return (
    <SectionCard
      title="Concerns / Red Flags"
      isVisible={isVisible}
      onToggleVisibility={onToggleVisibility}
    >
      <Textarea
        value={text}
        onChange={(e) => onTextChange(e.target.value)}
        placeholder="Any concerns worth flagging for the hiring team?"
      />
    </SectionCard>
  )
}
