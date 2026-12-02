import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Send, ShieldAlert } from 'lucide-react';
import { EobsDossierFormPayload } from '../../types/eobs';

interface Step7ReviewSubmitProps {
  draft: EobsDossierFormPayload;
  isResubmission?: boolean;
  onBackToEdit: () => void;
  onConfirmSubmit: () => Promise<void>;
}

export const Step7ReviewSubmit: React.FC<Step7ReviewSubmitProps> = ({
  draft,
  isResubmission = false,
  onBackToEdit,
  onConfirmSubmit,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    setError(null);
    setSubmitting(true);
    try {
      await onConfirmSubmit();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Impossible d'envoyer votre dossier. Veuillez réessayer."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="bg-white border border-[#ECE5D8] rounded-[28px] p-6 sm:p-8 space-y-2.5 shadow-[0_8px_28px_-12px_rgba(15,32,75,0.06)]">
        <div className="flex items-center gap-2 text-xs font-mono text-[#139AB8] font-semibold">
          <span>Étape 07 / 07</span>
          <span aria-hidden="true">·</span>
          <span>Vérification et envoi</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F204B] text-balance">
          Vérifier et envoyer votre dossier
        </h1>
        <p className="text-sm sm:text-base text-[#556075] leading-relaxed max-w-2xl">
          Relisez vos réponses ci-dessous. Cliquez ensuite sur le bouton pour envoyer votre dossier
          au Chef d&apos;équipe.
        </p>
      </div>

      <section className="bg-white border border-[#ECE5D8] rounded-[28px] p-6 sm:p-8 space-y-6 shadow-[0_8px_28px_-12px_rgba(15,32,75,0.06)]">
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#EFE8DC]">
          <h2 className="font-display text-lg font-bold text-[#0F204B]">
            Résumé de vos réponses
          </h2>
          <button
            type="button"
            onClick={onBackToEdit}
            className="text-xs font-semibold text-[#1546C2] hover:text-[#1138A0] cursor-pointer"
          >
            Modifier
          </button>
        </div>

        <dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 text-sm">
          <div>
            <dt className="text-xs text-[#647084] mb-1">Nom et prénoms</dt>
            <dd className="font-semibold text-[#0F204B]">{draft.nomPrenoms}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#647084] mb-1">District</dt>
            <dd className="font-semibold text-[#0F204B]">{draft.district}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#647084] mb-1">Fonction</dt>
            <dd className="font-semibold text-[#0F204B]">{draft.fonctionUnite}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#647084] mb-1">Téléphone</dt>
            <dd className="font-mono text-[#0F204B]">{draft.telephone}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#647084] mb-1">Numéro WhatsApp</dt>
            <dd className="font-mono text-[#0F204B] break-all">{draft.whatsapp}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#647084] mb-1">Section souhaitée</dt>
            <dd className="font-semibold text-[#1546C2]">{draft.sectionSouhaitee}</dd>
          </div>
          <div className="sm:col-span-2 lg:col-span-3 pt-3 border-t border-[#EFE8DC]">
            <dt className="text-xs text-[#647084] mb-1">Compétences et expériences</dt>
            <dd className="text-[#3F4A62] leading-relaxed whitespace-pre-wrap">
              {draft.competencesExperiences}
            </dd>
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <dt className="text-xs text-[#647084] mb-1">Disponibilités</dt>
            <dd className="text-[#3F4A62] leading-relaxed whitespace-pre-wrap">
              {draft.disponibilites}
            </dd>
          </div>
          {draft.equipementsPersonnels && (
            <div className="sm:col-span-2 lg:col-span-3">
              <dt className="text-xs text-[#647084] mb-1">Matériel personnel</dt>
              <dd className="text-[#3F4A62] leading-relaxed whitespace-pre-wrap">
                {draft.equipementsPersonnels}
              </dd>
            </div>
          )}
        </dl>

        <div className="pt-4 border-t border-[#EFE8DC] grid sm:grid-cols-3 gap-3 text-xs text-[#0F204B] font-semibold">
          <div className="flex items-center gap-2 bg-[#DFF4F8] rounded-2xl px-3.5 py-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#139AB8] shrink-0" />
            <span>Documents lus</span>
          </div>
          <div className="flex items-center gap-2 bg-[#FBF0C9] rounded-2xl px-3.5 py-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#B57B0A] shrink-0" />
            <span>Règlement accepté</span>
          </div>
          <div className="flex items-center gap-2 bg-[#DCEBFA] rounded-2xl px-3.5 py-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#1546C2] shrink-0" />
            <span>Engagement confirmé</span>
          </div>
        </div>
      </section>

      <div className="bg-white border border-[#ECE5D8] rounded-2xl p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-[#3F4A62] shadow-xs">
        <ShieldAlert className="w-5 h-5 text-[#1546C2] shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          Une fois envoyé, votre dossier passe au statut <strong>Soumis</strong>. Le Chef
          d&apos;équipe va l&apos;examiner avant de valider votre entrée dans l&apos;équipe, et
          utilisera votre numéro WhatsApp pour vous transmettre le résultat et les informations liées
          à votre intégration.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="p-4 rounded-2xl bg-[#FCE3CC] border border-[#E98A47] text-sm text-[#0F204B] font-medium"
        >
          {error}
        </div>
      )}

      <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToEdit}
          disabled={submitting}
          className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 bg-white border border-[#DFD6C5] hover:bg-[#F4EFE5] text-[#0F204B] text-sm font-semibold rounded-full transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#1546C2]" />
          <span>Modifier</span>
        </button>

        <button
          type="button"
          disabled={submitting}
          onClick={() => void handleSubmit()}
          className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#1546C2] hover:bg-[#1138A0] disabled:bg-[#CFC9BE] text-white text-sm font-semibold rounded-full transition-colors cursor-pointer shadow-sm"
        >
          <Send className="w-4 h-4 text-[#F7BA41]" />
          <span>
            {submitting
              ? 'Envoi en cours...'
              : isResubmission
                ? 'Envoyer mon dossier modifié'
                : 'Envoyer mon dossier'}
          </span>
        </button>
      </div>
    </div>
  );
};
