# Security Specification — E-OBS'BLUE (Phase 0 TDD)

## 1. Data Invariants
1. **No Public Enumeration**: `/eobs_invitations`, `/eobs_dossiers`, `/eobs_progress`, and `/eobs_config` must NEVER allow `list` queries.
2. **Confidential Admin Hash**: `/eobs_config/admin_meta` must NEVER allow `read`, `update`, or `delete` from clients; it is write-once (`!exists`) and read exclusively inside Firestore rules via `get()`.
3. **No Self-Approval / No Auto-Assignment**: A participant creating `/eobs_dossiers/{code}` MUST supply an active invitation code (`exists()` + `active == true`), MUST set `status == 'Soumis'`, `assignedSection == ''`, and `adminComment == ''`.
4. **Terminal State & Review Locking**: Participants CANNOT edit `/eobs_dossiers/{code}` once submitted unless the Chef d'équipe explicitly sets `status == 'À compléter'`. Even then, participants can only resubmit to `status == 'Soumis'` and cannot alter `assignedSection` or `adminComment`.
5. **Atomic Admin Proof**: All administrative mutations (`create_invitation`, `toggle_invitation`, `review_dossier`, `update_document`) MUST atomically include a matching `audit` document under the verified `admin_meta.keyHash` namespace checked via `existsAfter()`.
6. **Strict Schema & Size Guards**: Every document enforces exact `hasAll` + `hasOnly` keys, valid ID regexes, and bounded string/array lengths.

## 2. Dirty Dozen Payloads (All Must Return PERMISSION_DENIED)
1. **Uninvited Dossier Creation**: Create `/eobs_dossiers/FAKE-CODE-123` without a matching `/eobs_invitations/FAKE-CODE-123`.
2. **Revoked Invitation Submission**: Create `/eobs_dossiers/{code}` when `eobs_invitations/{code}.active == false`.
3. **Self-Validation Spoofing**: Create `/eobs_dossiers/{code}` with `status: "Validé"`.
4. **Auto-Section Spoofing**: Create `/eobs_dossiers/{code}` with `assignedSection: "Vidéo"`.
5. **Ghost Field Injection**: Create `/eobs_dossiers/{code}` with an extra field `isMember: true`.
6. **Unauthorized Enumeration**: `list` query on `/eobs_dossiers` or `/eobs_invitations`.
7. **Admin Meta Tampering**: `read` or `update` `/eobs_config/admin_meta` after initialization.
8. **Admin Forgery Without Audit Proof**: Update `/eobs_dossiers/{code}` to `status: "Validé"` without a valid `existsAfter` audit doc in the real `keyHash` namespace.
9. **Participant Post-Submission Tampering**: Participant updates `/eobs_dossiers/{code}` while `status == "Soumis"` or `"Validé"`.
10. **Unacknowledged Legal Submission**: Create `/eobs_dossiers/{code}` with `declarationEngagement: false` or `acceptationReglement: false`.
11. **Oversized String Exhaustion**: Create `/eobs_dossiers/{code}` with a 10KB `nomPrenoms` or invalid `district`.
12. **Client Timestamp Spoofing**: Create `/eobs_dossiers/{code}` with `createdAt` different from `request.time`.
