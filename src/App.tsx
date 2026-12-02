import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AdminDashboard } from './components/AdminDashboard';
import { DossierStatusView } from './components/DossierStatusView';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ObservateursLogo } from './components/ObservateursLogo';
import { StepperHeader } from './components/StepperHeader';
import { Step1Welcome } from './components/steps/Step1Welcome';
import { Step2Discovery } from './components/steps/Step2Discovery';
import { Step3Charter } from './components/steps/Step3Charter';
import { Step4Regulations } from './components/steps/Step4Regulations';
import { Step5Sections } from './components/steps/Step5Sections';
import { Step6EngagementForm } from './components/steps/Step6EngagementForm';
import { Step7ReviewSubmit } from './components/steps/Step7ReviewSubmit';
import {
  getAdminPublicStatus,
  getDossierByReference,
  getOfficialDocument,
  resubmitEngagementDossier,
  submitEngagementDossier,
} from './services/eobsService';
import {
  EobsDossier,
  EobsDossierFormPayload,
  EobsOfficialDocument,
  EobsProgress,
  TECHNICAL_SECTIONS,
  TechnicalSectionName,
} from './types/eobs';

type AppMode = 'journey' | 'admin';

const PROGRESS_STORAGE_KEY = 'eobs_journey_progress';
const DOSSIER_REF_STORAGE_KEY = 'eobs_dossier_ref';

const DEFAULT_PROGRESS: EobsProgress = {
  currentStep: 1,
  completedSteps: [],
  inspectedSections: [],
  charterAcknowledged: false,
  regulationsAcknowledged: false,
};

function loadLocalProgress(): EobsProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<EobsProgress>;
    return {
      currentStep:
        typeof parsed.currentStep === 'number' &&
        parsed.currentStep >= 1 &&
        parsed.currentStep <= 6
          ? parsed.currentStep
          : 1,
      completedSteps: Array.isArray(parsed.completedSteps)
        ? parsed.completedSteps.filter((n): n is number => typeof n === 'number')
        : [],
      inspectedSections: Array.isArray(parsed.inspectedSections)
        ? parsed.inspectedSections.filter((s): s is TechnicalSectionName =>
            (TECHNICAL_SECTIONS as readonly string[]).includes(s)
          )
        : [],
      charterAcknowledged: Boolean(parsed.charterAcknowledged),
      regulationsAcknowledged: Boolean(parsed.regulationsAcknowledged),
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function computeUnlockedMaxBaseStep(progress: EobsProgress): number {
  if (!progress.completedSteps.includes(1)) return 1;
  if (!progress.completedSteps.includes(2)) return 2;
  if (!progress.completedSteps.includes(3) || !progress.charterAcknowledged) return 3;
  if (!progress.completedSteps.includes(4) || !progress.regulationsAcknowledged) return 4;
  if (
    !progress.completedSteps.includes(5) ||
    !TECHNICAL_SECTIONS.every((sec) => progress.inspectedSections.includes(sec))
  ) {
    return 5;
  }
  return 6;
}

function isAdminAccessUrl(): boolean {
  if (typeof window === 'undefined') return false;
  const cleanPath = window.location.pathname.replace(/\/+$/, '');
  const hash = window.location.hash.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  return (
    cleanPath === '/admin' ||
    hash === '#admin' ||
    hash === '#/admin' ||
    params.has('admin')
  );
}

export default function App() {
  const [mode, setMode] = useState<AppMode>(() => (isAdminAccessUrl() ? 'admin' : 'journey'));
  const [adminConfigured, setAdminConfigured] = useState<boolean | null>(null);

  const [progress, setProgress] = useState<EobsProgress>(() => loadLocalProgress());
  const [dossier, setDossier] = useState<EobsDossier | null>(null);
  const [pendingDraft, setPendingDraft] = useState<EobsDossierFormPayload | null>(null);
  const [isReviewStep, setIsReviewStep] = useState(false);
  const [justSubmitted, setJustSubmitted] = useState(false);
  const [isResubmitting, setIsResubmitting] = useState(false);

  const [charterDoc, setCharterDoc] = useState<EobsOfficialDocument | null>(null);
  const [regulationsDoc, setRegulationsDoc] = useState<EobsOfficialDocument | null>(null);

  const loadConfigAndDocuments = useCallback(async () => {
    try {
      const [status, charter, regulations] = await Promise.all([
        getAdminPublicStatus(),
        getOfficialDocument('charter'),
        getOfficialDocument('regulations'),
      ]);
      setAdminConfigured(status.adminConfigured);
      setCharterDoc(charter);
      setRegulationsDoc(regulations);
    } catch {
      setAdminConfigured(false);
    }
  }, []);

  useEffect(() => {
    void loadConfigAndDocuments();

    const savedDossierRef = localStorage.getItem(DOSSIER_REF_STORAGE_KEY);
    if (savedDossierRef) {
      void getDossierByReference(savedDossierRef)
        .then((existingDossier) => {
          if (existingDossier) {
            setDossier(existingDossier);
            setIsReviewStep(progress.currentStep === 6);
          } else {
            localStorage.removeItem(DOSSIER_REF_STORAGE_KEY);
          }
        })
        .catch(() => {
          // Non-fatal: keep participant on discovery flow
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadConfigAndDocuments]);

  useEffect(() => {
    const syncModeFromUrl = () => {
      setMode(isAdminAccessUrl() ? 'admin' : 'journey');
    };
    window.addEventListener('hashchange', syncModeFromUrl);
    window.addEventListener('popstate', syncModeFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncModeFromUrl);
      window.removeEventListener('popstate', syncModeFromUrl);
    };
  }, []);

  const handleBackToJourney = useCallback(() => {
    setMode('journey');
    if (typeof window !== 'undefined' && isAdminAccessUrl()) {
      const targetPath =
        window.location.pathname.replace(/\/+$/, '') === '/admin' ? '/' : window.location.pathname;
      const params = new URLSearchParams(window.location.search);
      params.delete('admin');
      const queryStr = params.toString();
      window.history.replaceState(null, '', `${targetPath}${queryStr ? `?${queryStr}` : ''}`);
    }
  }, []);

  const unlockedMaxVisualStep = useMemo(() => {
    const baseMax = computeUnlockedMaxBaseStep(progress);
    if (baseMax === 6 && (pendingDraft !== null || dossier !== null)) {
      return 7;
    }
    return baseMax;
  }, [progress, pendingDraft, dossier]);

  const activeVisualStep = useMemo(() => {
    if (progress.currentStep === 6 && (isReviewStep || (dossier && !isResubmitting))) {
      return 7;
    }
    return progress.currentStep;
  }, [progress, isReviewStep, dossier, isResubmitting]);

  const completedVisualSteps = useMemo(() => {
    const base = [...progress.completedSteps];
    if (dossier && !base.includes(7)) {
      base.push(7);
    }
    return base;
  }, [progress, dossier]);

  const persistProgressUpdate = useCallback((next: EobsProgress) => {
    setProgress(next);
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota issues
    }
  }, []);

  const handleCompleteStep = useCallback(
    (stepNumber: number, nextStep: number, extra?: Partial<EobsProgress>) => {
      const completed = Array.from(new Set([...progress.completedSteps, stepNumber]));
      const updated: EobsProgress = {
        ...progress,
        ...extra,
        completedSteps: completed,
        currentStep: nextStep,
      };
      setIsReviewStep(false);
      persistProgressUpdate(updated);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [progress, persistProgressUpdate]
  );

  const handleSelectStep = useCallback(
    (visualStep: number) => {
      if (visualStep > unlockedMaxVisualStep) return;

      if (visualStep === 7) {
        setIsReviewStep(true);
        setIsResubmitting(false);
        persistProgressUpdate({ ...progress, currentStep: 6 });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      setIsReviewStep(false);
      if (visualStep === 6 && dossier && dossier.status === 'À compléter') {
        setIsResubmitting(true);
      } else {
        setIsResubmitting(false);
      }
      persistProgressUpdate({ ...progress, currentStep: visualStep });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [progress, unlockedMaxVisualStep, dossier, persistProgressUpdate]
  );

  const handleInspectSection = useCallback(
    (section: TechnicalSectionName) => {
      if (progress.inspectedSections.includes(section)) return;
      const updated: EobsProgress = {
        ...progress,
        inspectedSections: [...progress.inspectedSections, section],
      };
      persistProgressUpdate(updated);
    },
    [progress, persistProgressUpdate]
  );

  const handleProceedToReview = useCallback((payload: EobsDossierFormPayload) => {
    setPendingDraft(payload);
    setIsReviewStep(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleConfirmSubmit = useCallback(async () => {
    if (!pendingDraft) return;

    if (isResubmitting && dossier?.status === 'À compléter') {
      await resubmitEngagementDossier(dossier.code, pendingDraft);
      const refreshed = await getDossierByReference(dossier.code);
      setDossier(refreshed);
      setIsResubmitting(false);
      setPendingDraft(null);
      setJustSubmitted(true);
    } else {
      const created = await submitEngagementDossier(pendingDraft);
      setDossier(created);
      localStorage.setItem(DOSSIER_REF_STORAGE_KEY, created.code);
      setPendingDraft(null);
      setJustSubmitted(true);
      const completed = Array.from(new Set([...progress.completedSteps, 6]));
      persistProgressUpdate({
        ...progress,
        completedSteps: completed,
        currentStep: 6,
      });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pendingDraft, isResubmitting, dossier, progress, persistProgressUpdate]);

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#F3EAD8] text-[#0F204B] pb-16 md:pb-0">
        <StepperHeader
          mode={mode}
          activeVisualStep={activeVisualStep}
          completedVisualSteps={completedVisualSteps}
          unlockedMaxVisualStep={unlockedMaxVisualStep}
          hasExistingDossier={Boolean(dossier)}
          onSelectStep={handleSelectStep}
          onBackToJourney={handleBackToJourney}
        />

        <div className="flex-1">
          {mode === 'admin' && (
            <AdminDashboard
              adminConfigured={adminConfigured}
              onAdminConfigured={() => setAdminConfigured(true)}
              onDocumentsUpdated={() => void loadConfigAndDocuments()}
            />
          )}

          {mode === 'journey' && (
            <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
              {dossier && !isResubmitting && activeVisualStep === 7 ? (
                <DossierStatusView
                  dossier={dossier}
                  justSubmitted={justSubmitted}
                  onEditResubmit={() => {
                    setIsResubmitting(true);
                    setIsReviewStep(false);
                    setPendingDraft(null);
                  }}
                  onReviewContentSteps={() => handleSelectStep(1)}
                />
              ) : (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`step-${activeVisualStep}-${isResubmitting ? 'resubmit' : 'view'}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {activeVisualStep === 1 && (
                      <Step1Welcome
                        isCompleted={progress.completedSteps.includes(1)}
                        onCompleteStep={() => handleCompleteStep(1, 2)}
                        hasExistingDossier={Boolean(dossier)}
                        onJumpToTrack={() => handleSelectStep(7)}
                      />
                    )}

                    {activeVisualStep === 2 && (
                      <Step2Discovery
                        isCompleted={progress.completedSteps.includes(2)}
                        onBack={() => handleSelectStep(1)}
                        onCompleteStep={() => handleCompleteStep(2, 3)}
                      />
                    )}

                    {activeVisualStep === 3 && (
                      <Step3Charter
                        charterDoc={charterDoc}
                        acknowledged={progress.charterAcknowledged}
                        onBack={() => handleSelectStep(2)}
                        onCompleteStep={() =>
                          handleCompleteStep(3, 4, { charterAcknowledged: true })
                        }
                      />
                    )}

                    {activeVisualStep === 4 && (
                      <Step4Regulations
                        regulationsDoc={regulationsDoc}
                        acknowledged={progress.regulationsAcknowledged}
                        onBack={() => handleSelectStep(3)}
                        onCompleteStep={() =>
                          handleCompleteStep(4, 5, { regulationsAcknowledged: true })
                        }
                      />
                    )}

                    {activeVisualStep === 5 && (
                      <Step5Sections
                        inspectedSections={progress.inspectedSections}
                        onInspectSection={handleInspectSection}
                        onBack={() => handleSelectStep(4)}
                        onCompleteStep={() => handleCompleteStep(5, 6)}
                      />
                    )}

                    {activeVisualStep === 6 && (
                      <Step6EngagementForm
                        initialValues={pendingDraft ?? dossier ?? undefined}
                        isResubmission={isResubmitting}
                        adminComment={dossier?.adminComment}
                        onBack={() => {
                          if (isResubmitting) {
                            setIsResubmitting(false);
                            setIsReviewStep(true);
                          } else {
                            handleSelectStep(5);
                          }
                        }}
                        onProceedToReview={handleProceedToReview}
                      />
                    )}

                    {activeVisualStep === 7 && pendingDraft && (
                      <Step7ReviewSubmit
                        draft={pendingDraft}
                        isResubmission={isResubmitting}
                        onBackToEdit={() => setIsReviewStep(false)}
                        onConfirmSubmit={handleConfirmSubmit}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              )}

              {dossier && activeVisualStep !== 7 && (
                <div className="mt-8 p-4 sm:p-5 bg-white border border-[#ECE5D8] rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
                  <p className="text-xs sm:text-sm text-[#556075]">
                    Votre dossier (<span className="font-mono text-[#139AB8]">{dossier.code}</span>)
                    a bien été envoyé — Statut :{' '}
                    <strong className="text-[#0F204B]">{dossier.status}</strong>
                  </p>
                  <button
                    type="button"
                    onClick={() => handleSelectStep(7)}
                    className="min-h-[40px] text-xs sm:text-sm font-semibold text-[#1546C2] hover:text-[#1138A0] cursor-pointer text-left sm:text-right whitespace-nowrap"
                  >
                    Suivre mon dossier
                  </button>
                </div>
              )}
            </main>
          )}
        </div>

        <footer className="border-t border-[#DDD0B7] bg-[#EAE0CC]/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#5B6478]">
            <div className="flex items-center gap-2.5">
              <ObservateursLogo size={28} />
              <p className="font-semibold text-[#0F204B]">
                E-OBS&apos;BLUE · Les Observateurs Bleus — LA COM RÉGIONALE
              </p>
            </div>
            <p>Espace de découverte et d&apos;engagement de l&apos;équipe</p>
          </div>
        </footer>
      </div>
    </ErrorBoundary>
  );
}
