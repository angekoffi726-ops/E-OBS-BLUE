import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, Users } from 'lucide-react';
import { TEAM_WORKFLOW_POINTS } from '../../data/eobsContent';
import { EobsOfficialDocument } from '../../types/eobs';
import { PdfCharterViewer } from '../PdfCharterViewer';

interface Step3CharterProps {
  charterDoc: EobsOfficialDocument | null;
  acknowledged: boolean;
  onBack: () => void;
  onCompleteStep: () => void;
}

const OFFICIAL_CHARTER_PDF_URL =
  '/assets/aistudio/Charte_Communication_Region_San_Pedro_2026_2027_editable_79b94ea7.pdf';
const OFFICIAL_CHARTER_TITLE =
  'CHARTE DE COMMUNICATION — RÉGION DE SAN PEDRO, LES NAVIGATEURS — ANNÉE 2026-2027';

const WORKFLOW_ACCENTS = [
  'bg-[#DCEBFA] text-[#1546C2]',
  'bg-[#FBF0C9] text-[#B57B0A]',
  'bg-[#DFF4F8] text-[#139AB8]',
  'bg-[#FCE3CC] text-[#C8641E]',
];

export const Step3Charter: React.FC<Step3CharterProps> = ({
  charterDoc,
  acknowledged,
  onBack,
  onCompleteStep,
}) => {
  const [checked, setChecked] = useState(acknowledged);
  const [activeTab, setActiveTab] = useState<'workflow' | 'charter'>('workflow');
  const hasAdminSupplement = Boolean(
    charterDoc?.isIntegrated && charterDoc.content.trim().length > 0
  );

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="bg-white border border-[#ECE5D8] rounded-[28px] p-6 sm:p-8 space-y-2.5 shadow-[0_8px_28px_-12px_rgba(15,32,75,0.06)]">
        <div className="flex items-center gap-2 text-xs font-mono text-[#139AB8] font-semibold">
          <span>Étape 03 / 07</span>
          <span aria-hidden="true">·</span>
          <span>Charte et fonctionnement</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F204B] text-balance">
          Charte de communication et fonctionnement
        </h1>
        <p className="text-sm sm:text-base text-[#556075] leading-relaxed max-w-2xl">
          Découvrez comment notre équipe fonctionne, puis lisez la charte officielle ci-dessous.
        </p>
      </div>

      {/* Mobile Tab Switcher */}
      <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-[#EFEAE0] rounded-2xl md:hidden">
        <button
          type="button"
          onClick={() => setActiveTab('workflow')}
          className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold rounded-xl transition-colors cursor-pointer ${
            activeTab === 'workflow'
              ? 'bg-[#1546C2] text-white shadow-sm'
              : 'text-[#0F204B]'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Fonctionnement</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('charter')}
          className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold rounded-xl transition-colors cursor-pointer ${
            activeTab === 'charter'
              ? 'bg-[#1546C2] text-white shadow-sm'
              : 'text-[#0F204B]'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Charte PDF</span>
        </button>
      </div>

      {/* Team Workflow */}
      <section
        className={`bg-white border border-[#ECE5D8] rounded-[28px] p-6 sm:p-8 space-y-5 shadow-[0_8px_28px_-12px_rgba(15,32,75,0.06)] ${
          activeTab === 'workflow' ? 'block' : 'hidden md:block'
        }`}
      >
        <div>
          <h2 className="font-display text-lg font-bold text-[#0F204B]">
            Comment notre équipe fonctionne
          </h2>
          <p className="text-xs sm:text-sm text-[#5B6478] mt-1">
            Nos règles simples de travail entre les sections, les districts et le Chef d&apos;équipe.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {TEAM_WORKFLOW_POINTS.map((item, idx) => (
            <div
              key={item.index}
              className="p-5 rounded-2xl bg-[#F5EFE2] border border-[#EAE2D3] space-y-2"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center tabular-nums shrink-0 ${
                    WORKFLOW_ACCENTS[idx % WORKFLOW_ACCENTS.length]
                  }`}
                >
                  {item.index}
                </span>
                <p className="font-display text-sm font-bold text-[#0F204B]">{item.title}</p>
              </div>
              <p className="text-sm text-[#556075] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="md:hidden pt-1 flex justify-end">
          <button
            type="button"
            onClick={() => setActiveTab('charter')}
            className="text-xs font-semibold text-[#1546C2] inline-flex items-center gap-1.5 min-h-[40px] cursor-pointer"
          >
            <span>Lire la charte PDF</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Official PDF Charter Viewer & Download */}
      <section
        className={`bg-white border border-[#ECE5D8] rounded-[28px] p-5 sm:p-8 space-y-5 shadow-[0_8px_28px_-12px_rgba(15,32,75,0.06)] ${
          activeTab === 'charter' ? 'block' : 'hidden md:block'
        }`}
      >
        <div className="flex items-center gap-3 pb-4 border-b border-[#EFE8DC]">
          <div className="w-11 h-11 rounded-2xl bg-[#FBF0C9] text-[#B57B0A] flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-base sm:text-lg font-bold text-[#0F204B]">
              {OFFICIAL_CHARTER_TITLE}
            </h2>
            <p className="text-xs text-[#5B6478]">
              Document officiel · Faites défiler les pages, agrandissez ou téléchargez le PDF.
            </p>
          </div>
        </div>

        <PdfCharterViewer
          pdfUrl={OFFICIAL_CHARTER_PDF_URL}
          title={OFFICIAL_CHARTER_TITLE}
          downloadFileName="Charte_Communication_Region_San_Pedro_2026_2027.pdf"
        />

        {hasAdminSupplement && (
          <div className="bg-[#F5EFE2] border border-[#EAE2D3] rounded-2xl p-5 space-y-1.5">
            <p className="text-xs font-semibold text-[#1546C2]">
              Note complémentaire du Chef d&apos;équipe
              {charterDoc?.versionLabel ? ` · ${charterDoc.versionLabel}` : ''}
            </p>
            <div className="text-sm text-[#0F204B] leading-relaxed whitespace-pre-wrap">
              {charterDoc?.content}
            </div>
          </div>
        )}
      </section>

      <label className="flex items-start gap-3.5 p-5 rounded-2xl bg-white border border-[#DFD6C5] cursor-pointer hover:border-[#1546C2] transition-colors shadow-xs min-h-[56px]">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
          className="mt-0.5 w-5 h-5 rounded-md border-[#CFC5B3] text-[#1546C2] focus:ring-[#1546C2] shrink-0"
        />
        <span className="text-sm text-[#0F204B] leading-relaxed">
          J&apos;ai bien lu comment l&apos;équipe fonctionne et j&apos;ai consulté la charte de
          communication officielle.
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
              <span>Suivant : Règlement intérieur</span>
            </>
          ) : (
            <>
              <span>Confirmer et continuer</span>
              <ArrowRight className="w-4 h-4 text-[#F7BA41]" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
