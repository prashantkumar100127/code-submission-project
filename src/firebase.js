import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDErQ7keM2P6hxFXzPOr0F7jj-ZRBDFfU",
  authDomain: "code-submission-platform.firebaseapp.com",
  projectId: "code-submission-platform",
  storageBucket: "code-submission-platform.appspot.com",
  messagingSenderId: "147121021413",
  appId: "1:147121021413:web:2725e3a1e7433f0224cf8c",
  measurementId: "G-81SEZ8Q912"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);
const analytics = getAnalytics(app);

export { app, db, storage, analytics };