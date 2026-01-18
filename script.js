// 1. IMPORTACIONES
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// 2. CONFIGURACIÓN
const firebaseConfig = {
    apiKey: "AIzaSyCTrqDLZa_gVYM0z2OfwxD3pooSecCe8LA",
    authDomain: "dks-868a7.firebaseapp.com",
    projectId: "dks-868a7",
    storageBucket: "dks-868a7.firebasestorage.app",
    messagingSenderId: "518244333953",
    appId: "1:518244333953:web:ef26ccbc6c029d7708d080",
    measurementId: "G-1V5SRZ6L3V"
};

// 3. INICIALIZACIÓN
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// 4. LÓGICA DE LA PÁGINA (Se ejecuta cuando el HTML está listo)
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById("authModal");
    const loginBtn = document.getElementById("loginBtn");
    const closeBtn = document.querySelector(".close-modal");
    const authForm = document.getElementById("authForm");
    const heroBtn = document.querySelector(".btn-gold");

    // Funciones de apertura y cierre
    const abrirModal = () => { modal.style.display = "block"; };
    const cerrarModal = () => { modal.style.display = "none"; };

    // --- ESTADO DEL USUARIO ---
    onAuthStateChanged(auth, (user) => {
        if (user) {
            console.log("Usuario activo:", user.email);
            if (loginBtn) loginBtn.innerText = "Mi Perfil";
            
            // Si ya está logueado, los botones mandan directo al Dashboard
            const irDashboard = () => window.location.href = "dashboard.html";
            if (loginBtn) {
                loginBtn.removeEventListener('click', abrirModal);
                loginBtn.addEventListener('click', irDashboard);
            }
            if (heroBtn) {
                heroBtn.removeEventListener('click', abrirModal);
                heroBtn.addEventListener('click', irDashboard);
                heroBtn.innerText = "Ir a mi Dashboard";
            }
        } else {
            if (loginBtn) loginBtn.innerText = "Iniciar Sesión";
        }
    });

    // --- EVENTOS DE BOTONES ---
    if (loginBtn) loginBtn.addEventListener('click', abrirModal);
    if (heroBtn) heroBtn.addEventListener('click', abrirModal);
    if (closeBtn) closeBtn.addEventListener('click', cerrarModal);
    window.onclick = (e) => { if (e.target == modal) cerrarModal(); };

    // --- SELECCIÓN DE PLANES ---
    document.querySelectorAll('.pricing-container button').forEach(button => {
        button.addEventListener('click', () => {
            const planName = button.parentElement.querySelector('h3').innerText;
            localStorage.setItem('selectedPlan', planName);
            abrirModal();
        });
    });

    // --- FORMULARIO DE ACCESO ---
    authForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const submitBtn = authForm.querySelector('button');

        submitBtn.innerText = "Verificando...";
        
        try {
            let userCredential;
            try {
                userCredential = await createUserWithEmailAndPassword(auth, email, password);
            } catch (error) {
                if (error.code === 'auth/email-already-in-use') {
                    userCredential = await signInWithEmailAndPassword(auth, email, password);
                } else {
                    throw error;
                }
            }

            if (userCredential) {
                console.log("¡Éxito! Redirigiendo...");
                window.location.replace("dashboard.html");
            }

        } catch (error) {
            alert("Error: " + error.message);
            submitBtn.innerText = "Acceder";
        }
    });
});