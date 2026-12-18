import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { initializeFirestore, doc, onSnapshot, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const app = initializeApp({
  apiKey: "AIzaSyAAOaP_wOvDNH4LKdaNI7xJwnvu6TG6Aws",
  authDomain: "tablette-6bca6.firebaseapp.com",
  projectId: "tablette-6bca6",
  storageBucket: "tablette-6bca6.firebasestorage.app",
  messagingSenderId: "1071579279080",
  appId: "1:1071579279080:web:90931cdd437bd4b75fa35d"
});
export const db = initializeFirestore(app, { experimentalAutoDetectLongPolling: true });
export const stateRef = doc(db, "app", "state");
export const DEF = { tablets: [{ id: 1, name: "Tablet 1" }], next: 2, sessions: [{ id: 1, name: "Session 1", data: {} }], active: 1, nexts: 2, font: "sans-serif" };
export { doc, onSnapshot, getDoc, setDoc };
