import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import {
  browserLocalPersistence,
  getAuth,
  GoogleAuthProvider,
  setPersistence
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getFunctions } from "firebase/functions";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

export function hasPublicFirebaseConfig() {
  return Object.values(firebaseConfig).every(Boolean);
}

let app: FirebaseApp | null = null;
let authInstance: ReturnType<typeof getAuth> | null = null;
let dbInstance: ReturnType<typeof getFirestore> | null = null;
let storageInstance: ReturnType<typeof getStorage> | null = null;
let functionsInstance: ReturnType<typeof getFunctions> | null = null;
let googleProviderInstance: GoogleAuthProvider | null = null;

export function getFirebaseApp(): FirebaseApp {
  if (!hasPublicFirebaseConfig()) {
    throw new Error("Firebase config is incomplete.");
  }

  if (!app) {
    app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  }

  return app;
}

export function getAuthInstance() {
  if (!hasPublicFirebaseConfig()) return null;
  if (!authInstance) {
    authInstance = getAuth(getFirebaseApp());
    void setPersistence(authInstance, browserLocalPersistence).catch(() => undefined);
  }
  return authInstance;
}

export function getDbInstance() {
  if (!hasPublicFirebaseConfig()) return null;
  if (!dbInstance) dbInstance = getFirestore(getFirebaseApp());
  return dbInstance;
}

export function getStorageInstance() {
  if (!hasPublicFirebaseConfig()) return null;
  if (!storageInstance) storageInstance = getStorage(getFirebaseApp());
  return storageInstance;
}

export function getFunctionsInstance() {
  if (!hasPublicFirebaseConfig()) return null;
  if (!functionsInstance) functionsInstance = getFunctions(getFirebaseApp());
  return functionsInstance;
}

export function getGoogleProvider() {
  if (!googleProviderInstance) googleProviderInstance = new GoogleAuthProvider();
  return googleProviderInstance;
}
