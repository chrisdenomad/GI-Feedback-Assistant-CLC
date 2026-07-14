import { useCallback, useState } from 'react'

export type RecommendationValue = 'YES' | 'MAYBE' | 'NO'
export type EnglishLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
export type NextStepValue = 'PROCEED' | 'HOLD' | 'REJECT'
export type CoreValue =
  | 'Growth Mindset'
  | 'Engineering Excellence'
  | 'Ownership & Accountability'

export const CORE_VALUES: CoreValue[] = [
  'Growth Mindset',
  'Engineering Excellence',
  'Ownership & Accountability',
]

export const AI_TOOLS = [
  'GitHub Copilot',
  'Claude Code',
  'Cursor',
  'ChatGPT',
  'Gemini',
  'Codeium',
  'Tabnine',
  'Amazon Q',
  'Windsurf',
  'Antigravity',
]

export type SectionKey =
  | 'overallRecommendation'
  | 'reasonForLeaving'
  | 'communicationLanguage'
  | 'motivationCultureFit'
  | 'technicalBackground'
  | 'problemSolvingCollaboration'
  | 'concernsRedFlags'
  | 'nextStep'

export interface FormState {
  sectionVisibility: Record<SectionKey, boolean>

  recommendation: RecommendationValue | null
  recommendationNotes: string

  reasonForLeaving: string

  englishLevel: EnglishLevel | ''
  communicationNotes: string

  careerGoals: string
  coreValues: CoreValue[]
  customValueTags: string[]
  cultureRedFlags: string

  yearsOfExperience: string
  technicalNotes: string
  aiCustomTools: string[]
  aiSelectedTools: string[]
  aiUseCaseNotes: string

  problemSolvingNotes: string

  concernsNotes: string

  nextStep: NextStepValue | null
}

export function getDefaultFormState(): FormState {
  return {
    sectionVisibility: {
      overallRecommendation: true,
      reasonForLeaving: true,
      communicationLanguage: true,
      motivationCultureFit: true,
      technicalBackground: true,
      problemSolvingCollaboration: true,
      concernsRedFlags: true,
      nextStep: true,
    },
    recommendation: null,
    recommendationNotes: '',
    reasonForLeaving: '',
    englishLevel: '',
    communicationNotes: '',
    careerGoals: '',
    coreValues: [],
    customValueTags: [],
    cultureRedFlags: '',
    yearsOfExperience: '',
    technicalNotes: '',
    aiCustomTools: [],
    aiSelectedTools: [],
    aiUseCaseNotes: '',
    problemSolvingNotes: '',
    concernsNotes: '',
    nextStep: null,
  }
}

export function useFormState() {
  const [formState, setFormState] = useState<FormState>(getDefaultFormState)

  const toggleSectionVisibility = useCallback((section: SectionKey) => {
    setFormState((s) => ({
      ...s,
      sectionVisibility: {
        ...s.sectionVisibility,
        [section]: !s.sectionVisibility[section],
      },
    }))
  }, [])

  const setRecommendation = useCallback((value: RecommendationValue) => {
    setFormState((s) => ({ ...s, recommendation: value }))
  }, [])

  const setRecommendationNotes = useCallback((value: string) => {
    setFormState((s) => ({ ...s, recommendationNotes: value }))
  }, [])

  const setReasonForLeaving = useCallback((value: string) => {
    setFormState((s) => ({ ...s, reasonForLeaving: value }))
  }, [])

  const setEnglishLevel = useCallback((value: EnglishLevel) => {
    setFormState((s) => ({ ...s, englishLevel: value }))
  }, [])

  const setCommunicationNotes = useCallback((value: string) => {
    setFormState((s) => ({ ...s, communicationNotes: value }))
  }, [])

  const setCareerGoals = useCallback((value: string) => {
    setFormState((s) => ({ ...s, careerGoals: value }))
  }, [])

  const toggleCoreValue = useCallback((value: CoreValue) => {
    setFormState((s) => ({
      ...s,
      coreValues: s.coreValues.includes(value)
        ? s.coreValues.filter((v) => v !== value)
        : [...s.coreValues, value],
    }))
  }, [])

  const addCustomValueTag = useCallback((tag: string) => {
    const trimmed = tag.trim()
    if (!trimmed) return
    setFormState((s) =>
      s.customValueTags.includes(trimmed)
        ? s
        : { ...s, customValueTags: [...s.customValueTags, trimmed] },
    )
  }, [])

  const removeCustomValueTag = useCallback((tag: string) => {
    setFormState((s) => ({
      ...s,
      customValueTags: s.customValueTags.filter((t) => t !== tag),
    }))
  }, [])

  const setCultureRedFlags = useCallback((value: string) => {
    setFormState((s) => ({ ...s, cultureRedFlags: value }))
  }, [])

  const setYearsOfExperience = useCallback((value: string) => {
    setFormState((s) => ({ ...s, yearsOfExperience: value }))
  }, [])

  const setTechnicalNotes = useCallback((value: string) => {
    setFormState((s) => ({ ...s, technicalNotes: value }))
  }, [])

  const toggleAiTool = useCallback((tool: string) => {
    setFormState((s) => ({
      ...s,
      aiSelectedTools: s.aiSelectedTools.includes(tool)
        ? s.aiSelectedTools.filter((t) => t !== tool)
        : [...s.aiSelectedTools, tool],
    }))
  }, [])

  const addCustomAiTool = useCallback((tool: string) => {
    const trimmed = tool.trim()
    if (!trimmed) return
    setFormState((s) => {
      const aiCustomTools = s.aiCustomTools.includes(trimmed)
        ? s.aiCustomTools
        : [...s.aiCustomTools, trimmed]
      const aiSelectedTools = s.aiSelectedTools.includes(trimmed)
        ? s.aiSelectedTools
        : [...s.aiSelectedTools, trimmed]
      return { ...s, aiCustomTools, aiSelectedTools }
    })
  }, [])

  const setAiUseCaseNotes = useCallback((value: string) => {
    setFormState((s) => ({ ...s, aiUseCaseNotes: value }))
  }, [])

  const setProblemSolvingNotes = useCallback((value: string) => {
    setFormState((s) => ({ ...s, problemSolvingNotes: value }))
  }, [])

  const setConcernsNotes = useCallback((value: string) => {
    setFormState((s) => ({ ...s, concernsNotes: value }))
  }, [])

  const setNextStep = useCallback((value: NextStepValue) => {
    setFormState((s) => ({ ...s, nextStep: value }))
  }, [])

  const resetForm = useCallback(() => {
    setFormState(getDefaultFormState())
  }, [])

  const loadFormState = useCallback((state: FormState) => {
    setFormState(state)
  }, [])

  return {
    formState,
    toggleSectionVisibility,
    setRecommendation,
    setRecommendationNotes,
    setReasonForLeaving,
    setEnglishLevel,
    setCommunicationNotes,
    setCareerGoals,
    toggleCoreValue,
    addCustomValueTag,
    removeCustomValueTag,
    setCultureRedFlags,
    setYearsOfExperience,
    setTechnicalNotes,
    toggleAiTool,
    addCustomAiTool,
    setAiUseCaseNotes,
    setProblemSolvingNotes,
    setConcernsNotes,
    setNextStep,
    resetForm,
    loadFormState,
  }
}
