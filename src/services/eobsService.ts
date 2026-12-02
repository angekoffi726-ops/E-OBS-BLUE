import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  DossierStatus,
  EobsDossier,
  EobsDossierFormPayload,
  EobsOfficialDocument,
  TechnicalSectionName,
} from '../types/eobs';

export async function sha256Hex(input: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function generateDossierReference(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  let suffix = '';
  for (let i = 0; i < 16; i++) {
    suffix += alphabet[bytes[i] % alphabet.length];
  }
  return `DOSS-${suffix}`;
}

export function generateAuditId(prefix = 'aud'): string {
  const bytes = new Uint8Array(10);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return `${prefix}_${hex}`;
}

export async function getAdminPublicStatus(): Promise<{
  adminConfigured: boolean;
  adminVerifier: string | null;
}> {
  const path = 'eobs_config/public_status';
  try {
    const snap = await getDoc(doc(db, 'eobs_config', 'public_status'));
    if (!snap.exists()) {
      return { adminConfigured: false, adminVerifier: null };
    }
    const data = snap.data();
    return {
      adminConfigured: Boolean(data.adminConfigured),
      adminVerifier: typeof data.adminVerifier === 'string' ? data.adminVerifier : null,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function configureAdminKey(rawSecret: string): Promise<string> {
  const trimmed = rawSecret.trim();
  if (trimmed.length < 8) {
    throw new Error('Le mot de passe doit contenir au moins 8 caractères.');
  }
  const keyHash = await sha256Hex(trimmed);
  const adminVerifier = await sha256Hex(`EOBS_AUTH_CHECK:${trimmed}`);
  const batch = writeBatch(db);
  batch.set(doc(db, 'eobs_config', 'admin_meta'), {
    keyHash,
    createdAt: serverTimestamp(),
  });
  batch.set(doc(db, 'eobs_config', 'public_status'), {
    adminConfigured: true,
    adminVerifier,
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
    return keyHash;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'eobs_config');
  }
}

export async function verifyAdminKey(rawSecret: string): Promise<string> {
  const trimmed = rawSecret.trim();
  const status = await getAdminPublicStatus();
  if (!status.adminConfigured || !status.adminVerifier) {
    throw new Error("L'espace du Chef d'équipe n'est pas encore activé.");
  }
  const verifyHash = await sha256Hex(`EOBS_AUTH_CHECK:${trimmed}`);
  if (verifyHash !== status.adminVerifier) {
    throw new Error('Mot de passe incorrect.');
  }
  return sha256Hex(trimmed);
}

export async function getOfficialDocument(
  docType: 'charter' | 'regulations'
): Promise<EobsOfficialDocument | null> {
  const path = `eobs_documents/${docType}`;
  try {
    const snap = await getDoc(doc(db, 'eobs_documents', docType));
    if (!snap.exists()) {
      return null;
    }
    return snap.data() as EobsOfficialDocument;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveOfficialDocument(
  adminKeyHash: string,
  docType: 'charter' | 'regulations',
  title: string,
  content: string,
  versionLabel: string
): Promise<void> {
  const auditId = generateAuditId('doc');
  const trimmedTitle = title.trim().slice(0, 160);
  const trimmedContent = content.trim().slice(0, 50000);
  const trimmedVersion = versionLabel.trim().slice(0, 60);

  const batch = writeBatch(db);
  batch.set(doc(db, 'eobs_admin_registry', adminKeyHash, 'audit', auditId), {
    targetCode: docType,
    action: 'update_document',
    createdAt: serverTimestamp(),
  });
  batch.set(doc(db, 'eobs_documents', docType), {
    docType,
    title: trimmedTitle,
    content: trimmedContent,
    versionLabel: trimmedVersion,
    isIntegrated: trimmedContent.length > 0,
    lastAuditId: auditId,
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `eobs_documents/${docType}`);
  }
}

export async function getDossierByReference(dossierId: string): Promise<EobsDossier | null> {
  const cleanId = dossierId.trim().toUpperCase();
  if (!/^DOSS-[A-Z0-9]{8,32}$/.test(cleanId)) {
    return null;
  }
  const path = `eobs_dossiers/${cleanId}`;
  try {
    const snap = await getDoc(doc(db, 'eobs_dossiers', cleanId));
    if (!snap.exists()) {
      return null;
    }
    return snap.data() as EobsDossier;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

function sanitizeDossierPayload(form: EobsDossierFormPayload) {
  return {
    nomPrenoms: form.nomPrenoms.trim().slice(0, 120),
    district: form.district,
    fonctionUnite: form.fonctionUnite.trim().slice(0, 120),
    telephone: form.telephone.trim().slice(0, 30),
    whatsapp: form.whatsapp.trim().slice(0, 30),
    sectionSouhaitee: form.sectionSouhaitee,
    competencesExperiences: form.competencesExperiences.trim().slice(0, 3000),
    disponibilites: form.disponibilites.trim().slice(0, 1000),
    equipementsPersonnels: form.equipementsPersonnels.trim().slice(0, 1000),
    confirmationLecture: true,
    acceptationReglement: true,
    declarationEngagement: true,
  };
}

export async function submitEngagementDossier(
  form: EobsDossierFormPayload
): Promise<EobsDossier> {
  const dossierId = generateDossierReference();
  const path = `eobs_dossiers/${dossierId}`;
  const cleanForm = sanitizeDossierPayload(form);

  const payload = {
    code: dossierId,
    ...cleanForm,
    status: 'Soumis' as const,
    assignedSection: '' as const,
    adminComment: '',
    lastAuditId: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const batch = writeBatch(db);
  batch.set(doc(db, 'eobs_dossiers', dossierId), payload);
  batch.set(doc(db, 'eobs_admin_inbox', dossierId), {
    dossierId,
    createdAt: serverTimestamp(),
  });

  try {
    await batch.commit();
    return {
      ...payload,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function resubmitEngagementDossier(
  dossierId: string,
  form: EobsDossierFormPayload
): Promise<void> {
  const cleanId = dossierId.trim().toUpperCase();
  const path = `eobs_dossiers/${cleanId}`;
  const cleanForm = sanitizeDossierPayload(form);

  try {
    await updateDoc(doc(db, 'eobs_dossiers', cleanId), {
      ...cleanForm,
      status: 'Soumis',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function reviewDossier(
  adminKeyHash: string,
  dossierId: string,
  decision: {
    status: DossierStatus;
    assignedSection: '' | TechnicalSectionName;
    adminComment: string;
  }
): Promise<void> {
  const auditId = generateAuditId('rev');
  const batch = writeBatch(db);
  batch.set(doc(db, 'eobs_admin_registry', adminKeyHash, 'audit', auditId), {
    targetCode: dossierId,
    action: 'review_dossier',
    createdAt: serverTimestamp(),
  });
  batch.update(doc(db, 'eobs_dossiers', dossierId), {
    status: decision.status,
    assignedSection: decision.assignedSection,
    adminComment: decision.adminComment.trim().slice(0, 2000),
    lastAuditId: auditId,
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `eobs_dossiers/${dossierId}`);
  }
}

export async function listAdminDossiers(): Promise<EobsDossier[]> {
  const inboxPath = 'eobs_admin_inbox';
  try {
    const q = query(collection(db, inboxPath), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    const ids = snap.docs.map((d) => d.id);

    const dossiers = await Promise.all(ids.map((id) => getDossierByReference(id)));
    return dossiers.filter((item): item is EobsDossier => item !== null);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, inboxPath);
  }
}
