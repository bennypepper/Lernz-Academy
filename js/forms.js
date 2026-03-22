/**
 * forms.js — Join Tutor Form & CV Upload
 * 
 * Handles the tutor application form submission
 * with CV file upload to Firebase Storage.
 */

import {
    db, storage, getAppId,
    addDoc, collection,
    ref, uploadBytesResumable, getDownloadURL
} from './config.js';

import { closeJoinTutorModal, openJoinTutorModal } from './modals.js';

const joinTutorForm = document.getElementById('join-tutor-form');
const cvUploadInput = document.getElementById('cv-upload');
const cvFilenameSpan = document.getElementById('cv-filename');
const joinSubmitBtn = document.getElementById('join-submit-btn');
const joinErrorP = document.getElementById('join-error');

/**
 * Handles the tutor application form submission.
 */
async function handleJoinTutorSubmit(e) {
    e.preventDefault();

    const cvFile = cvUploadInput.files[0];
    if (!cvFile) {
        joinErrorP.textContent = 'Anda wajib mengunggah file CV.';
        joinErrorP.classList.remove('hidden');
        return;
    }

    // Validate file size (max 5MB)
    if (cvFile.size > 5 * 1024 * 1024) {
        joinErrorP.textContent = 'Ukuran file CV maksimal 5MB.';
        joinErrorP.classList.remove('hidden');
        return;
    }

    joinSubmitBtn.disabled = true;
    joinSubmitBtn.textContent = 'Mengirim pendaftaran...';
    joinErrorP.classList.add('hidden');

    try {
        const uniqueFileName = `${Date.now()}-${cvFile.name.replace(/\s+/g, '-')}`;
        const storageRef = ref(storage, `cv-applications/${uniqueFileName}`);

        const uploadTask = uploadBytesResumable(storageRef, cvFile);

        uploadTask.on('state_changed',
            (snapshot) => {
                const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                joinSubmitBtn.textContent = `Mengunggah... ${Math.round(progress)}%`;
            }
        );

        await uploadTask;
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);

        const formData = new FormData(joinTutorForm);
        const applicationData = {
            fullName: formData.get('fullName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            university: formData.get('university'),
            major: formData.get('major'),
            gpa: formData.get('gpa'),
            semester: formData.get('semester'),
            motivation: formData.get('motivation'),
            cvUrl: downloadURL,
            status: 'Pending',
            submittedAt: new Date()
        };

        await addDoc(collection(db, `artifacts/${getAppId()}/tutor-applications`), applicationData);

        alert('Terima kasih! Pendaftaran Anda telah berhasil dikirim dan akan kami review.');
        joinTutorForm.reset();
        cvFilenameSpan.textContent = 'Pilih file...';
        closeJoinTutorModal();

    } catch (error) {
        console.error("Gagal mengirim pendaftaran:", error);
        joinErrorP.textContent = `Terjadi error: ${error.message}`;
        joinErrorP.classList.remove('hidden');
    } finally {
        joinSubmitBtn.disabled = false;
        joinSubmitBtn.textContent = 'Kirim Pendaftaran';
    }
}

/**
 * Initializes the join tutor form and its listeners.
 */
export function initForms() {
    // CV filename display
    cvUploadInput.addEventListener('change', () => {
        if (cvUploadInput.files.length > 0) {
            cvFilenameSpan.textContent = cvUploadInput.files[0].name;
        } else {
            cvFilenameSpan.textContent = 'Pilih file...';
        }
    });

    // Form submission
    joinTutorForm.addEventListener('submit', handleJoinTutorSubmit);

    // Open modal button
    document.getElementById('join-tutor-btn').addEventListener('click', openJoinTutorModal);
}
