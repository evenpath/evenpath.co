// src/lib/firebase-admin.ts
import { initializeApp, getApps, cert, App } from 'firebase-admin/app';
import { getFirestore, Firestore } from 'firebase-admin/firestore';

let db: Firestore | null = null;

/**
 * Returns a singleton instance of the Firestore database.
 * Initializes the Firebase Admin SDK if it hasn't been already.
 */
export function getDb(): Firestore {
  if (db) {
    return db;
  }

  if (getApps().length === 0) {
    console.log('No Firebase app initialized yet. Initializing...');
    const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT;
    
    if (serviceAccountJson) {
      try {
        // The environment variable might be a string that needs parsing,
        // or it might be an object if the environment handles it automatically.
        const serviceAccount = typeof serviceAccountJson === 'string'
            ? JSON.parse(serviceAccountJson)
            : serviceAccountJson;

        console.log('Initializing Firebase Admin with provided service account...');
        initializeApp({
          credential: cert(serviceAccount),
        });
         console.log('Firebase Admin SDK initialized successfully with service account.');
      } catch (error: any) {
        console.error('CRITICAL: Failed to parse or use FIREBASE_SERVICE_ACCOUNT. Ensure it is a valid JSON string. Error:', error);
        // Throw an error to make it clear that the configuration is faulty.
        throw new Error('Invalid Firebase service account credentials provided. Please check your .env.local file.');
      }
    } else {
      // This is for the production environment on Firebase App Hosting
      console.log('No service account found in environment variables. Initializing with default application credentials for production.');
      initializeApp();
      console.log('Firebase Admin SDK initialized successfully with default credentials.');
    }
  } else {
    console.log('Firebase app already initialized.');
  }

  // Get the Firestore instance from the (now-initialized) app and cache it.
  db = getFirestore();
  console.log('Firestore instance obtained and cached.');
  return db;
}
