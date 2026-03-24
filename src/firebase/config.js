import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBphc9j4XiAw8BGIqxQhHVmcAepvyeRVqY",
  authDomain: "pubsite-8eed4.firebaseapp.com",
  projectId: "pubsite-8eed4",
  storageBucket: "pubsite-8eed4.firebasestorage.app",
  messagingSenderId: "901150216180",
  appId: "1:901150216180:web:6875bba703b57dc72c33a1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Firebase Auth
export const auth = getAuth(app);

export default app;
