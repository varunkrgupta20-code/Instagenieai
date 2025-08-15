# InstaGenie AI — Clean Starter (Vercel + Firebase ready)
- `/` = Login page (Google + Email/Password)
- `/Dashboard` = post-login UI (your design; 'Text→Image' replaces duplicate 3D)
- Only one dashboard page: `pages/Dashboard.js` (prevents case-conflict)
- Firebase initialized client-only (reads NEXT_PUBLIC_* env vars)
- Node 18 enforced

## Deploy
1) Firebase Web App → copy config.
2) Vercel → Project → Environment Variables → add:
   NEXT_PUBLIC_FIREBASE_API_KEY, NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN, NEXT_PUBLIC_FIREBASE_PROJECT_ID,
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET, NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID, NEXT_PUBLIC_FIREBASE_APP_ID
3) Firebase Auth → enable Google + Email/Password; add authorized domains.
4) Import this folder into GitHub and connect to Vercel (or upload the folder).

## Troubleshooting
- invalid-api-key → env typo/missing; then Redeploy with "Clear build cache".
- domain not authorized → add domain in Firebase Auth.
- case conflict → ensure ONLY pages/Dashboard.js exists.
