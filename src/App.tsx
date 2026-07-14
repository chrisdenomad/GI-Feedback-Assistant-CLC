import { useMemo } from 'react'
import { Header } from './components/layout/Header'
import { ResizablePanels } from './components/layout/ResizablePanels'
import { OverallRecommendation } from './components/form/OverallRecommendation'
import { ReasonForLeaving } from './components/form/ReasonForLeaving'
import { CommunicationLanguage } from './components/form/CommunicationLanguage'
import { MotivationCultureFit } from './components/form/MotivationCultureFit'
import { TechnicalBackground } from './components/form/TechnicalBackground'
import { ProblemSolvingCollaboration } from './components/form/ProblemSolvingCollaboration'
import { ConcernsRedFlags } from './components/form/ConcernsRedFlags'
import { NextStep } from './components/form/NextStep'
import { OutputPreview } from './components/preview/OutputPreview'
import { DraftManager } from './components/preview/DraftManager'
import { useFormState } from './hooks/useFormState'
import { useDarkMode } from './hooks/useDarkMode'
import { useDraft } from './hooks/useDraft'
import { useTemplates } from './hooks/useTemplates'
import { generateOutput } from './utils/generateOutput'
import type { Draft } from './hooks/useDraft'

function App() {
  const {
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
  } = useFormState()

  const { isDark, toggleDarkMode } = useDarkMode()
  const { drafts, saveDraft, deleteDraft } = useDraft()
  const { templates, saveTemplate, updateTemplate, deleteTemplate } = useTemplates()

  const output = useMemo(() => generateOutput(formState), [formState])

  const handleSaveDraft = (label: string) => saveDraft(label, formState)
  const handleLoadDraft = (draft: Draft) => loadFormState(draft.formState)

  return (
    <div className="flex h-screen flex-col bg-slate-50 dark:bg-slate-900">
      <Header isDark={isDark} onToggleDarkMode={toggleDarkMode} />
      <ResizablePanels
        left={
          <div className="space-y-4 p-4">
            <OverallRecommendation
              isVisible={formState.sectionVisibility.overallRecommendation}
              onToggleVisibility={() => toggleSectionVisibility('overallRecommendation')}
              recommendation={formState.recommendation}
              onRecommendationChange={setRecommendation}
              notes={formState.recommendationNotes}
              onNotesChange={setRecommendationNotes}
            />
            <ReasonForLeaving
              isVisible={formState.sectionVisibility.reasonForLeaving}
              onToggleVisibility={() => toggleSectionVisibility('reasonForLeaving')}
              text={formState.reasonForLeaving}
              onTextChange={setReasonForLeaving}
            />
            <CommunicationLanguage
              isVisible={formState.sectionVisibility.communicationLanguage}
              onToggleVisibility={() => toggleSectionVisibility('communicationLanguage')}
              englishLevel={formState.englishLevel}
              onEnglishLevelChange={setEnglishLevel}
              notes={formState.communicationNotes}
              onNotesChange={setCommunicationNotes}
            />
            <MotivationCultureFit
              isVisible={formState.sectionVisibility.motivationCultureFit}
              onToggleVisibility={() => toggleSectionVisibility('motivationCultureFit')}
              careerGoals={formState.careerGoals}
              onCareerGoalsChange={setCareerGoals}
              coreValues={formState.coreValues}
              onToggleCoreValue={toggleCoreValue}
              customTags={formState.customValueTags}
              onAddCustomTag={addCustomValueTag}
              onRemoveCustomTag={removeCustomValueTag}
              redFlags={formState.cultureRedFlags}
              onRedFlagsChange={setCultureRedFlags}
            />
            <TechnicalBackground
              isVisible={formState.sectionVisibility.technicalBackground}
              onToggleVisibility={() => toggleSectionVisibility('technicalBackground')}
              yearsOfExperience={formState.yearsOfExperience}
              onYearsChange={setYearsOfExperience}
              notes={formState.technicalNotes}
              onNotesChange={setTechnicalNotes}
              templates={templates}
              onSaveTemplate={saveTemplate}
              onUpdateTemplate={updateTemplate}
              onDeleteTemplate={deleteTemplate}
              aiCustomTools={formState.aiCustomTools}
              aiSelectedTools={formState.aiSelectedTools}
              onToggleAiTool={toggleAiTool}
              onAddCustomAiTool={addCustomAiTool}
              aiUseCaseNotes={formState.aiUseCaseNotes}
              onAiUseCaseNotesChange={setAiUseCaseNotes}
            />
            <ProblemSolvingCollaboration
              isVisible={formState.sectionVisibility.problemSolvingCollaboration}
              onToggleVisibility={() =>
                toggleSectionVisibility('problemSolvingCollaboration')
              }
              text={formState.problemSolvingNotes}
              onTextChange={setProblemSolvingNotes}
            />
            <ConcernsRedFlags
              isVisible={formState.sectionVisibility.concernsRedFlags}
              onToggleVisibility={() => toggleSectionVisibility('concernsRedFlags')}
              text={formState.concernsNotes}
              onTextChange={setConcernsNotes}
            />
            <NextStep
              isVisible={formState.sectionVisibility.nextStep}
              onToggleVisibility={() => toggleSectionVisibility('nextStep')}
              nextStep={formState.nextStep}
              onNextStepChange={setNextStep}
            />
          </div>
        }
        right={
          <div className="flex h-full flex-col">
            <div className="min-h-0 flex-1">
              <OutputPreview output={output} />
            </div>
            <DraftManager
              drafts={drafts}
              onSave={handleSaveDraft}
              onLoad={handleLoadDraft}
              onDelete={deleteDraft}
              onReset={resetForm}
            />
          </div>
        }
      />
    </div>
  )
}

export default App
