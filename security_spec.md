# CyberSafe Firestore Security Specification (Phase 0)

## 1. Data Invariants

1. **Identity Isolation**: Every user profile (`/users/{userId}`), private PII record (`/users/{userId}/private/info`), saved scan (`/users/{userId}/scans/{scanId}`), and quiz progress (`/users/{userId}/quizProgress/current`) belongs exclusively to `userId == request.auth.uid` (or a verified administrator).
2. **PII Segregation**: Email addresses are never stored on `/users/{userId}` and live solely inside `/users/{userId}/private/info`, readable only by the verified owner or an administrator.
3. **No Self-Escalation**: Standard users can only create `/users/{userId}` with `role == 'user'`, cannot mutate `role` on update, and cannot write to `/admins/{userId}`.
4. **Master Gate Integrity**: Subcollections (`/scans` and `/quizProgress`) require the parent `/users/{userId}` document to exist on creation.
5. **Temporal Integrity & Field Bounds**: All `createdAt` and `updatedAt` timestamps must equal `request.time`. All strings, numeric scores, maps, and document IDs are strictly size- and regex-bounded.
6. **Verified Auth & Query Enforcer**: Writes require `request.auth.token.email_verified == true`. List queries on `/users/{userId}/scans` explicitly validate `resource.data.userId == request.auth.uid` inside the rule.

## 2. The "Dirty Dozen" Adversarial Payloads

1. **Ghost Shadow Field on Profile Create**: `{ uid, displayName, role: "user", isVerified: true, createdAt, updatedAt }` -> Rejected by `hasOnly(...)`.
2. **Privilege Escalation on Profile Create**: `{ uid, displayName, role: "admin", createdAt, updatedAt }` -> Rejected because non-admin creates must have `role == "user"`.
3. **Privilege Escalation on Profile Update**: `{ uid, displayName, role: "admin", createdAt, updatedAt }` -> Rejected by `affectedKeys().hasOnly(['displayName', 'photoURL', 'updatedAt'])` and `role == existing().role`.
4. **Cross-Owner Spoofed Scan**: Creating `/users/victimUid/scans/scn_123456` with `userId: "attackerUid"` -> Rejected by `isOwner(userId)` and `data.userId == userId`.
5. **Client-Spoofed Timestamp**: `{ ..., createdAt: "2020-01-01T00:00:00Z" }` -> Rejected by `createdAt == request.time`.
6. **Email Spoof Admin Attempt**: Token with `email: "sinchanar276@gmail.com"` and `email_verified: false` -> Rejected by `request.auth.token.email_verified == true`.
7. **Oversized Denial-of-Wallet String**: Scan with `targetSummary` length 5000 chars or `scanId` 500 chars -> Rejected by `.size() <= 220` and `isValidScanId()`.
8. **Out-of-Range Numeric Score**: Scan with `score: 9999` or `score: -10` -> Rejected by `score >= 0 && score <= 100`.
9. **Path Variable ID Poisoning**: Document path `/users/bad$id/scans/../../etc` -> Rejected by `isValidId()` regex `^[a-zA-Z0-9_\\-]+$`.
10. **PII Leak Attempt**: Signed-in user reading `/users/otherUid/private/info` -> Rejected by `isOwner(userId) || isAdmin()`.
11. **Orphaned Subcollection Write**: Creating a scan under `/users/{uid}/scans/{scanId}` before parent `/users/{uid}` exists -> Rejected by Master Gate `exists(...)`.
12. **Self-Assigned Admin Document**: Standard user creating `/admins/{myUid}` -> Rejected by `isAdmin()`.
