# Security Specification - Poster Archive

This document evaluates security bounds for the Swiss Poster Archive Firestore database under a Zero-Trust architecture.

## 1. Data Invariants

- **Public Viewability**: Any user (signed in or anonymous) can read or query any poster.
- **Creator Ownership**: Only authenticated users with a verified Firebase Auth session can create, update, or delete posters.
- **Identity Integrity**: The `ownerId` field must match `request.auth.uid`.
- **Key Validation**: No "Ghost Fields" (additional undocumented fields) are allowed on create or update.
- **Categorization Limits**: The `category` field must be strictly bounded to `Form`, `Typography`, or `Image`.
- **String Sizes**: Title, description, and imageUrl should have size limits to prevent Denial of Wallet/resource exhaustion.

## 2. The "Dirty Dozen" Malicious Payloads

The following payloads must be strictly blocked by the rules:

1. **Anonymous Creation**: Writing a new poster doc without being signed in.
2. **Identity Spoofing**: Signed-in user 'A' attempts to write a poster setting `ownerId` to user 'B'.
3. **Ghost Fields Update**: Attempting to inject `isAdmin: true` during update.
4. **Invalid Category**: Submitting a category of `"Classic"` instead of `Form`, `Typography`, or `Image`.
5. **Title Size Poisoning**: Submitting a Title that is longer than 200 characters.
6. **Description Size Poisoning**: Submitting a Description containing a 100KB string.
7. **Bypassing Timestamp Integrity**: Supplying a client timestamp for `createdAt` instead of `request.time`.
8. **Immortality Breach**: Trying to modify `ownerId` during an update.
9. **Tampering with Creation Date**: Trying to modify `createdAt` during an update.
10. **Hijacking Other's Poster**: User 'B' attempts to update User 'A''s poster.
11. **Malicious Deletion**: User 'B' attempts to delete User 'A''s poster.
12. **Blanket Query Scrape**: Accessing documents outside the standard limits of size/ownership if query enforcers were circumvented.

## 3. Security Rules Plan (`firestore.rules`)

We will define:
- Reusable helpers `isValidId`, `incoming`, `existing`, `isSignedIn`, `isValidPoster`.
- Catch-all default deny.
- Read permissions to everyone (`allow read, get, list: if true;`).
- Write permissions strictly constrained to creator.
