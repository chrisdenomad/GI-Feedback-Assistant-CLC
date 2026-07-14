import { SectionCard, Label, Textarea, ToggleButtonGroup } from './FormPrimitives'
import type { RecommendationValue } from '../../hooks/useFormState'

interface Props {
  isVisible: boolean
  onToggleVisibility: () => void
  recommendation: RecommendationValue | null
  onRecommendationChange: (value: RecommendationValue) => void
  notes: string
  onNotesChange: (value: string) => void
}

const OPTIONS: { value: RecommendationValue; label: string }[] = [
  { value: 'YES', label: 'YES' },
  { value: 'MAYBE', label: 'MAYBE' },
  { value: 'NO', label: 'NO' },
]

export function OverallRecommendation({
  isVisible,
  onToggleVisibility,
  recommendation,
  onRecommendationChange,
  notes,
  onNotesChange,
}: Props) {
  return (
    <SectionCard
      title="Overall Recommendation"
      isVisible={isVisible}
      onToggleVisibility={onToggleVisibility}
    >
      <ToggleButtonGroup
        options={OPTIONS}
        value={recommendation}
        onChange={onRecommendationChange}
      />
      <div>
        <Label>Notes</Label>
        <Textarea
          value={notes}
          onChange={(e) => onNotesChange(e.target.value)}
          placeholder="Free-text notes..."
        />
      </div>
    </SectionCard>
  )
}
