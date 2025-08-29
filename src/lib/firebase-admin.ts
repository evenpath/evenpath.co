// src/lib/firebase-admin.ts
import { initializeApp, getApps, cert, App } from 'firebase-admin/app';
import { getFirestore, Firestore } from 'firebase-admin/firestore';

// Define the service account structure for type safety.
interface ServiceAccount {
  type: string;
  project_id: string;
  private_key_id: string;
  private_key: string;
  client_email: string;
  client_id: string;
  auth_uri: string;
  token_uri: string;
  auth_provider_x509_cert_url: string;
  client_x509_cert_url: string;
}

let db: Firestore | null = null;

/**
 * Returns a singleton instance of the Firestore database.
 * Initializes the Firebase Admin SDK if it hasn't been already.
 */
export function getDb(): Firestore {
  if (db) {
    console.log('Firestore instance already available.');
    return db;
  }

  console.log('Firestore instance not found. Initializing Firebase Admin SDK...');

  if (getApps().length === 0) {
    const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT;
    
    if (serviceAccountJson) {
      console.log('Service account JSON found in environment variables.');
      try {
        const serviceAccount: ServiceAccount = JSON.parse(serviceAccountJson);
        console.log('Initializing with provided service account...');
        initializeApp({
          credential: cert(serviceAccount),
        });
         console.log('Firebase Admin SDK initialized successfully with service account.');
      } catch (error: any) {
        console.error('CRITICAL: Failed to parse or use FIREBASE_SERVICE_ACCOUNT. Error:', error.message);
        // Fallback to default initialization to support deployed environments.
        console.log('Falling back to default initialization...');
        initializeApp();
        console.log('Firebase Admin SDK initialized with default credentials.');
      }
    } else {
      console.log('No service account JSON found. Using default application credentials for a deployed environment.');
      initializeApp();
      console.log('Firebase Admin SDK initialized successfully with default credentials.');
    }
  } else {
    console.log('Firebase app already initialized.');
  }

  // Get the Firestore instance from the (now-initialized) app.
  db = getFirestore();
  console.log('Firestore instance obtained and cached.');
  return db;
}
