// Importamos las funciones necesarias de los SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Tu configuración de Firebase (Copiada de tu imagen)
const firebaseConfig = {
  apiKey: "AIzaSyAuDLoezsr3-SVLZFSbnwq1N23acNkqQjw",
  authDomain: "aarmy-e16c1.firebaseapp.com",
  projectId: "aarmy-e16c1",
  storageBucket: "aarmy-e16c1.firebasestorage.app",
  messagingSenderId: "744298306060",
  appId: "1:744298306060:web:a4344628bea53a4cde2c29"
};

// Inicializamos Firebase y la base de datos Firestore
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);