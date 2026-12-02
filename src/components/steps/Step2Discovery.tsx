import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Eye,
  Flag,
  Target,
} from 'lucide-react';
import { IDENTITY_PILLARS } from '../../data/eobsContent';
import { DISTRICTS } from '../../types/eobs';
import { ObservateursLogo } from '../ObservateursLogo';

interface Step2DiscoveryProps {
  isCompleted: boolean;
  onBack: () => void;
  onCompleteStep: () => void;
}

const PILLAR_STYLES = [
  {
    bg: 'bg-[#DCEBFA]',
    text: 'text-[#1546C2]',
    icon: <Compass className="w-5 h-5" />,
  },
  {
    bg: 'bg-[#FBF0C9]',
    text: 'text-[#B57B0A]',
    icon: <Eye className="w-5 h-5" />,
  },
  {
    bg: 'bg-[#DFF4F8]',
    text: 'text-[#139AB8]',
    icon: <Flag className="w-5 h-5" />,
  },
  {
    bg: 'bg-[#FCE3CC]',
    text: 'text-[#C8641E]',
    icon: <Target className="w-5 h-5" />,
  },
];

export const Step2Discovery: React.FC<Step2DiscoveryProps> = ({
  isCompleted,
  onBack,
  onCompleteStep,
}) => {
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const [showDistricts, setShowDistricts] = useState(false);

  const activePillar = IDENTITY_PILLARS[activePillarIndex];
  const activeStyle = PILLAR_STYLES[activePillarIndex % PILLAR_STYLES.length];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Warm Cream Header Card */}
      <div className="bg-white border border-[#ECE5D8] rounded-[28px] p-6 sm:p-8 flex items-center justify-between gap-4 shadow-[0_8px_28px_-12px_rgba(15,32,75,0.06)]">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs text-[#139AB8] font-mono font-semibold">
            <span>Étape 02 / 07</span>
            <span aria-hidden="true">·</span>
            <span>LA COM RÉGIONALE</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F204B] text-balance">
            Découvrir les Observateurs Bleus
          </h1>
          <p className="text-sm sm:text-base text-[#556075] leading-relaxed">
            Découvrez qui nous sommes, notre vision, notre mission et nos objectifs dans les dix
            districts.
          </p>
        </div>
        <ObservateursLogo size={54} className="hidden sm:flex shrink-0" />
      </div>

      {/* Mobile Interactive Pillar Switcher */}
      <div className="md:hidden bg-white border border-[#ECE5D8] rounded-[28px] p-5 space-y-5 shadow-[0_8px_28px_-12px_rgba(15,32,75,0.06)]">
        <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="Présentation de l'équipe">
          {IDENTITY_PILLARS.map((pillar, idx) => {
            const active = idx === activePillarIndex;
            return (
              <button
                key={pillar.index}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActivePillarIndex(idx)}
                className={`min-h-[44px] px-3 py-2 rounded-2xl text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1546C2] text-white shadow-sm'
                    : 'bg-[#F5EFE2] text-[#0F204B] border border-[#E8E0D1]'
                }`}
              >
                {pillar.index} · {pillar.label}
              </button>
            );
          })}
        </div>

        <div className="space-y-3 pt-1">
          <div className="flex items-center gap-3">
            <span
              className={`w-10 h-10 rounded-xl ${activeStyle.bg} ${activeStyle.text} flex items-center justify-center shrink-0`}
            >
              {activeStyle.icon}
            </span>
            <p className="font-mono text-xs font-semibold text-[#1546C2]">
              {activePillar.index} · {activePillar.label}
            </p>
          </div>
          <h2 className="font-display text-lg font-bold text-[#0F204B]">{activePillar.title}</h2>
          <p className="text-sm text-[#556075] leading-relaxed">{activePillar.body}</p>
        </div>
      </div>

      {/* Desktop 2x2 Warm Cards with Soft Pastel Icon Tiles */}
      <div className="hidden md:grid md:grid-cols-2 gap-5">
        {IDENTITY_PILLARS.map((pillar, idx) => {
          const style = PILLAR_STYLES[idx % PILLAR_STYLES.length];
          return (
            <article
              key={pillar.index}
              className="bg-white border border-[#ECE5D8] rounded-[28px] p-7 space-y-3.5 shadow-[0_8px_28px_-12px_rgba(15,32,75,0.06)]"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-2xl ${style.bg} ${style.text} flex items-center justify-center shrink-0`}
                >
                  {style.icon}
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#139AB8] font-semibold">
                  <span className="tabular-nums">{pillar.index}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#0F204B]">{pillar.label}</span>
                </div>
              </div>
              <h2 className="font-display text-lg font-bold text-[#0F204B]">{pillar.title}</h2>
              <p className="text-sm text-[#556075] leading-relaxed">{pillar.body}</p>
            </article>
          );
        })}
      </div>

      {/* Collapsible 10 Districts Card */}
      <section className="bg-white border border-[#ECE5D8] rounded-[28px] p-5 sm:p-7 space-y-4 shadow-[0_8px_28px_-12px_rgba(15,32,75,0.06)]">
        <button
          type="button"
          onClick={() => setShowDistricts((prev) => !prev)}
          aria-expanded={showDistricts}
          className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left cursor-pointer"
        >
          <div>
            <h2 className="font-display text-base sm:text-lg font-bold text-[#0F204B]">
              Les dix districts de la région
            </h2>
            <p className="text-xs sm:text-sm text-[#5B6478] mt-0.5">
              {showDistricts
                ? 'Masquer la liste des dix districts'
                : 'Voir les dix districts couverts par notre équipe'}
            </p>
          </div>
          <span className="w-10 h-10 rounded-full bg-[#FBF0C9] text-[#0F204B] flex items-center justify-center shrink-0 border border-[#F0DCA0]">
            {showDistricts ? (
              <ChevronUp className="w-5 h-5" />
            ) : (
              <ChevronDown className="w-5 h-5" />
            )}
          </span>
        </button>

        {showDistricts && (
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-3 border-t border-[#EFE8DC]">
            {DISTRICTS.map((district, idx) => (
              <li
                key={district}
                className="px-4 py-3 bg-[#F5EFE2] border border-[#EAE2D3] rounded-2xl text-xs sm:text-sm text-[#0F204B] font-medium flex items-center gap-2.5"
              >
                <span className="font-mono text-xs text-[#1546C2] font-semibold tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="leading-snug">{district}</span>
              </li>
            ))}
          </ol>
        )}
      </section>

      <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 bg-white border border-[#DFD6C5] hover:bg-[#F4EFE5] text-[#0F204B] text-sm font-semibold rounded-full transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#1546C2]" />
          <span>Précédent</span>
        </button>

        <button
          type="button"
          onClick={onCompleteStep}
          className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#1546C2] hover:bg-[#1138A0] text-white text-sm font-semibold rounded-full transition-colors cursor-pointer shadow-sm"
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-[#F7BA41]" />
              <span>Continuer vers la charte</span>
            </>
          ) : (
            <>
              <span>Suivant : Charte</span>
              <ArrowRight className="w-4 h-4 text-[#F7BA41]" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
