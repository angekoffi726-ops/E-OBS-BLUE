import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  CheckCircle2,
  Clapperboard,
  Package,
  Palette,
  PenTool,
} from 'lucide-react';
import { TECHNICAL_SECTION_DETAILS } from '../../data/eobsContent';
import { TechnicalSectionName } from '../../types/eobs';

interface Step5SectionsProps {
  inspectedSections: TechnicalSectionName[];
  onInspectSection: (section: TechnicalSectionName) => void;
  onBack: () => void;
  onCompleteStep: () => void;
}

const SECTION_THEMES: Record<
  TechnicalSectionName,
  {
    icon: React.ReactNode;
    tileBg: string;
    iconColor: string;
  }
> = {
  Rédaction: {
    icon: <PenTool className="w-5 h-5" />,
    tileBg: 'bg-[#DCEBFA]',
    iconColor: 'text-[#1546C2]',
  },
  Photographie: {
    icon: <Camera className="w-5 h-5" />,
    tileBg: 'bg-[#FBF0C9]',
    iconColor: 'text-[#B57B0A]',
  },
  Vidéo: {
    icon: <Clapperboard className="w-5 h-5" />,
    tileBg: 'bg-[#FCE3CC]',
    iconColor: 'text-[#C8641E]',
  },
  Graphisme: {
    icon: <Palette className="w-5 h-5" />,
    tileBg: 'bg-[#E9E7FA]',
    iconColor: 'text-[#4B44A8]',
  },
  Logistique: {
    icon: <Package className="w-5 h-5" />,
    tileBg: 'bg-[#DFF4F8]',
    iconColor: 'text-[#139AB8]',
  },
};

export const Step5Sections: React.FC<Step5SectionsProps> = ({
  inspectedSections,
  onInspectSection,
  onBack,
  onCompleteStep,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileDetailTab, setMobileDetailTab] = useState<'attributions' | 'profile'>('attributions');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const activeSection = TECHNICAL_SECTION_DETAILS[activeIndex];
  const activeTheme = SECTION_THEMES[activeSection.id];
  const allInspected = TECHNICAL_SECTION_DETAILS.every((sec) =>
    inspectedSections.includes(sec.id)
  );

  useEffect(() => {
    const currentId = TECHNICAL_SECTION_DETAILS[activeIndex].id;
    if (!inspectedSections.includes(currentId)) {
      onInspectSection(currentId);
    }
  }, [activeIndex, inspectedSections, onInspectSection]);

  const handleSelectSection = (index: number) => {
    setActiveIndex(index);
    setMobileDetailTab('attributions');
    const id = TECHNICAL_SECTION_DETAILS[index].id;
    if (!inspectedSections.includes(id)) {
      onInspectSection(id);
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="bg-white border border-[#ECE5D8] rounded-[28px] p-6 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-4 shadow-[0_8px_28px_-12px_rgba(15,32,75,0.06)]">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-mono text-[#139AB8] font-semibold">
            <span>Étape 05 / 07</span>
            <span aria-hidden="true">·</span>
            <span>Les cinq sections</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F204B] text-balance">
            Découvrir les cinq sections
          </h1>
          <p className="text-sm sm:text-base text-[#556075] leading-relaxed">
            Cliquez sur chaque carte pour découvrir le rôle et les compétences demandées dans
            chaque section.
          </p>
        </div>

        <div className="shrink-0 text-left md:text-right">
          <p className="font-mono text-sm font-semibold text-[#1546C2] tabular-nums">
            {inspectedSections.length} / {TECHNICAL_SECTION_DETAILS.length} cartes lues
          </p>
          <p className="text-xs text-[#5B6478] mt-0.5">
            {allInspected
              ? 'Vous avez tout lu, vous pouvez continuer'
              : 'Lisez les 5 cartes pour passer au formulaire'}
          </p>
        </div>
      </div>

      {/* Harmonized 5-Section Card Grid */}
      <div
        role="tablist"
        aria-label="Les cinq sections"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
      >
        {TECHNICAL_SECTION_DETAILS.map((sec, idx) => {
          const isActive = idx === activeIndex;
          const isSeen = inspectedSections.includes(sec.id);
          const theme = SECTION_THEMES[sec.id];

          return (
            <button
              key={sec.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectSection(idx)}
              className={`min-h-[96px] p-4 rounded-3xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                isActive
                  ? 'bg-[#1546C2] text-white border-[#1546C2] shadow-[0_10px_24px_-10px_rgba(21,70,194,0.45)]'
                  : 'bg-white text-[#0F204B] border-[#ECE5D8] hover:border-[#1546C2]/50 hover:bg-[#FFFDF9]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <span
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                    isActive
                      ? 'bg-[#F7BA41] text-[#0F204B]'
                      : `${theme.tileBg} ${theme.iconColor}`
                  }`}
                >
                  {theme.icon}
                </span>
                {isSeen && (
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                      isActive
                        ? 'bg-white/20 text-[#F7BA41]'
                        : 'bg-[#DFF4F8] text-[#139AB8]'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </span>
                )}
              </div>

              <div className="min-w-0">
                <p className="font-display text-sm font-bold truncate">{sec.id}</p>
                <p
                  className={`text-[11px] truncate mt-0.5 ${
                    isActive ? 'text-blue-100' : 'text-[#647084]'
                  }`}
                >
                  {isSeen ? 'Lue' : 'À lire'}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Section Detail Card */}
      <article className="bg-white border border-[#ECE5D8] rounded-[28px] overflow-hidden shadow-[0_10px_32px_-12px_rgba(15,32,75,0.08)]">
        <div className="grid lg:grid-cols-12 items-stretch border-b border-[#EFE8DC]">
          <div className="lg:col-span-5 p-4 sm:p-6 bg-[#F5EFE2]">
            <div className="w-full h-full min-h-[200px] aspect-[4/3] lg:aspect-auto rounded-2xl overflow-hidden border border-[#E8E0D1] bg-[#F3EDE2]">
              {!brokenImages[activeSection.id] ? (
                <img
                  src={activeSection.imageUrl}
                  alt={activeSection.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setBrokenImages((prev) => ({ ...prev, [activeSection.id]: true }))
                  }
                  className={`w-full h-full object-cover ${activeSection.imagePositionClass ?? 'object-center'}`}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-white bg-gradient-to-br from-[#1546C2] to-[#139AB8]">
                  <div className="mb-3 text-[#F7BA41]">{activeTheme.icon}</div>
                  <p className="font-display font-bold text-lg">{activeSection.title}</p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-3.5">
            <div className="flex items-center gap-2 text-xs font-mono text-[#139AB8] font-semibold">
              <span className="tabular-nums">Section 0{activeIndex + 1} / 05</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#0F204B]">{activeSection.id}</span>
            </div>
            <h2 className="font-display text-2xl font-extrabold text-[#0F204B]">
              {activeSection.title}
            </h2>
            <p className="text-sm font-semibold text-[#1546C2]">{activeSection.tagline}</p>
            <div className="pt-3 border-t border-[#EFE8DC]">
              <p className="text-xs font-semibold text-[#B57B0A] mb-1">Mission</p>
              <p className="text-sm sm:text-base text-[#3F4A62] leading-relaxed">
                {activeSection.mission}
              </p>
            </div>
          </div>
        </div>

        {/* Mobile Sub-tabs */}
        <div className="px-5 pt-5 md:hidden">
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#EFEAE0] rounded-2xl">
            <button
              type="button"
              onClick={() => setMobileDetailTab('attributions')}
              className={`min-h-[40px] px-3 py-1.5 text-xs font-semibold rounded-xl transition-colors cursor-pointer ${
                mobileDetailTab === 'attributions'
                  ? 'bg-[#1546C2] text-white shadow-sm'
                  : 'text-[#0F204B]'
              }`}
            >
              Missions et tâches
            </button>
            <button
              type="button"
              onClick={() => setMobileDetailTab('profile')}
              className={`min-h-[40px] px-3 py-1.5 text-xs font-semibold rounded-xl transition-colors cursor-pointer ${
                mobileDetailTab === 'profile'
                  ? 'bg-[#1546C2] text-white shadow-sm'
                  : 'text-[#0F204B]'
              }`}
            >
              Compétences et règles
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 grid md:grid-cols-3 gap-6 sm:gap-8">
          <div
            className={`space-y-3 ${
              mobileDetailTab === 'attributions' ? 'block' : 'hidden md:block'
            }`}
          >
            <h3 className="font-display text-sm font-bold text-[#0F204B] pb-2 border-b border-[#EFE8DC]">
              Ce que fait cette section
            </h3>
            <ul className="space-y-2.5 text-sm text-[#556075] leading-relaxed">
              {activeSection.attributions.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[#1546C2] font-semibold mt-0.5 tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`space-y-3 ${
              mobileDetailTab === 'profile' ? 'block' : 'hidden md:block'
            }`}
          >
            <h3 className="font-display text-sm font-bold text-[#0F204B] pb-2 border-b border-[#EFE8DC]">
              Compétences utiles
            </h3>
            <ul className="space-y-2.5 text-sm text-[#556075] leading-relaxed">
              {activeSection.competencesRequises.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[#139AB8] font-semibold mt-0.5 tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`space-y-3 ${
              mobileDetailTab === 'profile' ? 'block' : 'hidden md:block'
            }`}
          >
            <h3 className="font-display text-sm font-bold text-[#0F204B] pb-2 border-b border-[#EFE8DC]">
              Engagements à respecter
            </h3>
            <ul className="space-y-2.5 text-sm text-[#556075] leading-relaxed">
              {activeSection.engagements.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[#C8641E] font-semibold mt-0.5 tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {activeIndex < TECHNICAL_SECTION_DETAILS.length - 1 && (
          <div className="px-6 sm:px-8 py-3.5 bg-[#F5EFE2] border-t border-[#EFE8DC] flex justify-end">
            <button
              type="button"
              onClick={() => handleSelectSection(activeIndex + 1)}
              className="min-h-[44px] inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1546C2] hover:text-[#1138A0] cursor-pointer"
            >
              <span>Section suivante : {TECHNICAL_SECTION_DETAILS[activeIndex + 1].id}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </article>

      <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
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
          disabled={!allInspected}
          onClick={onCompleteStep}
          className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#1546C2] hover:bg-[#1138A0] disabled:bg-[#CFC9BE] disabled:cursor-not-allowed text-white text-sm font-semibold rounded-full transition-colors cursor-pointer shadow-sm"
        >
          {allInspected ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-[#F7BA41]" />
              <span>Suivant : Choisir ma section</span>
              <ArrowRight className="w-4 h-4 text-[#F7BA41]" />
            </>
          ) : (
            `Lisez encore ${
              TECHNICAL_SECTION_DETAILS.length - inspectedSections.length
            } carte(s)`
          )}
        </button>
      </div>
    </div>
  );
};
