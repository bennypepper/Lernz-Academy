/**
 * tutors.js — Tutor Rendering & Filtering
 * 
 * Handles rendering the tutor card grid,
 * search filtering, level filtering, and tutor profile modal.
 */

import { tutors } from './data.js';
import { auth } from './config.js';
import { openTutorModalDisplay, closeTutorModal, tutorModalContent } from './modals.js';
import { handleBooking } from './dashboard.js';
import { showAuthForm } from './auth.js';

const tutorGrid = document.getElementById('tutor-grid');
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-btn');
const noResultsDiv = document.getElementById('no-results');

/**
 * Renders a list of tutor cards into the grid.
 */
function renderTutors(tutorList) {
    tutorGrid.innerHTML = '';
    noResultsDiv.classList.toggle('hidden', tutorList.length > 0);

    tutorList.forEach((tutor, index) => {
        const delay = Math.min(index * 50, 300);
        tutorGrid.innerHTML += `
        <div class="tutor-card bg-white rounded-xl shadow-lg overflow-hidden flex flex-col" data-aos="fade-up" data-aos-delay="${delay}">
            <div class="relative overflow-hidden">
                <img class="h-80 w-full object-cover object-top transition-transform duration-500 hover:scale-105" 
                     src="${tutor.foto}" alt="Foto ${tutor.nama}" 
                     onerror="this.onerror=null;this.src='https://placehold.co/600x400/EBF4FF/7F9CF5?text=Foto+Tutor';"
                     loading="lazy">
                <div class="absolute top-3 right-3">
                    <span class="bg-white/90 backdrop-blur-sm text-lernz-blue px-3 py-1 rounded-full text-xs font-bold shadow-sm">${tutor.level}</span>
                </div>
            </div>
            <div class="p-6 flex flex-col flex-grow">
                <h3 class="text-xl font-bold text-gray-900">${tutor.nama}</h3>
                <p class="text-sm font-medium text-lernz-blue mt-1">${tutor.universitas}</p>
                <p class="text-xs text-gray-500 mt-0.5">${tutor.jurusan}</p>
                <div class="mt-3">
                    <span class="inline-block bg-blue-50 text-lernz-blue px-2.5 py-1 rounded-md text-xs font-semibold">${tutor.pelajaran}</span>
                </div>
                <p class="text-gray-600 mt-3 text-sm italic flex-grow line-clamp-3">"${tutor.bio}"</p>
                <div class="mt-5 pt-4 border-t border-gray-100 flex justify-between items-center">
                    <p class="text-lg font-bold text-lernz-blue">Rp ${tutor.harga.toLocaleString('id-ID')}<span class="font-normal text-xs text-gray-500">/jam</span></p>
                    <button data-id="${tutor.id}" class="open-tutor-modal-btn bg-blue-50 text-lernz-blue px-4 py-2 rounded-lg font-semibold text-sm hover:bg-blue-100 transition-colors">
                        Lihat Profil
                    </button>
                </div>
            </div>
        </div>`;
    });

    addTutorModalButtonListeners();
}

/**
 * Attaches click listeners to all "Lihat Profil" buttons.
 */
function addTutorModalButtonListeners() {
    document.querySelectorAll('.open-tutor-modal-btn').forEach(button => {
        button.addEventListener('click', function () {
            openTutorProfile(parseInt(this.dataset.id));
        });
    });
}

/**
 * Opens the tutor profile modal with detailed information.
 */
function openTutorProfile(tutorId) {
    const tutor = tutors.find(t => t.id === tutorId);
    if (!tutor) return;

    tutorModalContent.innerHTML = `
        <div class="w-full md:w-2/5 flex-shrink-0 bg-gray-100 relative">
            <img src="${tutor.foto}" alt="Foto ${tutor.nama}" class="w-full h-full object-cover" 
                 onerror="this.onerror=null;this.src='https://placehold.co/600x400/EBF4FF/7F9CF5?text=Foto+Tutor';">
            <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent md:hidden"></div>
        </div>
        <div class="p-8 flex flex-col flex-grow overflow-y-auto">
            <div class="flex-grow">
                <span class="inline-block bg-blue-100 text-lernz-blue px-3 py-1 rounded-full text-sm font-semibold">${tutor.level}</span>
                <h2 class="text-3xl font-bold text-gray-900 mt-4">${tutor.nama}</h2>
                <p class="text-md text-gray-600 mt-1">${tutor.universitas} — ${tutor.jurusan}</p>
                <h3 class="text-xl font-bold text-gray-800 mt-8 mb-2">Tentang Tutor</h3>
                <p class="text-gray-700 leading-relaxed">${tutor.bio}</p>
                <h3 class="text-xl font-bold text-gray-800 mt-8 mb-2">Spesialisasi</h3>
                <span class="inline-block bg-blue-50 text-lernz-blue px-3 py-1.5 rounded-lg text-sm font-semibold">${tutor.pelajaran}</span>
            </div>
            <div class="mt-8 pt-6 border-t border-gray-200">
                <div class="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p class="text-2xl font-bold text-lernz-blue">Rp ${tutor.harga.toLocaleString('id-ID')}<span class="font-normal text-base text-gray-500">/jam</span></p>
                    <button id="book-class-btn" data-tutor-id="${tutor.id}" data-tutor-name="${tutor.nama}" 
                            class="w-full sm:w-auto bg-lernz-blue text-white font-bold px-8 py-3 rounded-lg hover:bg-lernz-blue-dark btn-primary">
                        Pesan Kelas Sekarang
                    </button>
                </div>
            </div>
        </div>
        <button id="close-tutor-modal-btn" class="absolute top-4 right-4 text-gray-500 hover:text-gray-800 bg-white/70 backdrop-blur-sm rounded-full p-2 transition-colors shadow-sm">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>`;

    openTutorModalDisplay();
    document.getElementById('close-tutor-modal-btn').addEventListener('click', closeTutorModal);
    document.getElementById('book-class-btn').addEventListener('click', handleBooking);
}

/**
 * Filters tutors by level and search query, then re-renders.
 */
export function filterAndRender() {
    const searchTerm = searchInput.value.toLowerCase();
    const activeFilter = document.querySelector('.filter-btn.active').dataset.level;

    const filteredTutors = tutors.filter(tutor =>
        (activeFilter === 'Semua' || tutor.level === activeFilter) &&
        (tutor.nama.toLowerCase().includes(searchTerm) ||
         tutor.pelajaran.toLowerCase().includes(searchTerm) ||
         tutor.universitas.toLowerCase().includes(searchTerm))
    );

    renderTutors(filteredTutors);
}

/**
 * Initializes search and filter event listeners.
 */
export function initTutorListeners() {
    // Debounced search
    let searchTimeout;
    searchInput.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(filterAndRender, 200);
    });

    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            filterAndRender();
        });
    });
}
