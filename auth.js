import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCTrqDLZa_gVYM0z2OfwxD3pooSecCe8LA",
    authDomain: "dks-868a7.firebaseapp.com",
    projectId: "dks-868a7",
    storageBucket: "dks-868a7.firebasestorage.app",
    messagingSenderId: "518244333953",
    appId: "1:518244333953:web:ef26ccbc6c029d7708d080"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);