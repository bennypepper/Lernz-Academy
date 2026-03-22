/**
 * dashboard.js — Dashboard Logic
 * 
 * Handles student and tutor dashboards, booking management,
 * and profile updates.
 */

import {
    auth, db, getAppId,
    doc, getDoc, updateDoc, addDoc,
    collection, query, where, getDocs
} from './config.js';

import {
    openDashboardModalDisplay, closeDashboardModal,
    dashboardModalContent
} from './modals.js';

import { showAuthForm } from './auth.js';

/**
 * Opens the dashboard modal and loads the appropriate dashboard.
 */
export async function openDashboardModal() {
    const user = auth.currentUser;
    if (!user || user.isAnonymous) {
        alert("Silakan masuk untuk melihat dashboard Anda.");
        showAuthForm(true);
        return;
    }

    openDashboardModalDisplay();
    dashboardModalContent.innerHTML = `<p class="text-center p-8 text-gray-500">Memuat data Anda...</p>`;

    try {
        const userRef = doc(db, `artifacts/${getAppId()}/users/${user.uid}`);
        const userDoc = await getDoc(userRef);

        if (userDoc.exists()) {
            const userData = { uid: user.uid, ...userDoc.data() };
            if (userData.role === 'Siswa') {
                await renderSiswaDashboard(userData);
            } else if (userData.role === 'Tutor') {
                await renderTutorDashboard(userData);
            }
        } else {
            throw new Error("Data pengguna tidak ditemukan di database.");
        }
    } catch (error) {
        console.error("Gagal membuka dashboard:", error);
        dashboardModalContent.innerHTML = `<p class="text-center p-8 text-red-500">Gagal memuat dashboard: ${error.message}</p>`;
    }
}

/**
 * Renders the student dashboard with booking history.
 */
async function renderSiswaDashboard(userData) {
    const bookingsRef = collection(db, `artifacts/${getAppId()}/bookings`);
    const q = query(bookingsRef, where("studentId", "==", userData.uid));
    const querySnapshot = await getDocs(q);

    let bookingsHtml = '<p class="mt-4 text-gray-500 text-center py-8">Anda belum memiliki booking kelas.</p>';

    if (!querySnapshot.empty) {
        bookingsHtml = querySnapshot.docs.map(docSnap => {
            const booking = docSnap.data();
            let statusClass = '';
            if (booking.status === 'Diterima') statusClass = 'text-green-700 bg-green-100';
            else if (booking.status === 'Ditolak') statusClass = 'text-red-700 bg-red-100';
            else statusClass = 'text-yellow-700 bg-yellow-100';

            const date = booking.createdAt?.seconds
                ? new Date(booking.createdAt.seconds * 1000).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })
                : '-';

            return `<div class="p-4 border border-gray-100 rounded-xl flex justify-between items-center mt-3 hover:bg-gray-50 transition-colors">
                        <div>
                            <p class="font-semibold text-gray-900">${booking.tutorName}</p>
                            <p class="text-sm text-gray-500">${date}</p>
                        </div>
                        <div class="flex items-center gap-3">
                            <span class="px-3 py-1 text-xs font-semibold rounded-full ${statusClass}">${booking.status}</span>
                            ${booking.status === 'Diterima' ? '<a href="http://wa.me/+6281333549403" target="_blank" class="text-sm text-lernz-blue hover:underline font-medium">Hubungi Tutor</a>' : ''}
                        </div>
                    </div>`;
        }).join('');
    }

    dashboardModalContent.innerHTML = `
        <h2 class="text-3xl font-bold text-gray-900">Dashboard Siswa</h2>
        <p class="mt-2 text-gray-600">Selamat datang, <span class="font-semibold">${userData.username}</span>!</p>
        <div class="mt-8">
            <h3 class="text-xl font-semibold text-gray-800">Riwayat Booking Saya</h3>
            <div class="space-y-2 mt-4">${bookingsHtml}</div>
        </div>`;
}

/**
 * Renders the tutor dashboard with profile editor and booking requests.
 */
async function renderTutorDashboard(userData) {
    const bookingsRef = collection(db, `artifacts/${getAppId()}/bookings`);
    const q = query(bookingsRef, where("tutorId", "==", userData.uid));
    const querySnapshot = await getDocs(q);

    let requestsHtml = '<p class="mt-4 text-gray-500 text-center py-8">Tidak ada permintaan booking saat ini.</p>';

    if (!querySnapshot.empty) {
        requestsHtml = querySnapshot.docs.map(docSnap => {
            const booking = docSnap.data();
            const date = booking.createdAt?.seconds
                ? new Date(booking.createdAt.seconds * 1000).toLocaleDateString('id-ID')
                : '-';

            return `<div class="p-4 border border-gray-100 rounded-xl flex justify-between items-center mt-3 hover:bg-gray-50 transition-colors">
                        <div>
                            <p class="font-semibold text-gray-900">Dari: ${booking.studentName}</p>
                            <p class="text-sm text-gray-500">${date}</p>
                        </div>
                        ${booking.status === 'Menunggu Konfirmasi'
                ? `<div class="flex gap-2">
                                <button data-booking-id="${docSnap.id}" class="accept-booking-btn text-sm bg-green-500 text-white px-4 py-1.5 rounded-lg hover:bg-green-600 font-medium transition-colors">Terima</button>
                                <button data-booking-id="${docSnap.id}" class="reject-booking-btn text-sm bg-red-500 text-white px-4 py-1.5 rounded-lg hover:bg-red-600 font-medium transition-colors">Tolak</button>
                            </div>`
                : `<span class="text-sm font-semibold text-gray-600">${booking.status}</span>`
            }
                    </div>`;
        }).join('');
    }

    dashboardModalContent.innerHTML = `
        <h2 class="text-3xl font-bold text-gray-900">Dashboard Tutor</h2>
        <p class="mt-2 text-gray-600">Selamat datang, <span class="font-semibold">${userData.username}</span>!</p>
        <div class="mt-8">
            <h3 class="text-xl font-semibold text-gray-800">Edit Profil Anda</h3>
            <form id="edit-profile-form" class="mt-4 space-y-4">
                <input name="username" type="text" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg" value="${userData.username || ''}" placeholder="Nama Lengkap">
                <input name="universitas" type="text" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg" value="${userData.universitas || ''}" placeholder="Universitas">
                <input name="jurusan" type="text" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg" value="${userData.jurusan || ''}" placeholder="Jurusan">
                <input name="pelajaran" type="text" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg" value="${userData.pelajaran || ''}" placeholder="Spesialisasi Mata Pelajaran">
                <textarea name="bio" rows="3" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg" placeholder="Bio Singkat">${userData.bio || ''}</textarea>
                <p id="profile-success" class="text-green-600 text-sm text-center hidden font-medium"></p>
                <button type="submit" class="w-full bg-lernz-blue text-white font-bold py-3 rounded-lg hover:bg-lernz-blue-dark btn-primary">Simpan Perubahan</button>
            </form>
        </div>
        <div class="mt-8 pt-6 border-t border-gray-200">
            <h3 class="text-xl font-semibold text-gray-800">Permintaan Booking</h3>
            <div class="space-y-2 mt-4">${requestsHtml}</div>
        </div>`;

    document.getElementById('edit-profile-form').addEventListener('submit', (e) => handleProfileUpdate(e, userData));
    document.querySelectorAll('.accept-booking-btn').forEach(b =>
        b.addEventListener('click', () => handleBookingAction(b.dataset.bookingId, 'Diterima', userData))
    );
    document.querySelectorAll('.reject-booking-btn').forEach(b =>
        b.addEventListener('click', () => handleBookingAction(b.dataset.bookingId, 'Ditolak', userData))
    );
}

/**
 * Handles tutor profile form submission.
 */
async function handleProfileUpdate(e, userData) {
    e.preventDefault();
    const successDiv = document.getElementById('profile-success');
    const formData = new FormData(e.target);
    const updatedData = Object.fromEntries(formData.entries());

    try {
        const userRef = doc(db, `artifacts/${getAppId()}/users/${userData.uid}`);
        await updateDoc(userRef, updatedData);
        successDiv.textContent = "Profil berhasil diperbarui!";
        successDiv.classList.remove('hidden');
        setTimeout(() => successDiv.classList.add('hidden'), 3000);
    } catch (error) {
        console.error("Error updating profile: ", error);
        alert("Gagal memperbarui profil.");
    }
}

/**
 * Handles class booking from a tutor profile modal.
 */
export async function handleBooking(e) {
    const user = auth.currentUser;
    if (!user || user.isAnonymous) {
        alert("Anda harus login terlebih dahulu untuk memesan kelas.");
        showAuthForm(true);
        return;
    }

    const button = e.target;
    button.disabled = true;
    button.textContent = "Memproses...";

    try {
        const userRef = doc(db, `artifacts/${getAppId()}/users/${user.uid}`);
        const userDoc = await getDoc(userRef);

        if (!userDoc.exists()) throw new Error("Data pengguna tidak ditemukan.");

        const userData = { uid: user.uid, ...userDoc.data() };

        if (userData.role !== 'Siswa') {
            alert("Hanya siswa yang dapat memesan kelas.");
            button.disabled = false;
            button.textContent = "Pesan Kelas Sekarang";
            return;
        }

        await addDoc(collection(db, `artifacts/${getAppId()}/bookings`), {
            studentId: userData.uid,
            studentName: userData.username,
            tutorId: button.dataset.tutorId,
            tutorName: button.dataset.tutorName,
            status: "Menunggu Konfirmasi",
            createdAt: new Date()
        });

        button.textContent = "Permintaan Terkirim!";
        button.classList.remove('bg-lernz-blue', 'hover:bg-lernz-blue-dark');
        button.classList.add('bg-green-500');
    } catch (error) {
        console.error("Error creating booking: ", error);
        alert(`Gagal mengirim permintaan booking: ${error.message}`);
        button.disabled = false;
        button.textContent = "Pesan Kelas Sekarang";
    }
}

/**
 * Handles accepting or rejecting a booking request.
 */
async function handleBookingAction(bookingId, status, tutorData) {
    try {
        const bookingRef = doc(db, `artifacts/${getAppId()}/bookings`, bookingId);
        await updateDoc(bookingRef, { status });
        await renderTutorDashboard(tutorData);
    } catch (error) {
        console.error("Error updating booking: ", error);
        alert("Gagal memperbarui status booking.");
    }
}
