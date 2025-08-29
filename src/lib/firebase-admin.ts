// src/lib/firebase-admin.ts
import { initializeApp, getApps, cert, App } from 'firebase-admin/app';
import { getFirestore, Firestore } from 'firebase-admin/firestore';

let app: App;
let db: Firestore;

if (getApps().length === 0) {
  const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT;
  
  if (serviceAccountJson) {
    // For local development and CI/CD, use the service account key
    const serviceAccount = JSON.parse(serviceAccountJson);
    app = initializeApp({
      credential: cert(serviceAccount),
      projectId: 'evenpath-ai',
    });
  } else {
    // In a managed environment like App Hosting or Cloud Functions,
    // the SDK automatically discovers credentials.
    app = initializeApp();
  }
} else {
  // If an app is already initialized, use it.
  app = getApps()[0];
}

db = getFirestore(app);

export { db };
