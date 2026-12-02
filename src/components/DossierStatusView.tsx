import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Edit3,
  FileCheck2,
  XCircle,
} from 'lucide-react';
import { DossierStatus, EobsDossier } from '../types/eobs';
import { ObservateursLogo } from './ObservateursLogo';

interface DossierStatusViewProps {
  dossier: EobsDossier;
  justSubmitted?: boolean;
  onEditResubmit: () => void;
  onReviewContentSteps: () => void;
}

function getStatusVisual(status: DossierStatus) {
  switch (status) {
    case 'Validé':
      return {
        icon: <CheckCircle2 className="w-5 h-5 text-[#2C6E3B] shrink-0" />,
        container: 'bg-[#E1F0DC] border-[#BBD9B2] text-[#0F204B]',
        explanation:
          "Votre dossier est validé par le Chef d'équipe. Vous êtes retenu(e) pour rejoindre les Observateurs Bleus.",
      };
    case "En cours d'examen":
      return {
        icon: <Clock className="w-5 h-5 text-[#1546C2] shrink-0" />,
        container: 'bg-[#DCEBFA] border-[#B6D1F2] text-[#0F204B]',
        explanation: "Le Chef d'équipe est en train d'examiner votre dossier.",
      };
    case 'À compléter':
      return {
        icon: <AlertCircle className="w-5 h-5 text-[#C8641E] shrink-0" />,
        container: 'bg-[#FCE3CC] border-[#EEC094] text-[#0F204B]',
        explanation:
          "Le Chef d'équipe vous demande quelques précisions avant de prendre sa décision.",
      };
    case 'Non retenu':
      return {
        icon: <XCircle className="w-5 h-5 text-[#8E4B4B] shrink-0" />,
        container: 'bg-[#F6E6E2] border-[#DFC0B9] text-[#0F204B]',
        explanation:
          "Après examen, votre dossier n'a pas été retenu pour cette fois.",
      };
    case 'Soumis':
    default:
      return {
        icon: <FileCheck2 className="w-5 h-5 text-[#139AB8] shrink-0" />,
        container: 'bg-[#FBF0C9] border-[#EAD48C] text-[#0F204B]',
        explanation:
          "Le Chef d'équipe a reçu votre dossier et va l'examiner. Votre entrée dans l'équipe commence seulement après sa validation.",
      };
  }
}

export const DossierStatusView: React.FC<DossierStatusViewProps> = ({
  dossier,
  justSubmitted = false,
  onEditResubmit,
  onReviewContentSteps,
}) => {
  const statusInfo = getStatusVisual(dossier.status);

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="bg-white border border-[#ECE5D8] rounded-[28px] p-6 sm:p-8 flex items-center justify-between gap-4 shadow-[0_8px_28px_-12px_rgba(15,32,75,0.06)]">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-mono text-[#139AB8] font-semibold">
            <span>{justSubmitted ? 'Dossier envoyé' : 'Suivi de votre dossier'}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#1546C2]">Réf. {dossier.code}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F204B] text-balance">
            {justSubmitted
              ? 'Votre dossier a bien été envoyé.'
              : `Dossier de ${dossier.nomPrenoms}`}
          </h1>
          <p className="text-sm text-[#556075] leading-relaxed">
            Vos réponses sont protégées. Elles sont visibles uniquement avec votre numéro de dossier
            et par le Chef d&apos;équipe.
          </p>
        </div>
        <ObservateursLogo size={58} className="hidden sm:flex shrink-0" />
      </div>

      {/* Decision Status Card */}
      <section className={`border rounded-[28px] p-6 sm:p-8 space-y-4 shadow-xs ${statusInfo.container}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {statusInfo.icon}
            <div>
              <p className="text-xs font-mono text-[#5B6478] font-semibold">
                Statut du dossier · {dossier.code}
              </p>
              <h2 className="font-display text-xl font-bold text-[#0F204B]">{dossier.status}</h2>
            </div>
          </div>

          {dossier.status === 'À compléter' && (
            <button
              type="button"
              onClick={onEditResubmit}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#1546C2] hover:bg-[#1138A0] text-white text-sm font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
            >
              <Edit3 className="w-4 h-4 text-[#F7BA41]" />
              <span>Compléter mon dossier</span>
            </button>
          )}
        </div>

        <p className="text-sm leading-relaxed text-[#3F4A62]">{statusInfo.explanation}</p>

        {dossier.adminComment && (
          <div className="pt-3 border-t border-black/10 text-sm">
            <p className="font-semibold text-[#0F204B] mb-1">Message du Chef d&apos;équipe :</p>
            <p className="leading-relaxed whitespace-pre-wrap text-[#3F4A62]">
              {dossier.adminComment}
            </p>
          </div>
        )}
      </section>

      {/* Summary Card */}
      <section className="bg-white border border-[#ECE5D8] rounded-[28px] p-6 sm:p-8 space-y-6 shadow-[0_8px_28px_-12px_rgba(15,32,75,0.06)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#EFE8DC]">
          <h3 className="font-display text-lg font-bold text-[#0F204B]">
            Résumé de votre dossier
          </h3>
          <button
            type="button"
            onClick={onReviewContentSteps}
            className="min-h-[40px] text-xs font-semibold text-[#1546C2] hover:text-[#1138A0] cursor-pointer text-left sm:text-right"
          >
            Revenir à l&apos;accueil
          </button>
        </div>

        <dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 text-sm">
          <div>
            <dt className="text-xs text-[#647084] mb-1">Nom et prénoms</dt>
            <dd className="font-semibold text-[#0F204B]">{dossier.nomPrenoms}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#647084] mb-1">District</dt>
            <dd className="font-semibold text-[#0F204B]">{dossier.district}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#647084] mb-1">Fonction</dt>
            <dd className="font-semibold text-[#0F204B]">{dossier.fonctionUnite}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#647084] mb-1">Téléphone</dt>
            <dd className="font-mono text-[#0F204B]">{dossier.telephone}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#647084] mb-1">
              {dossier.whatsapp ? 'Numéro WhatsApp' : 'Adresse e-mail'}
            </dt>
            <dd className="font-mono text-[#0F204B] break-all">
              {dossier.whatsapp || dossier.email || '—'}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#647084] mb-1">Section souhaitée</dt>
            <dd className="font-semibold text-[#1546C2]">{dossier.sectionSouhaitee}</dd>
          </div>
          <div className="sm:col-span-2 lg:col-span-3 pt-4 border-t border-[#EFE8DC]">
            <dt className="text-xs text-[#647084] mb-1">
              Section finale (décision du Chef d&apos;équipe)
            </dt>
            <dd className="font-semibold text-[#0F204B]">
              {dossier.assignedSection
                ? dossier.assignedSection
                : "En attente de la décision du Chef d'équipe"}
            </dd>
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <dt className="text-xs text-[#647084] mb-1">Compétences et expériences</dt>
            <dd className="text-[#3F4A62] leading-relaxed whitespace-pre-wrap">
              {dossier.competencesExperiences}
            </dd>
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <dt className="text-xs text-[#647084] mb-1">Disponibilités</dt>
            <dd className="text-[#3F4A62] leading-relaxed whitespace-pre-wrap">
              {dossier.disponibilites}
            </dd>
          </div>
          {dossier.equipementsPersonnels && (
            <div className="sm:col-span-2 lg:col-span-3">
              <dt className="text-xs text-[#647084] mb-1">Matériel personnel</dt>
              <dd className="text-[#3F4A62] leading-relaxed whitespace-pre-wrap">
                {dossier.equipementsPersonnels}
              </dd>
            </div>
          )}
        </dl>
      </section>
    </div>
  );
};
