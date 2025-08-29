// src/lib/firebase-admin.ts
'use server';

import { initializeApp, getApps, cert, App } from 'firebase-admin/app';
import { getFirestore, Firestore } from 'firebase-admin/firestore';

let app: App;
let db: Firestore;

if (getApps().length === 0) {
  const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (serviceAccountJson) {
    // Running in a local or CI environment with service account credentials
    initializeApp({
      credential: cert(JSON.parse(serviceAccountJson)),
      projectId: 'evenpath-ai', // Make sure this matches your Firebase project ID
    });
  } else {
    // Running in a Firebase environment (e.g., App Hosting, Cloud Functions)
    // The SDK will automatically discover credentials.
    initializeApp();
  }
}

app = getApps()[0];
db = getFirestore(app);

export { db };
