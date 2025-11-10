// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyB1HrUCp3v4fF4Zkclpa-e32BaKmIOGUho",
  authDomain: "virtualclassroom-c778f.firebaseapp.com",
  projectId: "virtualclassroom-c778f",
  storageBucket: "virtualclassroom-c778f.appspot.com", // ✅ corrected domain
  messagingSenderId: "215444141963",
  appId: "1:215444141963:web:62becee24584afff0e618e",
  measurementId: "G-TY05PEMJ1M",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);