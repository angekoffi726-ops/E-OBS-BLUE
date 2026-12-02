import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ExternalLink,
  FileText,
  FolderCheck,
  KeyRound,
  Lock,
  RefreshCw,
  Search,
} from 'lucide-react';
import { ObservateursLogo } from './ObservateursLogo';
import {
  configureAdminKey,
  getOfficialDocument,
  listAdminDossiers,
  reviewDossier,
  saveOfficialDocument,
  verifyAdminKey,
} from '../services/eobsService';
import {
  DISTRICTS,
  DOSSIER_STATUSES,
  DossierStatus,
  EobsDossier,
  TECHNICAL_SECTIONS,
  TechnicalSectionName,
} from '../types/eobs';

interface AdminDashboardProps {
  adminConfigured: boolean | null;
  onAdminConfigured: () => void;
  onDocumentsUpdated: () => void;
}

type AdminTab = 'dossiers' | 'documents';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  adminConfigured,
  onAdminConfigured,
  onDocumentsUpdated,
}) => {
  const [adminKeyHash, setAdminKeyHash] = useState<string | null>(null);
  const [secretInput, setSecretInput] = useState('');
  const [confirmSecretInput, setConfirmSecretInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('dossiers');
  const [dossiers, setDossiers] = useState<EobsDossier[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | DossierStatus>('ALL');
  const [districtFilter, setDistrictFilter] = useState<string>('ALL');

  // Selected dossier review
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const [reviewStatus, setReviewStatus] = useState<DossierStatus>('Soumis');
  const [reviewAssignedSection, setReviewAssignedSection] = useState<'' | TechnicalSectionName>('');
  const [reviewComment, setReviewComment] = useState('');
  const [savingReview, setSavingReview] = useState(false);
  const [reviewMessage, setReviewMessage] = useState<string | null>(null);

  // Official documents state
  const [charterTitle, setCharterTitle] = useState(
    'Charte de communication des Observateurs Bleus'
  );
  const [charterVersion, setCharterVersion] = useState('');
  const [charterContent, setCharterContent] = useState('');
  const [regulationsTitle, setRegulationsTitle] = useState(
    'Règlement intérieur des Observateurs Bleus'
  );
  const [regulationsVersion, setRegulationsVersion] = useState('');
  const [regulationsContent, setRegulationsContent] = useState('');
  const [savingDoc, setSavingDoc] = useState<'charter' | 'regulations' | null>(null);
  const [docFeedback, setDocFeedback] = useState<string | null>(null);

  const loadAdminData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [loadedDossiers, charterDoc, regulationsDoc] = await Promise.all([
        listAdminDossiers(),
        getOfficialDocument('charter'),
        getOfficialDocument('regulations'),
      ]);
      setDossiers(loadedDossiers);
      if (charterDoc) {
        setCharterTitle(charterDoc.title);
        setCharterVersion(charterDoc.versionLabel);
        setCharterContent(charterDoc.content);
      }
      if (regulationsDoc) {
        setRegulationsTitle(regulationsDoc.title);
        setRegulationsVersion(regulationsDoc.versionLabel);
        setRegulationsContent(regulationsDoc.content);
      }
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (adminKeyHash) {
      void loadAdminData();
    }
  }, [adminKeyHash, loadAdminData]);

  const handleConfigureAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (secretInput.trim().length < 8) {
      setAuthError("Le mot de passe d'administration doit comporter au moins 8 caractères.");
      return;
    }
    if (secretInput !== confirmSecretInput) {
      setAuthError('Les deux saisies ne correspondent pas.');
      return;
    }
    setAuthLoading(true);
    try {
      const hash = await configureAdminKey(secretInput);
      setAdminKeyHash(hash);
      onAdminConfigured();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Erreur lors de la configuration.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const hash = await verifyAdminKey(secretInput);
      setAdminKeyHash(hash);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Mot de passe invalide.');
    } finally {
      setAuthLoading(false);
    }
  };

  const filteredDossiers = useMemo(() => {
    return dossiers.filter((d) => {
      if (statusFilter !== 'ALL' && d.status !== statusFilter) return false;
      if (districtFilter !== 'ALL' && d.district !== districtFilter) return false;
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const matches =
          d.nomPrenoms.toLowerCase().includes(q) ||
          d.code.toLowerCase().includes(q) ||
          (d.whatsapp ?? '').toLowerCase().includes(q) ||
          (d.email ?? '').toLowerCase().includes(q) ||
          d.telephone.toLowerCase().includes(q) ||
          d.sectionSouhaitee.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [dossiers, statusFilter, districtFilter, searchTerm]);

  const selectedDossier = useMemo(
    () => dossiers.find((d) => d.code === selectedCode) ?? null,
    [dossiers, selectedCode]
  );

  const openDossierReview = (d: EobsDossier) => {
    setSelectedCode(d.code);
    setReviewStatus(d.status);
    setReviewAssignedSection(d.assignedSection);
    setReviewComment(d.adminComment);
    setReviewMessage(null);
  };

  const handleSaveReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminKeyHash || !selectedDossier) return;
    setSavingReview(true);
    setReviewMessage(null);
    try {
      await reviewDossier(adminKeyHash, selectedDossier.code, {
        status: reviewStatus,
        assignedSection: reviewAssignedSection,
        adminComment: reviewComment,
      });
      await loadAdminData();
      setReviewMessage('Décision enregistrée et synchronisée.');
    } catch (err) {
      setReviewMessage(
        err instanceof Error ? err.message : "Erreur lors de l'enregistrement."
      );
    } finally {
      setSavingReview(false);
    }
  };

  const handleSaveDoc = async (docType: 'charter' | 'regulations') => {
    if (!adminKeyHash) return;
    setSavingDoc(docType);
    setDocFeedback(null);
    try {
      if (docType === 'charter') {
        await saveOfficialDocument(
          adminKeyHash,
          'charter',
          charterTitle,
          charterContent,
          charterVersion
        );
      } else {
        await saveOfficialDocument(
          adminKeyHash,
          'regulations',
          regulationsTitle,
          regulationsContent,
          regulationsVersion
        );
      }
      onDocumentsUpdated();
      setDocFeedback(
        docType === 'charter'
          ? 'Note sur la charte enregistrée.'
          : 'Note sur le règlement enregistrée.'
      );
    } finally {
      setSavingDoc(null);
    }
  };

  const statusCounts = useMemo(() => {
    const counts: Record<DossierStatus, number> = {
      Soumis: 0,
      "En cours d'examen": 0,
      'À compléter': 0,
      Validé: 0,
      'Non retenu': 0,
    };
    for (const d of dossiers) {
      counts[d.status] += 1;
    }
    return counts;
  }, [dossiers]);

  if (!adminKeyHash) {
    return (
      <main className="max-w-lg mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="bg-white border border-[#ECE5D8] rounded-[28px] p-6 sm:p-8 space-y-6 shadow-[0_10px_32px_-12px_rgba(15,32,75,0.08)]">
          <div className="flex items-center gap-3.5">
            <ObservateursLogo size={52} />
            <div>
              <p className="text-xs font-mono text-[#139AB8] font-semibold">
                Administration E-OBS&apos;BLUE
              </p>
              <h1 className="font-display text-xl font-bold text-[#0F204B]">
                {adminConfigured === false
                  ? "Configurer l'espace administratif"
                  : "Accès Chef d'équipe"}
              </h1>
            </div>
          </div>

          {adminConfigured === false ? (
            <form onSubmit={handleConfigureAdmin} className="space-y-4">
              <p className="text-sm text-[#556075] leading-relaxed">
                Créez le mot de passe du Chef d&apos;équipe pour consulter les dossiers reçus et
                gérer les documents.
              </p>
              <div>
                <label
                  htmlFor="init-admin-key"
                  className="block text-sm font-medium text-[#0F204B] mb-1.5"
                >
                  Mot de passe (minimum 8 caractères)
                </label>
                <input
                  id="init-admin-key"
                  type="password"
                  required
                  minLength={8}
                  value={secretInput}
                  onChange={(e) => setSecretInput(e.target.value)}
                  className="w-full min-h-[46px] px-4 py-2.5 text-sm bg-[#F5EFE2] border border-[#DFD6C5] rounded-2xl text-[#0F204B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1546C2]"
                />
              </div>
              <div>
                <label
                  htmlFor="confirm-admin-key"
                  className="block text-sm font-medium text-[#0F204B] mb-1.5"
                >
                  Confirmer le mot de passe
                </label>
                <input
                  id="confirm-admin-key"
                  type="password"
                  required
                  minLength={8}
                  value={confirmSecretInput}
                  onChange={(e) => setConfirmSecretInput(e.target.value)}
                  className="w-full min-h-[46px] px-4 py-2.5 text-sm bg-[#F5EFE2] border border-[#DFD6C5] rounded-2xl text-[#0F204B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1546C2]"
                />
              </div>
              {authError && (
                <div className="p-3.5 rounded-2xl bg-[#FCE3CC] border border-[#E98A47] text-sm text-[#0F204B]">
                  {authError}
                </div>
              )}
              <button
                type="submit"
                disabled={authLoading}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1546C2] hover:bg-[#1138A0] text-white text-sm font-semibold rounded-full transition-colors cursor-pointer shadow-sm"
              >
                <Lock className="w-4 h-4 text-[#F7BA41]" />
                {authLoading ? 'Enregistrement...' : 'Activer mon espace'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <p className="text-sm text-[#556075] leading-relaxed">
                Entrez votre mot de passe pour consulter les dossiers et gérer les documents.
              </p>
              <div>
                <label
                  htmlFor="login-admin-key"
                  className="block text-sm font-medium text-[#0F204B] mb-1.5"
                >
                  Mot de passe d&apos;administration
                </label>
                <input
                  id="login-admin-key"
                  type="password"
                  required
                  value={secretInput}
                  onChange={(e) => setSecretInput(e.target.value)}
                  className="w-full min-h-[46px] px-4 py-2.5 text-sm bg-[#F5EFE2] border border-[#DFD6C5] rounded-2xl text-[#0F204B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1546C2]"
                />
              </div>
              {authError && (
                <div className="p-3.5 rounded-2xl bg-[#FCE3CC] border border-[#E98A47] text-sm text-[#0F204B]">
                  {authError}
                </div>
              )}
              <button
                type="submit"
                disabled={authLoading}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1546C2] hover:bg-[#1138A0] text-white text-sm font-semibold rounded-full transition-colors cursor-pointer shadow-sm"
              >
                <KeyRound className="w-4 h-4 text-[#F7BA41]" />
                {authLoading ? 'Vérification...' : "Accéder à l'espace administratif"}
              </button>
            </form>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Top Warm Cream Admin Header */}
      <div className="bg-white border border-[#ECE5D8] rounded-[28px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_8px_28px_-12px_rgba(15,32,75,0.06)]">
        <div className="flex items-center gap-3.5">
          <ObservateursLogo size={48} />
          <div>
            <p className="text-xs font-mono text-[#139AB8] font-semibold">
              Espace administratif · Chef d&apos;équipe
            </p>
            <h1 className="font-display text-2xl font-extrabold text-[#0F204B]">
              Suivi des dossiers E-OBS&apos;BLUE
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void loadAdminData()}
            className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2 bg-[#F5EFE2] border border-[#DFD6C5] hover:bg-[#EFEAE0] text-[#1546C2] text-xs font-semibold rounded-full transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#139AB8] ${loadingData ? 'animate-spin' : ''}`} />
            Actualiser
          </button>
        </div>
      </div>

      {/* Summary Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-[#DCEBFA] border border-[#C6DDF6] rounded-2xl p-4">
          <p className="text-xs text-[#1546C2] font-semibold">Total dossiers</p>
          <p className="font-mono text-2xl font-bold text-[#0F204B] mt-1 tabular-nums">
            {dossiers.length}
          </p>
        </div>
        {DOSSIER_STATUSES.map((st) => (
          <div key={st} className="bg-white border border-[#ECE5D8] rounded-2xl p-4 shadow-xs">
            <p className="text-xs text-[#5B6478] truncate">{st}</p>
            <p className="font-mono text-2xl font-bold text-[#0F204B] mt-1 tabular-nums">
              {statusCounts[st]}
            </p>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1.5 p-1.5 bg-[#EFEAE0] rounded-2xl w-fit">
        <button
          type="button"
          onClick={() => setActiveTab('dossiers')}
          className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'dossiers'
              ? 'bg-[#1546C2] text-white shadow-sm'
              : 'text-[#0F204B] hover:bg-white/60'
          }`}
        >
          <FolderCheck className="w-4 h-4" />
          Dossiers d&apos;engagement ({dossiers.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('documents')}
          className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'documents'
              ? 'bg-[#1546C2] text-white shadow-sm'
              : 'text-[#0F204B] hover:bg-white/60'
          }`}
        >
          <FileText className="w-4 h-4" />
          Charte &amp; Règlement
        </button>
      </div>

      {/* TAB 1: DOSSIERS */}
      {activeTab === 'dossiers' && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white border border-[#ECE5D8] rounded-2xl p-4 grid sm:grid-cols-3 gap-3 shadow-xs">
              <div className="relative">
                <Search className="w-4 h-4 text-[#139AB8] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Rechercher nom, réf..."
                  className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-[#F5EFE2] border border-[#DFD6C5] rounded-xl text-[#0F204B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1546C2]"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'ALL' | DossierStatus)}
                className="px-3 py-2 text-xs sm:text-sm border border-[#DFD6C5] rounded-xl bg-[#F5EFE2] text-[#0F204B]"
              >
                <option value="ALL">Tous les statuts</option>
                {DOSSIER_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
              <select
                value={districtFilter}
                onChange={(e) => setDistrictFilter(e.target.value)}
                className="px-3 py-2 text-xs sm:text-sm border border-[#DFD6C5] rounded-xl bg-[#F5EFE2] text-[#0F204B]"
              >
                <option value="ALL">Tous les districts</option>
                {DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="bg-white border border-[#ECE5D8] rounded-[28px] overflow-hidden shadow-xs">
              {filteredDossiers.length === 0 ? (
                <div className="p-8 text-center text-sm text-[#5B6478]">
                  Aucun dossier trouvé pour cette recherche.
                </div>
              ) : (
                <div className="divide-y divide-[#EFE8DC]">
                  {filteredDossiers.map((d) => {
                    const isSelected = selectedCode === d.code;
                    return (
                      <button
                        key={d.code}
                        type="button"
                        onClick={() => openDossierReview(d)}
                        className={`w-full px-5 py-4 text-left transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                          isSelected ? 'bg-[#DCEBFA]/55' : 'hover:bg-[#F5EFE2]'
                        }`}
                      >
                        <div className="min-w-0 space-y-1">
                          <p className="font-semibold text-sm text-[#0F204B] truncate">
                            {d.nomPrenoms}
                          </p>
                          <p className="text-xs text-[#5B6478] truncate">
                            <span className="font-mono text-[#139AB8]">{d.code}</span> · {d.district}{' '}
                            · Souhait : {d.sectionSouhaitee}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-xs font-semibold text-[#1546C2]">{d.status}</span>
                          {d.assignedSection && (
                            <p className="text-xs text-[#5B6478] mt-0.5">
                              Affecté : {d.assignedSection}
                            </p>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right Inspection Panel */}
          <div className="lg:col-span-5">
            {selectedDossier ? (
              <div className="bg-white border border-[#ECE5D8] rounded-[28px] p-6 space-y-5 shadow-[0_8px_28px_-12px_rgba(15,32,75,0.06)]">
                <div className="pb-4 border-b border-[#EFE8DC]">
                  <p className="font-mono text-xs text-[#139AB8] font-semibold">
                    Dossier · {selectedDossier.code}
                  </p>
                  <h2 className="font-display text-lg font-bold text-[#0F204B] mt-0.5">
                    {selectedDossier.nomPrenoms}
                  </h2>
                  <p className="text-xs text-[#5B6478] mt-1">
                    {selectedDossier.district} · {selectedDossier.fonctionUnite}
                  </p>
                </div>

                <div className="space-y-3 text-xs sm:text-sm">
                  <div className="space-y-1">
                    <div>
                      <span className="text-[#5B6478]">Téléphone : </span>
                      <span className="text-[#0F204B] font-mono font-medium">
                        {selectedDossier.telephone}
                      </span>
                    </div>
                    {selectedDossier.whatsapp ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[#5B6478]">Numéro WhatsApp : </span>
                        <span className="text-[#0F204B] font-mono font-medium">
                          {selectedDossier.whatsapp}
                        </span>
                        {(() => {
                          const rawDigits = selectedDossier.whatsapp.replace(/\D/g, '');
                          const waNumber = rawDigits.startsWith('00')
                            ? rawDigits.slice(2)
                            : rawDigits.length === 10 && rawDigits.startsWith('0')
                              ? `225${rawDigits}`
                              : rawDigits;
                          if (!waNumber) return null;
                          return (
                            <a
                              href={`https://wa.me/${waNumber}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1546C2] hover:text-[#1138A0] underline underline-offset-2"
                            >
                              <span>Contacter sur WhatsApp</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          );
                        })()}
                      </div>
                    ) : (
                      selectedDossier.email && (
                        <div>
                          <span className="text-[#5B6478]">Adresse e-mail : </span>
                          <span className="text-[#0F204B] font-medium">
                            {selectedDossier.email}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                  <div>
                    <span className="text-[#5B6478]">Section souhaitée : </span>
                    <span className="text-[#1546C2] font-semibold">
                      {selectedDossier.sectionSouhaitee}
                    </span>
                  </div>
                  <div>
                    <p className="text-[#5B6478] mb-1">Compétences &amp; expériences :</p>
                    <p className="text-[#0F204B] bg-[#F5EFE2] p-3.5 rounded-2xl border border-[#EAE2D3] whitespace-pre-wrap">
                      {selectedDossier.competencesExperiences}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#5B6478] mb-1">Disponibilités :</p>
                    <p className="text-[#0F204B] bg-[#F5EFE2] p-3.5 rounded-2xl border border-[#EAE2D3] whitespace-pre-wrap">
                      {selectedDossier.disponibilites}
                    </p>
                  </div>
                  {selectedDossier.equipementsPersonnels && (
                    <div>
                      <p className="text-[#5B6478] mb-1">Équipements personnels :</p>
                      <p className="text-[#0F204B] bg-[#F5EFE2] p-3.5 rounded-2xl border border-[#EAE2D3] whitespace-pre-wrap">
                        {selectedDossier.equipementsPersonnels}
                      </p>
                    </div>
                  )}
                </div>

                <form
                  onSubmit={handleSaveReview}
                  className="pt-4 border-t border-[#EFE8DC] space-y-4"
                >
                  <div>
                    <label
                      htmlFor="review-status"
                      className="block text-xs font-semibold text-[#0F204B] mb-1"
                    >
                      Statut du dossier
                    </label>
                    <select
                      id="review-status"
                      value={reviewStatus}
                      onChange={(e) => setReviewStatus(e.target.value as DossierStatus)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DFD6C5] rounded-xl bg-[#F5EFE2] text-[#0F204B]"
                    >
                      {DOSSIER_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="review-section"
                      className="block text-xs font-semibold text-[#0F204B] mb-1"
                    >
                      Section finale attribuée
                    </label>
                    <select
                      id="review-section"
                      value={reviewAssignedSection}
                      onChange={(e) =>
                        setReviewAssignedSection(e.target.value as '' | TechnicalSectionName)
                      }
                      className="w-full px-3.5 py-2.5 text-sm border border-[#DFD6C5] rounded-xl bg-[#F5EFE2] text-[#0F204B]"
                    >
                      <option value="">Pas encore décidée</option>
                      {TECHNICAL_SECTIONS.map((sec) => (
                        <option key={sec} value={sec}>
                          {sec}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="review-comment"
                      className="block text-xs font-semibold text-[#0F204B] mb-1"
                    >
                      Message pour le membre
                    </label>
                    <textarea
                      id="review-comment"
                      rows={3}
                      maxLength={2000}
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="Ex. Précisions demandées, ou confirmation de votre section."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5EFE2] border border-[#DFD6C5] rounded-xl text-[#0F204B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1546C2]"
                    />
                  </div>

                  {reviewMessage && (
                    <p className="text-xs font-semibold text-[#139AB8]">{reviewMessage}</p>
                  )}

                  <button
                    type="submit"
                    disabled={savingReview}
                    className="w-full min-h-[46px] py-2.5 px-4 bg-[#1546C2] hover:bg-[#1138A0] disabled:bg-[#CFC9BE] text-white text-sm font-semibold rounded-full transition-colors cursor-pointer shadow-sm"
                  >
                    {savingReview ? 'Enregistrement...' : 'Enregistrer la décision'}
                  </button>
                </form>
              </div>
            ) : (
              <div className="bg-white border border-[#ECE5D8] rounded-[28px] p-8 text-center text-sm text-[#5B6478] shadow-xs">
                Cliquez sur un dossier à gauche pour voir les réponses et prendre une décision.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: OFFICIAL DOCUMENTS */}
      {activeTab === 'documents' && (
        <div className="space-y-6">
          {docFeedback && (
            <div className="p-4 rounded-2xl bg-[#E1F0DC] border border-[#BBD9B2] text-sm text-[#0F204B] font-medium">
              {docFeedback}
            </div>
          )}

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-white border border-[#ECE5D8] rounded-[28px] p-6 space-y-4 shadow-xs">
              <div>
                <h2 className="font-display text-base font-bold text-[#0F204B]">
                  Note complémentaire sur la charte (Étape 3)
                </h2>
                <p className="text-xs text-[#5B6478] mt-1">
                  La charte officielle PDF 2026-2027 est déjà affichée à l&apos;étape 3. Ajoutez ici
                  une note si besoin.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#0F204B] mb-1">Titre</label>
                  <input
                    type="text"
                    value={charterTitle}
                    onChange={(e) => setCharterTitle(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-[#F5EFE2] border border-[#DFD6C5] rounded-xl text-[#0F204B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F204B] mb-1">
                    Édition / Date
                  </label>
                  <input
                    type="text"
                    value={charterVersion}
                    onChange={(e) => setCharterVersion(e.target.value)}
                    placeholder="Ex. 2026-2027"
                    className="w-full px-3.5 py-2 text-sm bg-[#F5EFE2] border border-[#DFD6C5] rounded-xl text-[#0F204B]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0F204B] mb-1">
                  Note du Chef d&apos;équipe (facultatif)
                </label>
                <textarea
                  rows={8}
                  value={charterContent}
                  onChange={(e) => setCharterContent(e.target.value)}
                  placeholder="Ajoutez ici une note complémentaire si nécessaire..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5EFE2] border border-[#DFD6C5] rounded-2xl text-[#0F204B]"
                />
              </div>
              <button
                type="button"
                disabled={savingDoc === 'charter'}
                onClick={() => void handleSaveDoc('charter')}
                className="min-h-[44px] px-6 py-2.5 bg-[#1546C2] hover:bg-[#1138A0] text-white text-sm font-semibold rounded-full cursor-pointer shadow-sm"
              >
                {savingDoc === 'charter' ? 'Enregistrement...' : 'Enregistrer la note'}
              </button>
            </div>

            <div className="bg-white border border-[#ECE5D8] rounded-[28px] p-6 space-y-4 shadow-xs">
              <div>
                <h2 className="font-display text-base font-bold text-[#0F204B]">
                  Note complémentaire sur le règlement (Étape 4)
                </h2>
                <p className="text-xs text-[#5B6478] mt-1">
                  Le règlement intérieur officiel PDF est déjà affiché à l&apos;étape 4. Ajoutez ici
                  une note si besoin.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#0F204B] mb-1">Titre</label>
                  <input
                    type="text"
                    value={regulationsTitle}
                    onChange={(e) => setRegulationsTitle(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-[#F5EFE2] border border-[#DFD6C5] rounded-xl text-[#0F204B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F204B] mb-1">
                    Édition / Date
                  </label>
                  <input
                    type="text"
                    value={regulationsVersion}
                    onChange={(e) => setRegulationsVersion(e.target.value)}
                    placeholder="Ex. 2026-2027"
                    className="w-full px-3.5 py-2 text-sm bg-[#F5EFE2] border border-[#DFD6C5] rounded-xl text-[#0F204B]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0F204B] mb-1">
                  Note du Chef d&apos;équipe (facultatif)
                </label>
                <textarea
                  rows={8}
                  value={regulationsContent}
                  onChange={(e) => setRegulationsContent(e.target.value)}
                  placeholder="Ajoutez ici une note complémentaire si nécessaire..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5EFE2] border border-[#DFD6C5] rounded-2xl text-[#0F204B]"
                />
              </div>
              <button
                type="button"
                disabled={savingDoc === 'regulations'}
                onClick={() => void handleSaveDoc('regulations')}
                className="min-h-[44px] px-6 py-2.5 bg-[#1546C2] hover:bg-[#1138A0] text-white text-sm font-semibold rounded-full cursor-pointer shadow-sm"
              >
                {savingDoc === 'regulations' ? 'Enregistrement...' : 'Enregistrer la note'}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
