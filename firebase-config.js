// ===== STEP 2: PASTE YOUR FIREBASE SETTINGS HERE =====
// Firebase console > Project settings (gear icon) > Your apps > Web app > SDK setup and configuration > Config
// Replace the six "PASTE_HERE" values with your own. Keep the word "export".
// (These settings are not secret. Your security rules protect the data.)

export const firebaseConfig = {
  apiKey: "AIzaSyDOo7rAdKLm9Iqs07dX42FeGInD_cywScM",
  authDomain: "lost-and-found-2eaf7.firebaseapp.com",
  projectId: "lost-and-found-2eaf7",
  storageBucket: "lost-and-found-2eaf7.firebasestorage.app",
  messagingSenderId: "419200190111",
  appId: "1:419200190111:web:bf3829d537278a0c5d84aa",
  measurementId: "G-M5NMZ7162V"
};

// ===== STEP 6 (EXTRA): SWITCH ON AI PHOTO MATCHING =====
// Change false to true AFTER you add GEMINI_API_KEY in Vercel and redeploy.
export const AI_MATCHING = false;
