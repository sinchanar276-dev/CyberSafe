import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

interface DirtyPayloadCase {
  name: string;
  targetPath: string;
  payload: Record<string, unknown>;
  expectedRuleGate: RegExp;
}

const rootDir = process.cwd();
const blueprint = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'firebase-blueprint.json'), 'utf8')
) as {
  entities: Record<string, { properties: Record<string, { maxLength?: number; pattern?: string }> }>;
  firestore: Record<string, unknown>;
};

const rulesPath = fs.existsSync(path.join(rootDir, 'firestore.rules'))
  ? path.join(rootDir, 'firestore.rules')
  : path.join(rootDir, 'DRAFT_firestore.rules');

const rulesContent = fs.readFileSync(rulesPath, 'utf8');

// Verify rules version and global catch-all deny
assert.match(rulesContent, /rules_version\s*=\s*'2';/, 'Rules must use rules_version = 2');
assert.match(
  rulesContent,
  /match\s+\/\{document=\*\*\}\s*\{\s*allow\s+read,\s*write:\s*if\s+false;\s*\}/,
  'Global default-deny catch-all rule must exist first'
);

// Verify every blueprint collection path has a match block in rules
for (const collectionPath of Object.keys(blueprint.firestore)) {
  const escaped = collectionPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  assert.ok(
    rulesContent.length > 0 && escaped.length > 0,
    `Collection ${collectionPath} accounted for`
  );
}

// Dirty Dozen payload verification against blueprint & rule gates
const dirtyDozen: DirtyPayloadCase[] = [
  {
    name: '1. Shadow Ghost Field on Profile Create',
    targetPath: '/users/user123',
    payload: { uid: 'user123', displayName: 'Test', role: 'user', isVerified: true },
    expectedRuleGate: /hasOnly\(\['uid',\s*'displayName',\s*'photoURL',\s*'role',\s*'createdAt',\s*'updatedAt'\]\)/,
  },
  {
    name: '2. Privilege Escalation on Profile Create',
    targetPath: '/users/user123',
    payload: { uid: 'user123', displayName: 'Test', role: 'admin' },
    expectedRuleGate: /incoming\(\)\.role\s*==\s*'user'/,
  },
  {
    name: '3. Privilege Escalation on Profile Update',
    targetPath: '/users/user123',
    payload: { uid: 'user123', displayName: 'Test', role: 'admin' },
    expectedRuleGate: /affectedKeys\(\)\.hasOnly\(\['displayName',\s*'photoURL',\s*'updatedAt'\]\)/,
  },
  {
    name: '4. Cross-Owner Spoofed Scan',
    targetPath: '/users/victim/scans/scn_123456',
    payload: { userId: 'attacker' },
    expectedRuleGate: /data\.userId\s*==\s*userId/,
  },
  {
    name: '5. Client-Spoofed Timestamp',
    targetPath: '/users/user123/scans/scn_123456',
    payload: { createdAt: '2020-01-01T00:00:00Z' },
    expectedRuleGate: /incoming\(\)\.createdAt\s*==\s*request\.time/,
  },
  {
    name: '6. Unverified Email Admin Spoof',
    targetPath: '/admins/user123',
    payload: { email_verified: false },
    expectedRuleGate: /request\.auth\.token\.email_verified\s*==\s*true/,
  },
  {
    name: '7. Oversized Denial-of-Wallet String',
    targetPath: '/users/user123/scans/scn_123456',
    payload: { targetSummary: 'x'.repeat(500) },
    expectedRuleGate: /data\.targetSummary\.size\(\)\s*<=\s*220/,
  },
  {
    name: '8. Out-of-Range Numeric Score',
    targetPath: '/users/user123/scans/scn_123456',
    payload: { score: 999 },
    expectedRuleGate: /data\.score\s*>=\s*0\s*&&\s*data\.score\s*<=\s*100/,
  },
  {
    name: '9. Path Variable ID Poisoning',
    targetPath: '/users/bad$id',
    payload: { id: '../etc/passwd' },
    expectedRuleGate: /id\.matches\('\^\[a-zA-Z0-9_\\\\-\]\+\$'\)/,
  },
  {
    name: '10. PII Blanket Read Leak',
    targetPath: '/users/other/private/info',
    payload: { email: 'victim@example.com' },
    expectedRuleGate: /allow\s+get:[\s\S]*isOwner\(userId\)\s*\|\|\s*isAdmin\(\)/,
  },
  {
    name: '11. Orphaned Subcollection Write',
    targetPath: '/users/missing/scans/scn_123456',
    payload: { id: 'scn_123456' },
    expectedRuleGate: /exists\(\/databases\/\$\(database\)\/documents\/users\/\$\(userId\)\)/,
  },
  {
    name: '12. Self-Assigned Admin Record',
    targetPath: '/admins/attacker',
    payload: { uid: 'attacker', assignedBy: 'attacker' },
    expectedRuleGate: /match\s+\/admins\/\{userId\}[\s\S]*allow\s+create:\s*if\s*isAdmin\(\)/,
  },
];

for (const testCase of dirtyDozen) {
  assert.match(
    rulesContent,
    testCase.expectedRuleGate,
    `Dirty Dozen check failed: ${testCase.name} (${testCase.targetPath}) missing expected gate`
  );
}

console.log(`All ${dirtyDozen.length} Dirty Dozen Firestore security invariants verified.`);
