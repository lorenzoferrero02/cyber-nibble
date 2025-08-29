// src/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Qui metti i dati del tuo progetto Firebase
const firebaseConfig = {
    apiKey: "AIzaSyDi09K32pyjsXZ2Kp1FXMw9UJiCRTpydTg",
    authDomain: "llc-produc.firebaseapp.com",
    projectId: "llc-produc",
    storageBucket: "llc-produc.firebasestorage.app",
    messagingSenderId: "477602982146",
    appId: "1:477602982146:web:2b4cd4768d37f30fb8fa1b",
    measurementId: "G-MPDJT11BFZ"
};

// Inizializza Firebase
const app = initializeApp(firebaseConfig);

// Esporta l'oggetto auth per usarlo altrove
export const auth = getAuth(app);
export default app;
