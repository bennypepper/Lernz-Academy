/**
 * auth.js — Authentication Logic
 * 
 * Handles user registration, login, logout,
 * and dynamic navbar UI updates.
 */

import {
    auth, db, getAppId,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    doc, setDoc
} from './config.js';

import { openAuthModal, closeAuthModal, authModalContent } from './modals.js';
import { openDashboardModal } from './dashboard.js';

/**
 * Updates the navbar buttons based on auth state.
 * Shows Login/Signup for guests, Dashboard/Logout for authenticated users.
 */
function updateUI(user) {
    const authButtonsContainer = document.getElementById('auth-buttons');

    if (user && !user.isAnonymous) {
        authButtonsContainer.innerHTML = `
            <button id="dashboard-btn" class="text-gray-600 hover:text-lernz-blue font-semibold transition-colors">Dashboard</button>
            <button id="logout-btn" class="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-600 transition-colors">Logout</button>`;
        document.getElementById('logout-btn').addEventListener('click', () => signOut(auth));
        document.getElementById('dashboard-btn').addEventListener('click', openDashboardModal);
    } else {
        authButtonsContainer.innerHTML = `
            <button id="login-btn" class="hidden md:block text-gray-600 hover:text-lernz-blue nav-link font-medium">Masuk</button>
            <button id="signup-btn" class="bg-lernz-blue text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-lernz-blue-dark btn-primary">Daftar Gratis</button>`;
        document.getElementById('login-btn').addEventListener('click', () => showAuthForm(true));
        document.getElementById('signup-btn').addEventListener('click', () => showAuthForm(false));
    }
}

/**
 * Renders the login or signup form inside the auth modal.
 */
export function showAuthForm(isLogin) {
    const title = isLogin ? 'Masuk ke Akun Anda' : 'Buat Akun Baru';
    const buttonText = isLogin ? 'Masuk' : 'Daftar';
    const switchText = isLogin
        ? 'Belum punya akun? <a href="#" id="switch-to-signup" class="font-semibold text-lernz-blue hover:underline">Daftar</a>'
        : 'Sudah punya akun? <a href="#" id="switch-to-login" class="font-semibold text-lernz-blue hover:underline">Masuk</a>';

    authModalContent.innerHTML = `
        <h2 class="text-2xl md:text-3xl font-bold text-center text-gray-900">${title}</h2>
        <form id="auth-form" class="mt-8 space-y-6">
            <div class="${isLogin ? 'hidden' : ''}">
                <label for="username" class="sr-only">Username</label>
                <input id="username" name="username" type="text" class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-lernz-blue" placeholder="Username">
            </div>
            <div class="${isLogin ? 'hidden' : ''} py-2">
                <fieldset>
                    <legend class="text-center text-sm font-medium text-gray-700 mb-2">Saya ingin mendaftar sebagai:</legend>
                    <div class="flex justify-center gap-x-6">
                        <label class="flex items-center cursor-pointer"><input type="radio" name="role" value="Siswa" checked class="mr-2 h-4 w-4 text-lernz-blue focus:ring-lernz-blue">Siswa</label>
                        <label class="flex items-center cursor-pointer"><input type="radio" name="role" value="Tutor" class="mr-2 h-4 w-4 text-lernz-blue focus:ring-lernz-blue">Tutor</label>
                    </div>
                </fieldset>
            </div>
            <div>
                <label for="email" class="sr-only">Email</label>
                <input id="email" name="email" type="email" autocomplete="email" required class="w-full px-4 py-3 border border-gray-300 rounded-lg" placeholder="Alamat email">
            </div>
            <div>
                <label for="password" class="sr-only">Password</label>
                <input id="password" name="password" type="password" autocomplete="current-password" required class="w-full px-4 py-3 border border-gray-300 rounded-lg" placeholder="Password (minimal 6 karakter)">
            </div>
            <p id="auth-error" class="text-red-500 text-sm text-center hidden"></p>
            <div>
                <button type="submit" class="w-full flex justify-center py-3 px-4 text-base font-medium rounded-lg text-white bg-lernz-blue hover:bg-lernz-blue-dark btn-primary">
                    ${buttonText}
                </button>
            </div>
        </form>
        <p class="mt-6 text-center text-sm text-gray-600">${switchText}</p>`;

    openAuthModal(isLogin);

    document.getElementById('auth-form').addEventListener('submit', (e) => handleAuthForm(e, isLogin));

    if (isLogin) {
        document.getElementById('switch-to-signup').addEventListener('click', (e) => { e.preventDefault(); showAuthForm(false); });
    } else {
        document.getElementById('switch-to-login').addEventListener('click', (e) => { e.preventDefault(); showAuthForm(true); });
    }
}

/**
 * Handles auth form submission (login or signup).
 */
async function handleAuthForm(e, isLogin) {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    const errorDiv = document.getElementById('auth-error');
    errorDiv.textContent = '';
    errorDiv.classList.add('hidden');

    try {
        if (isLogin) {
            await signInWithEmailAndPassword(auth, email, password);
        } else {
            const username = e.target.username.value;
            const role = e.target.role.value;
            if (!username || !role) {
                throw new Error("Username dan Peran tidak boleh kosong.");
            }
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const userRef = doc(db, `artifacts/${getAppId()}/users/${userCredential.user.uid}`);

            const userData = {
                username,
                email,
                role,
                createdAt: new Date()
            };

            if (role === 'Tutor') {
                Object.assign(userData, {
                    universitas: "",
                    jurusan: "",
                    pelajaran: "",
                    harga: 0,
                    bio: "Tutor baru di Lernz Academy.",
                    level: "SMA",
                    foto: "https://placehold.co/600x400/EBF4FF/7F9CF5?text=Foto+Profil"
                });
            }
            await setDoc(userRef, userData);
        }
        closeAuthModal();
    } catch (error) {
        console.error("Authentication error:", error);
        errorDiv.textContent = "Gagal. " + (error.code === 'auth/email-already-in-use'
            ? 'Email sudah terdaftar.'
            : 'Periksa kembali email dan password Anda.');
        errorDiv.classList.remove('hidden');
    }
}

/**
 * Initializes auth state listener.
 */
export function initAuth() {
    onAuthStateChanged(auth, (user) => {
        updateUI(user);
    });
}
