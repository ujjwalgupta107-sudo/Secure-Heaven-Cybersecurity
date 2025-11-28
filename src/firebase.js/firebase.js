// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAZS_Tph5qTShY64GRktUtVPE1fW1NtBUk",
  authDomain: "cryptography-app-17d9c.firebaseapp.com",
  projectId: "cryptography-app-17d9c",
  storageBucket: "cryptography-app-17d9c.firebasestorage.app",
  messagingSenderId: "188292479336",
  appId: "1:188292479336:web:eb36f46477a8cdf6553edd"
};

const app = initializeApp(firebaseConfig);

// Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
