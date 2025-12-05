// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // Firestore
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDE2347yEhru4N6S4D1AgE-zkOsdnm-8MM",
  authDomain: "inventorymanagementsyste-e1d8a.firebaseapp.com",
  projectId: "inventorymanagementsyste-e1d8a",
  storageBucket: "inventorymanagementsyste-e1d8a.firebasestorage.app",
  messagingSenderId: "1065548042978",
  appId: "1:1065548042978:web:d9f359472f3667067704bb",
  measurementId: "G-ZYDEGMC2ZE"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app); // Firestore database
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { db, auth, googleProvider };
