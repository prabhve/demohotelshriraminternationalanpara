# Phase 0: Payload-First Security TDD (`security_spec.md`)

## 1. Data Invariants
1. **Default-Deny Catch-All**: No read or write is permitted on any path unless explicitly matched and verified.
2. **Verified Authentication Gate**: All writes require `request.auth != null` and `request.auth.token.email_verified == true`.
3. **Path Variable Hardening**: Every document ID (`userId`, `docId`, `enquiryId`, `adminId`) must match `^[a-zA-Z0-9_\-]+$` and be `<= 128` characters.
4. **PII Isolation (Split Collection)**: `/users/{userId}` stores only public `displayName`, while PII (`email`, `phone`) is isolated in `/users/{userId}/private/info` and readable strictly by the owner (`request.auth.uid == userId`) or a verified admin.
5. **Relational Sync (Master Gate)**: Creating or reading `/users/{userId}/private/info` requires the parent `/users/{userId}` document to exist and belong to `request.auth.uid`.
6. **Temporal Integrity**: `createdAt` on create and `updatedAt` on create/update must equal `request.time`. `createdAt` and `userId` are immutable on update.
7. **Terminal State Locking**: Once a `BookingEnquiry` reaches `status == 'cancelled'`, non-admin users cannot perform further updates.
8. **Secure List Queries**: `allow list` on `/enquiries/{enquiryId}` strictly checks `resource.data.userId == request.auth.uid` (or `isAdmin()`), preventing unauthorized query scraping without O(n) `get()` calls.

## 2. The "Dirty Dozen" Payloads (Designed to Break Identity, Integrity & State)

1. **Payload 1 (Identity Spoofing on Enquiry Create)**: `userId` set to `"victim-uid-999"` while authenticated as `"attacker-uid-111"`. -> `PERMISSION_DENIED`
2. **Payload 2 (Unverified Email Spoof)**: Authenticated user with `email: "prabhve5@gmail.com"` but `email_verified: false` attempting admin read/write. -> `PERMISSION_DENIED`
3. **Payload 3 (Shadow Field Injection on Create)**: Valid `BookingEnquiry` payload plus extra key `"isVip": true`. -> `PERMISSION_DENIED`
4. **Payload 4 (Path ID Poisoning)**: Creating an enquiry with a 500-character document ID or invalid characters (`enquiry$id!`). -> `PERMISSION_DENIED`
5. **Payload 5 (Value Poisoning on Update)**: Updating `status` on `/enquiries/{id}` to `"hacked_status"` or a 1MB string while passing `affectedKeys().hasOnly(['status', 'updatedAt'])`. -> `PERMISSION_DENIED`
6. **Payload 6 (PII Blanket Read Attack)**: User `"attacker-uid-111"` attempting `get` on `/users/victim-uid-999/private/info`. -> `PERMISSION_DENIED`
7. **Payload 7 (Query Trust / Unauthorized List Scraping)**: User `"attacker-uid-111"` attempting an unconstrained `list` on `/enquiries` without filtering `userId == request.auth.uid`. -> `PERMISSION_DENIED`
8. **Payload 8 (Client Timestamp Forgery)**: Creating `/enquiries/{id}` with `createdAt` set to a past timestamp instead of `request.time`. -> `PERMISSION_DENIED`
9. **Payload 9 (Immortal Field Mutation)**: Updating `createdAt` or `userId` on an existing `/enquiries/{id}` document. -> `PERMISSION_DENIED`
10. **Payload 10 (Terminal State Unlocking)**: User attempting to update `status` from `'cancelled'` back to `'enquired_whatsapp'`. -> `PERMISSION_DENIED`
11. **Payload 11 (Orphaned Subcollection Write)**: User attempting to create `/users/{userId}/private/info` when parent `/users/{userId}` does not exist. -> `PERMISSION_DENIED`
12. **Payload 12 (Self-Assigned Admin Escalation)**: User attempting to write a document to `/admins/{uid}` to grant themselves admin privileges. -> `PERMISSION_DENIED`
