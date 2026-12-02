import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Scale, ShieldCheck } from 'lucide-react';
import { EobsOfficialDocument } from '../../types/eobs';
import { PdfCharterViewer } from '../PdfCharterViewer';

interface Step4RegulationsProps {
  regulationsDoc: EobsOfficialDocument | null;
  acknowledged: boolean;
  onBack: () => void;
  onCompleteStep: () => void;
}

const OFFICIAL_REGULATIONS_PDF_URL =
  '/assets/aistudio/Reglement_interieur_Observateurs_Bleus_eb92aa32.pdf';
const OFFICIAL_REGULATIONS_TITLE =
  'RÈGLEMENT INTÉRIEUR — LES OBSERVATEURS BLEUS';

export const Step4Regulations: React.FC<Step4RegulationsProps> = ({
  regulationsDoc,
  acknowledged,
  onBack,
  onCompleteStep,
}) => {
  const [checked, setChecked] = useState(acknowledged);
  const [activeTab, setActiveTab] = useState<'regulations' | 'conditions'>('regulations');
  const hasAdminSupplement = Boolean(
    regulationsDoc?.isIntegrated && regulationsDoc.content.trim().length > 0
  );

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="bg-white border border-[#ECE5D8] rounded-[28px] p-6 sm:p-8 space-y-2.5 shadow-[0_8px_28px_-12px_rgba(15,32,75,0.06)]">
        <div className="flex items-center gap-2 text-xs font-mono text-[#139AB8] font-semibold">
          <span>Étape 04 / 07</span>
          <span aria-hidden="true">·</span>
          <span>Règles et discipline</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F204B] text-balance">
          Règlement intérieur et conditions
        </h1>
        <p className="text-sm sm:text-base text-[#556075] leading-relaxed max-w-2xl">
          Lisez le règlement intérieur et les conditions avant de découvrir les cinq sections.
        </p>
      </div>

      {/* Mobile Tab Switcher */}
      <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-[#EFEAE0] rounded-2xl md:hidden">
        <button
          type="button"
          onClick={() => setActiveTab('regulations')}
          className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold rounded-xl transition-colors cursor-pointer ${
            activeTab === 'regulations'
              ? 'bg-[#1546C2] text-white shadow-sm'
              : 'text-[#0F204B]'
          }`}
        >
          <Scale className="w-4 h-4" />
          <span>Règlement</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('conditions')}
          className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold rounded-xl transition-colors cursor-pointer ${
            activeTab === 'conditions'
              ? 'bg-[#1546C2] text-white shadow-sm'
              : 'text-[#0F204B]'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Conditions</span>
        </button>
      </div>

      {/* Official PDF Regulations Card */}
      <section
        className={`bg-white border border-[#ECE5D8] rounded-[28px] p-5 sm:p-8 space-y-5 shadow-[0_8px_28px_-12px_rgba(15,32,75,0.06)] ${
          activeTab === 'regulations' ? 'block' : 'hidden md:block'
        }`}
      >
        <div className="flex items-center gap-3 pb-4 border-b border-[#EFE8DC]">
          <div className="w-11 h-11 rounded-2xl bg-[#DCEBFA] text-[#1546C2] flex items-center justify-center shrink-0">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-base sm:text-lg font-bold text-[#0F204B]">
              {OFFICIAL_REGULATIONS_TITLE}
            </h2>
            <p className="text-xs text-[#5B6478]">
              Document officiel · Faites défiler les pages, agrandissez ou téléchargez le PDF.
            </p>
          </div>
        </div>

        <PdfCharterViewer
          pdfUrl={OFFICIAL_REGULATIONS_PDF_URL}
          title={OFFICIAL_REGULATIONS_TITLE}
          downloadFileName="Reglement_interieur_Observateurs_Bleus.pdf"
        />

        {hasAdminSupplement && (
          <div className="bg-[#F5EFE2] border border-[#EAE2D3] rounded-2xl p-5 space-y-1.5">
            <p className="text-xs font-semibold text-[#1546C2]">
              Note complémentaire du Chef d&apos;équipe
              {regulationsDoc?.versionLabel ? ` · ${regulationsDoc.versionLabel}` : ''}
            </p>
            <div className="text-sm text-[#0F204B] leading-relaxed whitespace-pre-wrap">
              {regulationsDoc?.content}
            </div>
          </div>
        )}

        <div className="md:hidden pt-1 flex justify-end">
          <button
            type="button"
            onClick={() => setActiveTab('conditions')}
            className="text-xs font-semibold text-[#1546C2] inline-flex items-center gap-1.5 min-h-[40px] cursor-pointer"
          >
            <span>Voir les conditions</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Engagement Conditions */}
      <section
        className={`bg-white border border-[#ECE5D8] rounded-[28px] p-6 sm:p-8 space-y-4 shadow-[0_8px_28px_-12px_rgba(15,32,75,0.06)] ${
          activeTab === 'conditions' ? 'block' : 'hidden md:block'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#FCE3CC] text-[#C8641E] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h2 className="font-display text-base sm:text-lg font-bold text-[#0F204B]">
            Les 3 règles importantes à retenir
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-3.5">
          <div className="p-5 rounded-2xl bg-[#F5EFE2] border border-[#EAE2D3] space-y-1.5">
            <p className="font-mono text-xs font-semibold text-[#1546C2] tabular-nums">01. Statut</p>
            <p className="text-sm text-[#3F4A62] leading-relaxed">
              Envoyer votre formulaire ne vous rend pas encore membre actif. Le Chef d&apos;équipe
              doit d&apos;abord valider votre dossier.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#F5EFE2] border border-[#EAE2D3] space-y-1.5">
            <p className="font-mono text-xs font-semibold text-[#B57B0A] tabular-nums">
              02. Section
            </p>
            <p className="text-sm text-[#3F4A62] leading-relaxed">
              Vous indiquez la section que vous préférez. Le Chef d&apos;équipe décide ensuite de
              votre section finale.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#F5EFE2] border border-[#EAE2D3] space-y-1.5">
            <p className="font-mono text-xs font-semibold text-[#C8641E] tabular-nums">03. Suivi</p>
            <p className="text-sm text-[#3F4A62] leading-relaxed">
              Vous pouvez suivre votre dossier : Soumis, En cours d&apos;examen, À compléter,
              Validé ou Non retenu.
            </p>
          </div>
        </div>
      </section>

      <label className="flex items-start gap-3.5 p-5 rounded-2xl bg-white border border-[#DFD6C5] cursor-pointer hover:border-[#1546C2] transition-colors shadow-xs min-h-[56px]">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
          className="mt-0.5 w-5 h-5 rounded-md border-[#CFC5B3] text-[#1546C2] focus:ring-[#1546C2] shrink-0"
        />
        <span className="text-sm text-[#0F204B] leading-relaxed">
          J&apos;ai lu le règlement intérieur et j&apos;accepte ces conditions pour rejoindre
          l&apos;équipe.
        </span>
      </label>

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
          disabled={!checked}
          onClick={onCompleteStep}
          className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#1546C2] hover:bg-[#1138A0] disabled:bg-[#CFC9BE] disabled:cursor-not-allowed text-white text-sm font-semibold rounded-full transition-colors cursor-pointer shadow-sm"
        >
          {acknowledged && checked ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-[#F7BA41]" />
              <span>Suivant : Les cinq sections</span>
            </>
          ) : (
            <>
              <span>Valider et voir les sections</span>
              <ArrowRight className="w-4 h-4 text-[#F7BA41]" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
