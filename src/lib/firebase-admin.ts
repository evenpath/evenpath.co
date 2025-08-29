
// src/lib/firebase-admin.ts
import { initializeApp, getApps, cert, App } from 'firebase-admin/app';
import { getFirestore, Firestore } from 'firebase-admin/firestore';

let app: App;
let db: Firestore;

const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT;

console.log('Attempting to initialize Firebase Admin SDK...');

if (getApps().length === 0) {
  if (serviceAccountJson) {
    console.log('Service account JSON found, initializing with credentials...');
    try {
      const serviceAccount = JSON.parse(serviceAccountJson);
      app = initializeApp({
        credential: cert(serviceAccount),
      });
      console.log('Firebase Admin SDK initialized successfully with service account.');
    } catch (error) {
      console.error('Failed to parse FIREBASE_SERVICE_ACCOUNT JSON:', error);
      // Fallback to default initialization if JSON parsing fails
      app = initializeApp();
      console.log('Fell back to default Firebase Admin SDK initialization.');
    }
  } else {
    console.log('No service account JSON found. Using default application credentials...');
    // In a managed environment like App Hosting or Cloud Functions,
    // the SDK automatically discovers credentials.
    app = initializeApp();
    console.log('Firebase Admin SDK initialized successfully with default credentials.');
  }
} else {
  // If an app is already initialized, use it.
  console.log('Firebase Admin SDK already initialized.');
  app = getApps()[0];
}

try {
  db = getFirestore(app);
  console.log('Firestore instance obtained successfully.');
} catch (error) {
    console.error('Error obtaining Firestore instance:', error);
    // This will help diagnose if getFirestore is the point of failure.
}


export { db };
