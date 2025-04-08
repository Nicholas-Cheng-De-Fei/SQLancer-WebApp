// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBnN_miLRMPYUx2MrWxE3WZU-SVx6ctOGE",
  authDomain: "sqlancer-19.firebaseapp.com",
  projectId: "sqlancer-19",
  storageBucket: "sqlancer-19.firebasestorage.app",
  messagingSenderId: "239567853974",
  appId: "1:239567853974:web:0506e90cbc4b693d9ea5b7",
  measurementId: "G-LV8MDB0F4Q"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };