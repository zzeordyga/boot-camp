import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB6EfdA_1xK4rteGQYetBCiO5BcdClFRA8",
  authDomain: "nextjs-firebase-assignment.firebaseapp.com",
  projectId: "nextjs-firebase-assignment",
  storageBucket: "nextjs-firebase-assignment.firebasestorage.app",
  messagingSenderId: "929300710650",
  appId: "1:929300710650:web:a37fac5e596d54daf97543",
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId
);

// Reuse the app across hot reloads
const app = isFirebaseConfigured
  ? getApps().length
    ? getApp()
    : initializeApp(firebaseConfig)
  : null;

export const db = app ? getFirestore(app) : null;
