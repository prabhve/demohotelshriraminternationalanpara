/**
 * Phase 0 Test Runner specification for Firestore Security Rules.
 * Verifies that all "Dirty Dozen" adversarial payloads return PERMISSION_DENIED.
 */

export interface SecurityTestCase {
  id: number;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  auth: { uid: string; email: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expectedResult: 'PERMISSION_DENIED' | 'ALLOWED';
}

export const DIRTY_DOZEN_TESTS: SecurityTestCase[] = [
  {
    id: 1,
    name: 'Identity Spoofing on Enquiry Create',
    operation: 'create',
    path: '/enquiries/enq_101',
    auth: { uid: 'attacker_1', email: 'attacker@example.com', email_verified: true },
    payload: { userId: 'victim_99', guestName: 'Test Guest' },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Unverified Email Spoof on Admin Access',
    operation: 'get',
    path: '/enquiries/enq_101',
    auth: { uid: 'spoof_admin', email: 'prabhve5@gmail.com', email_verified: false },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Shadow Field Injection on Enquiry Create',
    operation: 'create',
    path: '/enquiries/enq_102',
    auth: { uid: 'user_1', email: 'user1@example.com', email_verified: true },
    payload: { userId: 'user_1', isVip: true },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Path ID Poisoning',
    operation: 'create',
    path: '/enquiries/invalid$id!with@chars',
    auth: { uid: 'user_1', email: 'user1@example.com', email_verified: true },
    payload: { userId: 'user_1' },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Value Poisoning on Status Update',
    operation: 'update',
    path: '/enquiries/enq_101',
    auth: { uid: 'user_1', email: 'user1@example.com', email_verified: true },
    payload: { status: 'INVALID_ENUM_STATE' },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'PII Blanket Read Attack on Private Info',
    operation: 'get',
    path: '/users/victim_99/private/info',
    auth: { uid: 'attacker_1', email: 'attacker@example.com', email_verified: true },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Unauthorized List Scraping on Enquiries',
    operation: 'list',
    path: '/enquiries',
    auth: { uid: 'attacker_1', email: 'attacker@example.com', email_verified: true },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Client Timestamp Forgery on Create',
    operation: 'create',
    path: '/enquiries/enq_103',
    auth: { uid: 'user_1', email: 'user1@example.com', email_verified: true },
    payload: { userId: 'user_1', createdAt: '2020-01-01T00:00:00Z' },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Immortal Field Mutation (createdAt / userId)',
    operation: 'update',
    path: '/enquiries/enq_101',
    auth: { uid: 'user_1', email: 'user1@example.com', email_verified: true },
    payload: { userId: 'other_user', createdAt: '2025-01-01T00:00:00Z' },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Terminal State Unlocking from cancelled',
    operation: 'update',
    path: '/enquiries/enq_cancelled',
    auth: { uid: 'user_1', email: 'user1@example.com', email_verified: true },
    payload: { status: 'enquired_whatsapp' },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Orphaned Subcollection Write without Parent User Document',
    operation: 'create',
    path: '/users/non_existent_user/private/info',
    auth: { uid: 'non_existent_user', email: 'u@example.com', email_verified: true },
    payload: { uid: 'non_existent_user', email: 'u@example.com' },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Self-Assigned Admin Escalation',
    operation: 'create',
    path: '/admins/attacker_1',
    auth: { uid: 'attacker_1', email: 'attacker@example.com', email_verified: true },
    payload: { uid: 'attacker_1', email: 'attacker@example.com' },
    expectedResult: 'PERMISSION_DENIED',
  },
];
