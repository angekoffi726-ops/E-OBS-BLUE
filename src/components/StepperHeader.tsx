import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Compass,
  FileCheck2,
  Home,
  Layers,
  Lock,
  X,
} from 'lucide-react';
import { JOURNEY_STEPS } from '../data/eobsContent';
import { ObservateursLogo } from './ObservateursLogo';

interface StepperHeaderProps {
  mode: 'journey' | 'admin';
  activeVisualStep: number;
  completedVisualSteps: number[];
  unlockedMaxVisualStep: number;
  hasExistingDossier: boolean;
  onSelectStep: (step: number) => void;
  onBackToJourney: () => void;
}

export const StepperHeader: React.FC<StepperHeaderProps> = ({
  mode,
  activeVisualStep,
  completedVisualSteps,
  unlockedMaxVisualStep,
  hasExistingDossier,
  onSelectStep,
  onBackToJourney,
}) => {
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  const currentStepDef =
    JOURNEY_STEPS.find((s) => s.number === activeVisualStep) ?? JOURNEY_STEPS[0];

  const handleMobileJump = (stepNumber: number) => {
    setMobileSheetOpen(false);
    onSelectStep(stepNumber);
  };

  return (
    <>
      {/* Warm Beige Sticky Top Bar (3-zone contract) */}
      <header className="sticky top-0 z-30 bg-[#F3EAD8]/95 backdrop-blur-md text-[#0F204B] border-b border-[#DDD0B7]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Official circular logo + wordmark */}
          <button
            type="button"
            onClick={mode === 'admin' ? onBackToJourney : () => onSelectStep(1)}
            className="flex items-center gap-2.5 shrink-0 cursor-pointer text-left"
          >
            <ObservateursLogo size={36} />
            <span className="font-display font-extrabold text-base sm:text-lg tracking-tight whitespace-nowrap shrink-0 text-[#0F204B] inline-flex items-center gap-1">
              <span>
                E-OBS&apos;<span className="text-[#1546C2]">BLUE</span>
              </span>
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[#F7BA41] -mt-3 inline-block"
              />
            </span>
          </button>

          {/* Zone 2: Clean desktop context */}
          <nav
            aria-label="Contexte institutionnel"
            className="hidden md:flex items-center gap-3 text-sm text-[#5B6478]"
          >
            <span className="whitespace-nowrap shrink-0 font-semibold text-[#1546C2]">
              LA COM RÉGIONALE
            </span>
            <span aria-hidden="true" className="text-[#CBBFA8]">
              ·
            </span>
            <span className="whitespace-nowrap shrink-0 text-[#0F204B] font-medium">
              Les Observateurs Bleus
            </span>
          </nav>

          {/* Zone 3: Contextual action (hidden on candidate journey) */}
          <div className="flex items-center shrink-0">
            {mode === 'admin' && (
              <button
                type="button"
                onClick={onBackToJourney}
                className="inline-flex items-center justify-center gap-2 min-h-[38px] px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#1546C2] bg-[#FFFDF9] hover:bg-[#EFE6D5] border border-[#D8C9AF] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1546C2]"
              >
                <ArrowLeft className="w-4 h-4 text-[#139AB8]" />
                <span>Retour au parcours</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Journey Progression Strip (in normal flow to keep mobile sticky height <= 15%) */}
      {mode === 'journey' && (
        <div className="bg-[#EAE0CC]/85 border-b border-[#DDD0B7]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-3.5">
            {/* Mobile Compact Progress Pill Bar */}
            <div className="flex items-center justify-between gap-3 md:hidden">
              <button
                type="button"
                onClick={() => setMobileSheetOpen(true)}
                className="flex-1 min-h-[44px] bg-white border border-[#E5DEC9] rounded-2xl px-3.5 py-2 flex items-center justify-between gap-3 text-left shadow-xs cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-7 h-7 rounded-full bg-[#1546C2] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                    0{activeVisualStep}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-[#139AB8] font-semibold tabular-nums">
                      Étape {activeVisualStep} sur {JOURNEY_STEPS.length}
                    </p>
                    <p className="font-display text-xs font-bold text-[#0F204B] truncate">
                      {currentStepDef.shortTitle}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#1546C2] shrink-0">
                  Étapes
                </span>
              </button>
            </div>

            <div className="w-full h-1.5 bg-[#E8E0D1] rounded-full overflow-hidden mt-2.5 md:hidden">
              <div
                className="h-full bg-gradient-to-r from-[#1546C2] via-[#139AB8] to-[#F7BA41] transition-all duration-300 rounded-full"
                style={{
                  width: `${(activeVisualStep / JOURNEY_STEPS.length) * 100}%`,
                }}
              />
            </div>

            {/* Desktop Horizontal 7-Step Bar */}
            <ol className="hidden md:grid grid-cols-7 gap-2">
              {JOURNEY_STEPS.map((step) => {
                const isCompleted = completedVisualSteps.includes(step.number);
                const isActive = activeVisualStep === step.number;
                const isLocked = step.number > unlockedMaxVisualStep;

                return (
                  <li key={step.number}>
                    <button
                      type="button"
                      disabled={isLocked}
                      onClick={() => onSelectStep(step.number)}
                      title={
                        isLocked
                          ? `Terminez d'abord les étapes précédentes pour ouvrir l'étape ${step.number}`
                          : step.title
                      }
                      className={`w-full min-h-[46px] flex items-center gap-2 px-2.5 py-2 rounded-2xl text-left transition-all ${
                        isActive
                          ? 'bg-[#1546C2] text-white shadow-sm'
                          : isCompleted
                            ? 'bg-white text-[#0F204B] hover:bg-[#FFFDF9] cursor-pointer border border-[#DFD6C5]'
                            : isLocked
                              ? 'bg-[#E2D6BF] text-[#8E96A8] cursor-not-allowed border border-transparent'
                              : 'bg-white/80 text-[#0F204B] hover:bg-white cursor-pointer border border-[#E6DFD2]'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-mono tabular-nums shrink-0 ${
                          isActive
                            ? 'bg-[#F7BA41] text-[#0F204B] font-bold'
                            : isCompleted
                              ? 'bg-[#139AB8] text-white'
                              : 'bg-[#F3EAD8] text-[#1546C2] border border-[#E2D9C8]'
                        }`}
                      >
                        {isCompleted && !isActive ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : isLocked ? (
                          <Lock className="w-3 h-3 text-[#8E96A8]" />
                        ) : (
                          `0${step.number}`
                        )}
                      </span>
                      <span className="text-xs font-semibold truncate">{step.shortTitle}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      )}

      {/* Mobile Fixed Thumb-Zone Bottom Navigation Bar (Ponté-inspired) */}
      {mode === 'journey' && (
        <nav
          aria-label="Navigation mobile"
          className="fixed bottom-0 left-0 right-0 z-30 md:hidden bg-white/95 backdrop-blur-md border-t border-[#EAE2D3] h-[58px] px-3 grid grid-cols-4 items-center"
        >
          <button
            type="button"
            onClick={() => handleMobileJump(1)}
            className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] cursor-pointer ${
              activeVisualStep === 1 ? 'text-[#1546C2]' : 'text-[#5B6478]'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px] font-semibold">Accueil</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileSheetOpen(true)}
            className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] cursor-pointer ${
              mobileSheetOpen ? 'text-[#1546C2]' : 'text-[#5B6478]'
            }`}
          >
            <Layers className="w-5 h-5" />
            <span className="text-[10px] font-semibold">
              Parcours ({activeVisualStep}/7)
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              handleMobileJump(
                unlockedMaxVisualStep >= 5 ? Math.min(5, unlockedMaxVisualStep) : unlockedMaxVisualStep
              )
            }
            className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] cursor-pointer ${
              activeVisualStep === 5 ? 'text-[#1546C2]' : 'text-[#5B6478]'
            }`}
          >
            <Compass className="w-5 h-5" />
            <span className="text-[10px] font-semibold">Sections</span>
          </button>

          <button
            type="button"
            onClick={() =>
              hasExistingDossier && unlockedMaxVisualStep === 7
                ? handleMobileJump(7)
                : handleMobileJump(unlockedMaxVisualStep)
            }
            className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] cursor-pointer ${
              activeVisualStep >= 6 ? 'text-[#1546C2]' : 'text-[#5B6478]'
            }`}
          >
            <FileCheck2 className="w-5 h-5" />
            <span className="text-[10px] font-semibold">
              {hasExistingDossier ? 'Dossier' : 'Continuer'}
            </span>
          </button>
        </nav>
      )}

      {/* Mobile Bottom Sheet Step Selector */}
      {mode === 'journey' && mobileSheetOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex items-end justify-center bg-[#0F204B]/40 backdrop-blur-xs">
          <div className="w-full bg-[#F3EAD8] rounded-t-3xl border-t border-[#E5DEC9] p-5 pb-7 space-y-4 max-h-[82vh] overflow-y-auto shadow-xl">
            <div className="w-10 h-1.5 bg-[#D7CEBE] rounded-full mx-auto" />
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-mono text-[#139AB8] font-semibold">
                  PROGRESSION E-OBS&apos;BLUE
                </p>
                <h2 className="font-display text-base font-bold text-[#0F204B]">
                  Les 7 étapes du parcours
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                aria-label="Fermer le menu des étapes"
                className="w-10 h-10 rounded-full bg-white border border-[#E5DEC9] flex items-center justify-center text-[#0F204B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              {JOURNEY_STEPS.map((step) => {
                const isCompleted = completedVisualSteps.includes(step.number);
                const isActive = activeVisualStep === step.number;
                const isLocked = step.number > unlockedMaxVisualStep;

                return (
                  <button
                    key={step.number}
                    type="button"
                    disabled={isLocked}
                    onClick={() => handleMobileJump(step.number)}
                    className={`w-full min-h-[54px] px-4 py-3 rounded-2xl flex items-center justify-between gap-3 text-left transition-colors ${
                      isActive
                        ? 'bg-[#1546C2] text-white'
                        : isCompleted
                          ? 'bg-white border border-[#E2D9C8] text-[#0F204B] cursor-pointer'
                          : isLocked
                            ? 'bg-[#E3D7C1] text-[#8E96A8] cursor-not-allowed'
                            : 'bg-white border border-[#E8E1D4] text-[#0F204B] cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono shrink-0 tabular-nums ${
                          isActive
                            ? 'bg-[#F7BA41] text-[#0F204B] font-bold'
                            : isCompleted
                              ? 'bg-[#139AB8] text-white'
                              : 'bg-[#F3EAD8] text-[#1546C2]'
                        }`}
                      >
                        {isCompleted && !isActive ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : isLocked ? (
                          <Lock className="w-3.5 h-3.5" />
                        ) : (
                          `0${step.number}`
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold truncate">{step.shortTitle}</p>
                        <p
                          className={`text-xs truncate ${
                            isActive ? 'text-blue-100' : 'text-[#647084]'
                          }`}
                        >
                          {step.subtitle}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
