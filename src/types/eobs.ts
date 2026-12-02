export const DISTRICTS = [
  'Santiago (Moussadougou)',
  'Santa Catarina (San Pedro)',
  'Terra Nova (Gabiadji)',
  'Foncia (Guéyo)',
  'Trinidad (Tabou)',
  "Mât d'Artimon (Méagui)",
  'San Diego (Sassandra)',
  'San Salvador (Lobo)',
  'Discovery (Grand-Béréby)',
  'Santa Maria (Soubré)',
] as const;

export type DistrictName = (typeof DISTRICTS)[number];

export const TECHNICAL_SECTIONS = [
  'Rédaction',
  'Photographie',
  'Vidéo',
  'Graphisme',
  'Logistique',
] as const;

export type TechnicalSectionName = (typeof TECHNICAL_SECTIONS)[number];

export const DOSSIER_STATUSES = [
  'Soumis',
  "En cours d'examen",
  'À compléter',
  'Validé',
  'Non retenu',
] as const;

export type DossierStatus = (typeof DOSSIER_STATUSES)[number];

export interface EobsProgress {
  currentStep: number;
  completedSteps: number[];
  inspectedSections: TechnicalSectionName[];
  charterAcknowledged: boolean;
  regulationsAcknowledged: boolean;
}

export interface EobsOfficialDocument {
  docType: 'charter' | 'regulations';
  title: string;
  content: string;
  versionLabel: string;
  isIntegrated: boolean;
  lastAuditId: string;
  updatedAt?: unknown;
}

export interface EobsDossierFormPayload {
  nomPrenoms: string;
  district: DistrictName;
  fonctionUnite: string;
  telephone: string;
  whatsapp: string;
  email?: string;
  sectionSouhaitee: TechnicalSectionName;
  competencesExperiences: string;
  disponibilites: string;
  equipementsPersonnels: string;
  confirmationLecture: boolean;
  acceptationReglement: boolean;
  declarationEngagement: boolean;
}

export interface EobsDossier extends EobsDossierFormPayload {
  code: string;
  status: DossierStatus;
  assignedSection: '' | TechnicalSectionName;
  adminComment: string;
  lastAuditId: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface StepDefinition {
  number: number;
  shortTitle: string;
  title: string;
  subtitle: string;
}

export interface SectionDetail {
  id: TechnicalSectionName;
  title: string;
  tagline: string;
  imageUrl: string;
  imageAlt: string;
  imagePositionClass?: string;
  mission: string;
  attributions: string[];
  competencesRequises: string[];
  engagements: string[];
}
