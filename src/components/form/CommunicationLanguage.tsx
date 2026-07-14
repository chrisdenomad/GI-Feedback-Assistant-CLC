import { SectionCard, Label, Select, Textarea } from './FormPrimitives'
import type { EnglishLevel } from '../../hooks/useFormState'

interface Props {
  isVisible: boolean
  onToggleVisibility: () => void
  englishLevel: EnglishLevel | ''
  onEnglishLevelChange: (value: EnglishLevel) => void
  notes: string
  onNotesChange: (value: string) => void
}

const LEVELS: EnglishLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']

export function CommunicationLanguage({
  isVisible,
  onToggleVisibility,
  englishLevel,
  onEnglishLevelChange,
  notes,
  onNotesChange,
}: Props) {
  return (
    <SectionCard
      title="Communication & Language"
      isVisible={isVisible}
      onToggleVisibility={onToggleVisibility}
    >
      <div>
        <Label>English Level</Label>
        <Select
          value={englishLevel}
          onChange={(e) => onEnglishLevelChange(e.target.value as EnglishLevel)}
        >
          <option value="" disabled>
            Select level...
          </option>
          {LEVELS.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </Select>
      </div>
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
