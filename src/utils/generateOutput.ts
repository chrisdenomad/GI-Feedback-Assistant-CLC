import type { FormState } from '../hooks/useFormState'

const THIN_RULE = '-'.repeat(60)
const THICK_RULE = '='.repeat(60)

const NEXT_STEP_LABEL: Record<NonNullable<FormState['nextStep']>, string> = {
  PROCEED: 'Proceed to Technical',
  HOLD: 'Hold',
  REJECT: 'Reject',
}

function section(title: string, body: string): string {
  return `${THIN_RULE}\n${title}\n${THIN_RULE}\n${body}`
}

export function generateOutput(formState: FormState): string {
  const { sectionVisibility } = formState
  const blocks: string[] = []

  if (sectionVisibility.overallRecommendation) {
    const lines = [
      `${THICK_RULE}`,
      `OVERALL RECOMMENDATION: ${formState.recommendation ?? 'Not set'}`,
      `${THICK_RULE}`,
    ]
    if (formState.recommendationNotes.trim()) {
      lines.push(formState.recommendationNotes.trim())
    }
    blocks.push(lines.join('\n'))
  }

  if (sectionVisibility.reasonForLeaving) {
    blocks.push(section('REASON FOR LEAVING', formState.reasonForLeaving.trim() || '(none provided)'))
  }

  if (sectionVisibility.communicationLanguage) {
    const lines: string[] = []
    lines.push(`English Level: ${formState.englishLevel || 'Not set'}`)
    if (formState.communicationNotes.trim()) {
      lines.push('', formState.communicationNotes.trim())
    }
    blocks.push(section('COMMUNICATION & LANGUAGE', lines.join('\n')))
  }

  if (sectionVisibility.motivationCultureFit) {
    const lines: string[] = []
    lines.push('Career Goals & Motivation:')
    lines.push(formState.careerGoals.trim() || '(none provided)')

    const values = [...formState.coreValues, ...formState.customValueTags]
    lines.push('', `Values Demonstrated: ${values.length ? values.join(', ') : 'None selected'}`)

    lines.push('', 'Red Flags / Concerns:')
    lines.push(formState.cultureRedFlags.trim() || '(none provided)')

    blocks.push(section('MOTIVATION & CULTURE FIT', lines.join('\n')))
  }

  if (sectionVisibility.technicalBackground) {
    const lines: string[] = []
    lines.push(`Years of Experience: ${formState.yearsOfExperience || 'Not set'}`)
    lines.push('', 'Notes:')
    lines.push(formState.technicalNotes.trim() || '(none provided)')

    lines.push(
      '',
      `AI Tool Usage: ${formState.aiSelectedTools.length ? formState.aiSelectedTools.join(', ') : 'None reported'}`,
    )
    if (formState.aiUseCaseNotes.trim()) {
      lines.push('', 'AI Use-Case Notes:', formState.aiUseCaseNotes.trim())
    }

    blocks.push(section('TECHNICAL BACKGROUND', lines.join('\n')))
  }

  if (sectionVisibility.problemSolvingCollaboration && formState.problemSolvingNotes.trim()) {
    blocks.push(section('PROBLEM-SOLVING & COLLABORATION', formState.problemSolvingNotes.trim()))
  }

  if (sectionVisibility.concernsRedFlags && formState.concernsNotes.trim()) {
    blocks.push(section('CONCERNS / RED FLAGS', formState.concernsNotes.trim()))
  }

  if (sectionVisibility.nextStep) {
    const label = formState.nextStep ? NEXT_STEP_LABEL[formState.nextStep] : 'Not set'
    blocks.push([THICK_RULE, `NEXT STEP: ${label}`, THICK_RULE].join('\n'))
  }

  return blocks.join('\n\n')
}
