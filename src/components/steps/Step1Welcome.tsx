import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Compass,
  FileCheck2,
  Layers,
  Send,
} from 'lucide-react';
import { JOURNEY_STEPS } from '../../data/eobsContent';
import { ObservateursLogo } from '../ObservateursLogo';

interface Step1WelcomeProps {
  isCompleted: boolean;
  onCompleteStep: () => void;
  onJumpToTrack?: () => void;
  hasExistingDossier?: boolean;
}

const STEP_TILE_THEMES = [
  { bg: 'bg-[#DCEBFA]', iconColor: 'text-[#1546C2]', icon: <Compass className="w-4 h-4" /> },
  { bg: 'bg-[#FBF0C9]', iconColor: 'text-[#B57B0A]', icon: <Award className="w-4 h-4" /> },
  { bg: 'bg-[#DFF4F8]', iconColor: 'text-[#139AB8]', icon: <BookOpen className="w-4 h-4" /> },
  { bg: 'bg-[#FCE3CC]', iconColor: 'text-[#C8641E]', icon: <FileCheck2 className="w-4 h-4" /> },
  { bg: 'bg-[#E9E7FA]', iconColor: 'text-[#4B44A8]', icon: <Layers className="w-4 h-4" /> },
  { bg: 'bg-[#E1F0DC]', iconColor: 'text-[#2C6E3B]', icon: <ClipboardList className="w-4 h-4" /> },
  { bg: 'bg-[#F9E4E4]', iconColor: 'text-[#A24040]', icon: <Send className="w-4 h-4" /> },
];

export const Step1Welcome: React.FC<Step1WelcomeProps> = ({
  isCompleted,
  onCompleteStep,
  onJumpToTrack,
  hasExistingDossier = false,
}) => {
  const [imageBroken, setImageBroken] = useState(false);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Ponté-Inspired Warm Cream Welcome Card with Organic Royal Blue & Golden Corner Shapes */}
      <section className="relative bg-white border border-[#ECE5D8] rounded-[28px] overflow-hidden shadow-[0_10px_34px_-12px_rgba(15,32,75,0.08)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -left-16 w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-[#1546C2]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 right-12 lg:right-[42%] w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-[#F7BA41]/85"
        />

        <div className="relative grid lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-10 pt-10 sm:pt-12 flex flex-col justify-between space-y-6 bg-gradient-to-br from-[#FFFDF9]/90 via-white/95 to-[#F5EFE2]/95">
            <div className="space-y-5">
              {/* Official Logo + E-OBS'BLUE Wordmark Lockup */}
              <div className="flex items-center gap-4 pt-2">
                <ObservateursLogo size={80} />
                <div className="space-y-1">
                  <p className="font-mono text-xs font-semibold text-[#139AB8]">
                    Étape 01 / 07 · Bienvenue
                  </p>
                  <p className="font-display text-lg sm:text-xl font-extrabold text-[#1546C2] tracking-tight inline-flex items-center gap-1">
                    <span>E-OBS&apos;BLUE</span>
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full bg-[#F7BA41] -mt-3 inline-block"
                    />
                  </p>
                  <p className="text-xs font-medium text-[#5B6478]">
                    Les Observateurs Bleus · LA COM RÉGIONALE
                  </p>
                </div>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0F204B] text-balance leading-[1.15]">
                Bienvenue dans E-OBS&apos;BLUE.
              </h1>

              <p className="text-sm sm:text-base text-[#1E2B4D] leading-relaxed">
                Vous avez été contacté(e) par le Chef d&apos;équipe des{' '}
                <strong className="font-semibold text-[#0F204B]">Observateurs Bleus</strong> et
                avez manifesté votre disponibilité de principe pour rejoindre l&apos;équipe au sein
                de <strong className="font-semibold text-[#1546C2]">LA COM RÉGIONALE</strong>.
              </p>

              <p className="text-sm text-[#556075] leading-relaxed">
                E-OBS&apos;BLUE vous aide à préparer votre engagement. Vous allez découvrir notre
                équipe, lire la charte et le règlement, puis choisir votre section.
              </p>
            </div>

            <div className="pt-4 border-t border-[#EFE8DC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs text-[#5B6478]">
                {isCompleted ? (
                  <span className="inline-flex items-center gap-1.5 text-[#139AB8] font-semibold">
                    <CheckCircle2 className="w-4 h-4" />
                    Étape terminée
                  </span>
                ) : (
                  <span>Votre progression est gardée à chaque étape.</span>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                {hasExistingDossier && onJumpToTrack && (
                  <button
                    type="button"
                    onClick={onJumpToTrack}
                    className="min-h-[48px] inline-flex items-center justify-center px-5 py-2.5 bg-white border border-[#DFD6C5] hover:bg-[#F5EFE2] text-[#1546C2] text-xs sm:text-sm font-semibold rounded-full transition-colors cursor-pointer"
                  >
                    Suivre mon dossier
                  </button>
                )}

                <button
                  type="button"
                  onClick={onCompleteStep}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3 bg-[#1546C2] hover:bg-[#1138A0] text-white text-sm font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
                >
                  <span>Commencer</span>
                  <ArrowRight className="w-4 h-4 text-[#F7BA41]" />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 p-4 sm:p-6 lg:p-6 bg-[#EFE6D5] flex items-center justify-center">
            <div className="w-full h-full min-h-[220px] rounded-3xl overflow-hidden border border-[#DECFA9] bg-[#E8DCC6]">
              {!imageBroken ? (
                <img
                  src="/assets/aistudio/image_e0613792.png"
                  alt="Membre des Observateurs Bleus en uniforme officiel"
                  referrerPolicy="no-referrer"
                  onError={() => setImageBroken(true)}
                  className="w-full h-full object-cover object-[center_18%]"
                />
              ) : (
                <div className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#1546C2] to-[#139AB8] text-white">
                  <ObservateursLogo size={72} />
                  <p className="mt-4 font-display font-bold text-base">
                    Les Observateurs Bleus
                  </p>
                  <p className="text-xs text-blue-100 mt-1">LA COM RÉGIONALE</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Ponté-Style Soft Pastel Category Grid for the 7 Steps */}
      <section className="bg-white border border-[#ECE5D8] rounded-[28px] p-5 sm:p-8 space-y-5 shadow-[0_8px_28px_-12px_rgba(15,32,75,0.06)]">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-base sm:text-lg font-bold text-[#0F204B]">
            Les sept étapes de votre parcours
          </h2>
          <span className="text-xs font-mono text-[#1546C2] font-semibold tabular-nums">
            01 → 07
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {JOURNEY_STEPS.map((step, idx) => {
            const theme = STEP_TILE_THEMES[idx % STEP_TILE_THEMES.length];
            return (
              <div
                key={step.number}
                className="bg-[#F5EFE2] border border-[#E2D4BC] rounded-2xl p-4 flex items-start gap-3.5"
              >
                <div
                  className={`w-10 h-10 rounded-xl ${theme.bg} ${theme.iconColor} flex items-center justify-center shrink-0`}
                >
                  {theme.icon}
                </div>
                <div className="min-w-0 space-y-1">
                  <p className="font-mono text-xs text-[#1546C2] font-semibold tabular-nums">
                    0{step.number}. {step.shortTitle}
                  </p>
                  <p className="text-xs text-[#556075] leading-relaxed">{step.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
