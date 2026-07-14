import { SectionCard, Label, Textarea, Chip, TagInput } from './FormPrimitives'
import { CORE_VALUES, type CoreValue } from '../../hooks/useFormState'

interface Props {
  isVisible: boolean
  onToggleVisibility: () => void
  careerGoals: string
  onCareerGoalsChange: (value: string) => void
  coreValues: CoreValue[]
  onToggleCoreValue: (value: CoreValue) => void
  customTags: string[]
  onAddCustomTag: (value: string) => void
  onRemoveCustomTag: (value: string) => void
  redFlags: string
  onRedFlagsChange: (value: string) => void
}

export function MotivationCultureFit({
  isVisible,
  onToggleVisibility,
  careerGoals,
  onCareerGoalsChange,
  coreValues,
  onToggleCoreValue,
  customTags,
  onAddCustomTag,
  onRemoveCustomTag,
  redFlags,
  onRedFlagsChange,
}: Props) {
  return (
    <SectionCard
      title="Motivation & Culture Fit"
      isVisible={isVisible}
      onToggleVisibility={onToggleVisibility}
    >
      <div>
        <Label>Career Goals & Motivation</Label>
        <Textarea
          value={careerGoals}
          onChange={(e) => onCareerGoalsChange(e.target.value)}
          placeholder="What drives this candidate?"
        />
      </div>
      <div>
        <Label>EPAM Core Values Demonstrated</Label>
        <div className="flex flex-wrap gap-2">
          {CORE_VALUES.map((value) => (
            <Chip
              key={value}
              label={value}
              active={coreValues.includes(value)}
              onClick={() => onToggleCoreValue(value)}
            />
          ))}
        </div>
      </div>
      <div>
        <Label>Custom Tags</Label>
        <div className="mb-2 flex flex-wrap gap-2">
          {customTags.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              active
              onRemove={() => onRemoveCustomTag(tag)}
            />
          ))}
        </div>
        <TagInput onAdd={onAddCustomTag} placeholder="Type a tag and press Enter" />
      </div>
      <div>
        <Label>Red Flags / Concerns</Label>
        <Textarea
          value={redFlags}
          onChange={(e) => onRedFlagsChange(e.target.value)}
          placeholder="Any concerns about motivation or fit?"
        />
      </div>
    </SectionCard>
  )
}
