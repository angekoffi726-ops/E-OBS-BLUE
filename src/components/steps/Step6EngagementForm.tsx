import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Info } from 'lucide-react';
import {
  DISTRICTS,
  DistrictName,
  EobsDossierFormPayload,
  TECHNICAL_SECTIONS,
  TechnicalSectionName,
} from '../../types/eobs';

interface Step6EngagementFormProps {
  initialValues?: Partial<EobsDossierFormPayload>;
  isResubmission?: boolean;
  adminComment?: string;
  onBack: () => void;
  onProceedToReview: (payload: EobsDossierFormPayload) => void;
}

const DEFAULT_DISTRICT: DistrictName = DISTRICTS[0];

export const Step6EngagementForm: React.FC<Step6EngagementFormProps> = ({
  initialValues,
  isResubmission = false,
  adminComment,
  onBack,
  onProceedToReview,
}) => {
  const [nomPrenoms, setNomPrenoms] = useState(initialValues?.nomPrenoms ?? '');
  const [district, setDistrict] = useState<DistrictName>(
    initialValues?.district ?? DEFAULT_DISTRICT
  );
  const [fonctionUnite, setFonctionUnite] = useState(initialValues?.fonctionUnite ?? '');
  const [telephone, setTelephone] = useState(initialValues?.telephone ?? '');
  const [whatsapp, setWhatsapp] = useState(initialValues?.whatsapp ?? '');
  const [sectionSouhaitee, setSectionSouhaitee] = useState<TechnicalSectionName | ''>(
    initialValues?.sectionSouhaitee ?? ''
  );
  const [competencesExperiences, setCompetencesExperiences] = useState(
    initialValues?.competencesExperiences ?? ''
  );
  const [disponibilites, setDisponibilites] = useState(initialValues?.disponibilites ?? '');
  const [equipementsPersonnels, setEquipementsPersonnels] = useState(
    initialValues?.equipementsPersonnels ?? ''
  );
  const [confirmationLecture, setConfirmationLecture] = useState(
    initialValues?.confirmationLecture ?? false
  );
  const [acceptationReglement, setAcceptationReglement] = useState(
    initialValues?.acceptationReglement ?? false
  );
  const [declarationEngagement, setDeclarationEngagement] = useState(
    initialValues?.declarationEngagement ?? false
  );

  const [formError, setFormError] = useState<string | null>(null);

  const validateAndProceed = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (nomPrenoms.trim().length < 2) {
      setFormError('Veuillez écrire votre nom et vos prénoms.');
      return;
    }
    if (fonctionUnite.trim().length < 2) {
      setFormError('Veuillez indiquer votre fonction.');
      return;
    }
    if (telephone.trim().length < 6) {
      setFormError('Veuillez entrer un numéro de téléphone valide.');
      return;
    }
    const cleanWhatsapp = whatsapp.trim();
    const whatsappDigits = cleanWhatsapp.replace(/\D/g, '');
    if (
      !/^[0-9+\s\-().]+$/.test(cleanWhatsapp) ||
      whatsappDigits.length < 8 ||
      whatsappDigits.length > 15
    ) {
      setFormError(
        'Veuillez entrer un numéro WhatsApp valide (numéro ivoirien ou indicatif international).'
      );
      return;
    }
    if (!sectionSouhaitee) {
      setFormError('Veuillez choisir une section.');
      return;
    }
    if (competencesExperiences.trim().length < 10) {
      setFormError(
        'Veuillez décrire vos compétences et expériences (au moins 10 caractères).'
      );
      return;
    }
    if (disponibilites.trim().length < 3) {
      setFormError('Veuillez indiquer vos disponibilités.');
      return;
    }
    if (!confirmationLecture || !acceptationReglement || !declarationEngagement) {
      setFormError('Veuillez cocher les trois cases pour continuer.');
      return;
    }

    onProceedToReview({
      nomPrenoms: nomPrenoms.trim(),
      district,
      fonctionUnite: fonctionUnite.trim(),
      telephone: telephone.trim(),
      whatsapp: cleanWhatsapp,
      sectionSouhaitee,
      competencesExperiences: competencesExperiences.trim(),
      disponibilites: disponibilites.trim(),
      equipementsPersonnels: equipementsPersonnels.trim(),
      confirmationLecture,
      acceptationReglement,
      declarationEngagement,
    });
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="bg-white border border-[#ECE5D8] rounded-[28px] p-6 sm:p-8 space-y-2.5 shadow-[0_8px_28px_-12px_rgba(15,32,75,0.06)]">
        <div className="flex items-center gap-2 text-xs font-mono text-[#139AB8] font-semibold">
          <span>Étape 06 / 07</span>
          <span aria-hidden="true">·</span>
          <span>Formulaire d&apos;engagement</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F204B] text-balance">
          {isResubmission
            ? 'Modifier votre formulaire'
            : 'Choisir votre section et remplir le formulaire'}
        </h1>
        <p className="text-sm sm:text-base text-[#556075] leading-relaxed max-w-2xl">
          Remplissez vos informations avec soin avant l&apos;envoi final.
        </p>
      </div>

      {isResubmission && adminComment && (
        <div
          role="note"
          className="bg-[#FBF0C9] border border-[#ECCD77] rounded-2xl p-5 flex items-start gap-3"
        >
          <Info className="w-5 h-5 text-[#9C6706] shrink-0 mt-0.5" />
          <div className="space-y-1 text-sm text-[#0F204B]">
            <p className="font-semibold">Message du Chef d&apos;équipe</p>
            <p className="leading-relaxed text-[#3F4A62]">{adminComment}</p>
          </div>
        </div>
      )}

      <form onSubmit={validateAndProceed} className="space-y-6">
        {/* 01. Identification */}
        <section className="bg-white border border-[#ECE5D8] rounded-[28px] p-6 sm:p-8 space-y-5 shadow-[0_8px_28px_-12px_rgba(15,32,75,0.06)]">
          <div className="pb-3 border-b border-[#EFE8DC]">
            <h2 className="font-display text-base font-bold text-[#0F204B]">
              01. Vos informations
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label
                htmlFor="nom-prenoms"
                className="block text-sm font-medium text-[#0F204B] mb-1.5"
              >
                Nom et prénoms <span className="text-[#C8641E]">*</span>
              </label>
              <input
                id="nom-prenoms"
                type="text"
                required
                maxLength={120}
                value={nomPrenoms}
                onChange={(e) => setNomPrenoms(e.target.value)}
                className="w-full min-h-[46px] px-4 py-2.5 text-sm bg-[#F5EFE2] border border-[#DFD6C5] rounded-2xl text-[#0F204B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1546C2]"
              />
            </div>

            <div>
              <label
                htmlFor="district-select"
                className="block text-sm font-medium text-[#0F204B] mb-1.5"
              >
                District <span className="text-[#C8641E]">*</span>
              </label>
              <select
                id="district-select"
                required
                value={district}
                onChange={(e) => setDistrict(e.target.value as DistrictName)}
                className="w-full min-h-[46px] px-4 py-2.5 text-sm bg-[#F5EFE2] border border-[#DFD6C5] rounded-2xl text-[#0F204B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1546C2]"
              >
                {DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="fonction-unite"
                className="block text-sm font-medium text-[#0F204B] mb-1.5"
              >
                Fonction <span className="text-[#C8641E]">*</span>
              </label>
              <input
                id="fonction-unite"
                type="text"
                required
                maxLength={120}
                value={fonctionUnite}
                onChange={(e) => setFonctionUnite(e.target.value)}
                className="w-full min-h-[46px] px-4 py-2.5 text-sm bg-[#F5EFE2] border border-[#DFD6C5] rounded-2xl text-[#0F204B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1546C2]"
              />
            </div>

            <div>
              <label
                htmlFor="telephone"
                className="block text-sm font-medium text-[#0F204B] mb-1.5"
              >
                Téléphone <span className="text-[#C8641E]">*</span>
              </label>
              <input
                id="telephone"
                type="tel"
                required
                maxLength={30}
                value={telephone}
                onChange={(e) => setTelephone(e.target.value)}
                className="w-full min-h-[46px] px-4 py-2.5 text-sm bg-[#F5EFE2] border border-[#DFD6C5] rounded-2xl text-[#0F204B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1546C2]"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="whatsapp"
                className="block text-sm font-medium text-[#0F204B] mb-1.5"
              >
                Numéro WhatsApp <span className="text-[#C8641E]">*</span>
              </label>
              <input
                id="whatsapp"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                maxLength={30}
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                className="w-full min-h-[46px] px-4 py-2.5 text-sm bg-[#F5EFE2] border border-[#DFD6C5] rounded-2xl text-[#0F204B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1546C2]"
              />
              <p className="mt-1.5 text-xs text-[#647084] leading-relaxed">
                Accepte les numéros ivoiriens et les indicatifs internationaux. Ce numéro servira à
                vous transmettre le résultat de votre dossier et les communications liées à votre
                intégration.
              </p>
            </div>
          </div>
        </section>

        {/* 02. Preferred Section */}
        <section className="bg-white border border-[#ECE5D8] rounded-[28px] p-6 sm:p-8 space-y-4 shadow-[0_8px_28px_-12px_rgba(15,32,75,0.06)]">
          <div className="pb-3 border-b border-[#EFE8DC]">
            <h2 className="font-display text-base font-bold text-[#0F204B]">
              02. Section souhaitée <span className="text-[#C8641E]">*</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#556075] mt-1">
              Choisissez la section qui vous intéresse. Le Chef d&apos;équipe prend la décision
              finale.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {TECHNICAL_SECTIONS.map((sec) => {
              const selected = sectionSouhaitee === sec;
              return (
                <button
                  key={sec}
                  type="button"
                  onClick={() => setSectionSouhaitee(sec)}
                  className={`min-h-[58px] px-4 py-3.5 rounded-2xl border text-left transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#1546C2] text-white border-[#1546C2] shadow-sm'
                      : 'bg-[#F5EFE2] text-[#0F204B] border-[#DFD6C5] hover:border-[#1546C2]'
                  }`}
                >
                  <p className="text-sm font-semibold">{sec}</p>
                  <p
                    className={`text-xs mt-0.5 ${
                      selected ? 'text-[#F7BA41] font-medium' : 'text-[#139AB8]'
                    }`}
                  >
                    {selected ? 'Choix sélectionné' : 'Choisir'}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* 03. Skills & Availability */}
        <section className="bg-white border border-[#ECE5D8] rounded-[28px] p-6 sm:p-8 space-y-5 shadow-[0_8px_28px_-12px_rgba(15,32,75,0.06)]">
          <div className="pb-3 border-b border-[#EFE8DC]">
            <h2 className="font-display text-base font-bold text-[#0F204B]">
              03. Compétences, temps libre et matériel
            </h2>
          </div>

          <div>
            <label
              htmlFor="competences"
              className="block text-sm font-medium text-[#0F204B] mb-1.5"
            >
              Compétences et expériences <span className="text-[#C8641E]">*</span>
            </label>
            <textarea
              id="competences"
              required
              rows={4}
              maxLength={3000}
              value={competencesExperiences}
              onChange={(e) => setCompetencesExperiences(e.target.value)}
              placeholder="Expliquez ce que vous savez faire et vos expériences en communication ou organisation."
              className="w-full px-4 py-3 text-sm bg-[#F5EFE2] border border-[#DFD6C5] rounded-2xl text-[#0F204B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1546C2]"
            />
          </div>

          <div>
            <label
              htmlFor="disponibilites"
              className="block text-sm font-medium text-[#0F204B] mb-1.5"
            >
              Disponibilités <span className="text-[#C8641E]">*</span>
            </label>
            <textarea
              id="disponibilites"
              required
              rows={3}
              maxLength={1000}
              value={disponibilites}
              onChange={(e) => setDisponibilites(e.target.value)}
              placeholder="Indiquez vos jours libres et si vous pouvez vous déplacer."
              className="w-full px-4 py-3 text-sm bg-[#F5EFE2] border border-[#DFD6C5] rounded-2xl text-[#0F204B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1546C2]"
            />
          </div>

          <div>
            <label
              htmlFor="equipements"
              className="block text-sm font-medium text-[#0F204B] mb-1.5"
            >
              Matériel personnel{' '}
              <span className="text-[#647084] font-normal">(facultatif)</span>
            </label>
            <textarea
              id="equipements"
              rows={2}
              maxLength={1000}
              value={equipementsPersonnels}
              onChange={(e) => setEquipementsPersonnels(e.target.value)}
              placeholder="Ex. Ordinateur, téléphone, appareil photo, micro..."
              className="w-full px-4 py-3 text-sm bg-[#F5EFE2] border border-[#DFD6C5] rounded-2xl text-[#0F204B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1546C2]"
            />
          </div>
        </section>

        {/* 04. Confirmations */}
        <section className="bg-white border border-[#ECE5D8] rounded-[28px] p-6 sm:p-8 space-y-3.5 shadow-[0_8px_28px_-12px_rgba(15,32,75,0.06)]">
          <div className="pb-3 border-b border-[#EFE8DC]">
            <h2 className="font-display text-base font-bold text-[#0F204B]">
              04. Vos engagements
            </h2>
          </div>

          <label className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#F5EFE2] border border-[#EAE2D3] cursor-pointer min-h-[52px]">
            <input
              type="checkbox"
              checked={confirmationLecture}
              onChange={(e) => setConfirmationLecture(e.target.checked)}
              className="mt-0.5 w-5 h-5 rounded-md border-[#CFC5B3] text-[#1546C2] focus:ring-[#1546C2] shrink-0"
            />
            <span className="text-sm text-[#0F204B] leading-relaxed">
              <strong>Lecture des documents :</strong> Je confirme avoir lu les informations sur
              l&apos;équipe, la charte et les cinq sections.
            </span>
          </label>

          <label className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#F5EFE2] border border-[#EAE2D3] cursor-pointer min-h-[52px]">
            <input
              type="checkbox"
              checked={acceptationReglement}
              onChange={(e) => setAcceptationReglement(e.target.checked)}
              className="mt-0.5 w-5 h-5 rounded-md border-[#CFC5B3] text-[#1546C2] focus:ring-[#1546C2] shrink-0"
            />
            <span className="text-sm text-[#0F204B] leading-relaxed">
              <strong>Règlement intérieur :</strong> J&apos;accepte le règlement intérieur et je
              sais que le Chef d&apos;équipe décide de ma section finale.
            </span>
          </label>

          <label className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#F5EFE2] border border-[#EAE2D3] cursor-pointer min-h-[52px]">
            <input
              type="checkbox"
              checked={declarationEngagement}
              onChange={(e) => setDeclarationEngagement(e.target.checked)}
              className="mt-0.5 w-5 h-5 rounded-md border-[#CFC5B3] text-[#1546C2] focus:ring-[#1546C2] shrink-0"
            />
            <span className="text-sm text-[#0F204B] leading-relaxed">
              <strong>Engagement :</strong> Je confirme que mes informations sont exactes et je
              m&apos;engage à travailler avec sérieux si mon dossier est validé.
            </span>
          </label>
        </section>

        {formError && (
          <div
            role="alert"
            className="p-4 rounded-2xl bg-[#FCE3CC] border border-[#E98A47] text-sm text-[#0F204B] font-medium"
          >
            {formError}
          </div>
        )}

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
            type="submit"
            className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#1546C2] hover:bg-[#1138A0] text-white text-sm font-semibold rounded-full transition-colors cursor-pointer shadow-sm"
          >
            <span>Suivant : Vérifier et envoyer</span>
            <ArrowRight className="w-4 h-4 text-[#F7BA41]" />
          </button>
        </div>
      </form>
    </div>
  );
};
