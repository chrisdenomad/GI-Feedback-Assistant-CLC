import { SectionCard, ToggleButtonGroup } from './FormPrimitives'
import type { NextStepValue } from '../../hooks/useFormState'

interface Props {
  isVisible: boolean
  onToggleVisibility: () => void
  nextStep: NextStepValue | null
  onNextStepChange: (value: NextStepValue) => void
}

const OPTIONS: { value: NextStepValue; label: string }[] = [
  { value: 'PROCEED', label: 'Proceed to Technical' },
  { value: 'HOLD', label: 'Hold' },
  { value: 'REJECT', label: 'Reject' },
]

export function NextStep({
  isVisible,
  onToggleVisibility,
  nextStep,
  onNextStepChange,
}: Props) {
  return (
    <SectionCard
      title="Next Step"
      isVisible={isVisible}
      onToggleVisibility={onToggleVisibility}
    >
      <ToggleButtonGroup options={OPTIONS} value={nextStep} onChange={onNextStepChange} />
    </SectionCard>
  )
}
