# Lernz Academy: Ed-Tech Marketplace MVP 

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) ![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white) ![Firebase](https://img.shields.io/badge/Firebase-Serverless-FFCA28?style=flat&logo=firebase&logoColor=black) ![SwiperJS](https://img.shields.io/badge/Swiper.js-Slider-0080FF)

Developed as a final project for a Technopreneurship course, **Lernz Academy** is a serverless Single Page Application (SPA) designed to democratize access to quality education. It functions as a marketplace that connects primary to high-school students with affordable, high-achieving university tutors.

## 📌 Project Overview
This Minimum Viable Product (MVP) demonstrates a complete user journey for a two-sided marketplace. Users can browse a dynamic catalog of tutors, filter by education level, register for an account (as either a Student or a Tutor), and manage class booking requests through a personalized dashboard. The entire backend infrastructure is handled serverlessly via Google Firebase.

## 📁 Project Structure
```
Lernz-Academy/
├── index.html                  # Main HTML (semantic, clean markup)
├── css/
│   └── styles.css              # Custom styles, design tokens, animations
├── js/
│   ├── config.js               # Firebase configuration & initialization
│   ├── data.js                 # Tutor profile data
│   ├── auth.js                 # Authentication (login, signup, state)
│   ├── modals.js               # Modal open/close management
│   ├── tutors.js               # Tutor grid rendering & filtering
│   ├── dashboard.js            # Student & Tutor dashboard logic
│   ├── forms.js                # Tutor application form & CV upload
│   └── app.js                  # Main entry point, initializations
├── assets/
│   ├── icons/                  # Logo files
│   ├── foto-tutor/             # Tutor profile photos
│   └── media/                  # Gallery videos & images
├── README.md
└── LICENSE
```

## 🛠️ Tech Stack & Architecture
* **Frontend:** HTML5, CSS3, Tailwind CSS, JavaScript (ES Modules)
* **Animations & Media:** AOS (Animate On Scroll), Swiper.js
* **Backend as a Service (BaaS):** Firebase (ES Modules)
  * **Firebase Auth:** Handles secure user registration and login.
  * **Cloud Firestore:** NoSQL database managing user profiles, tutor data, and booking requests.
  * **Cloud Storage:** Handles secure uploads for tutor CVs and application documents.

## 🚀 Key Features
* **Dynamic Filtering Engine:** Instantly filter the tutor grid by education level (SD, SMP, SMA, Kuliah) and perform real-time text searches across tutor names, universities, and subjects.
* **Dual-Role Authentication:** Users can register as a "Siswa" (Student) to book classes or as a "Tutor" to offer their services.
* **Interactive Dashboards:** 
  * **Students** can view their booking history and check the status of their requests (Pending, Accepted, Rejected).
  * **Tutors** can manage incoming requests, accept/reject bookings, and update their public profile information.
* **Tutor Application Pipeline:** Prospective tutors can apply directly through the platform by filling out their academic details and securely uploading their CV (PDF) to Firebase Storage.
* **Responsive Design:** Mobile-friendly layout with hamburger navigation menu.
* **Modern UI:** Animated hero gradient, card hover effects, modal transitions, and micro-animations.

## 💻 How to Run Locally

Because this is a serverless application utilizing Firebase ES Modules, you must serve it via a local web server (opening the file directly via `file://` will cause CORS errors).

**1. Clone the repository:**
```bash
git clone https://github.com/bennypepper/Lernz-Academy.git
cd Lernz-Academy
```

**2. Configure Firebase (Required):**
Before running the app, you must link it to your own Firebase project.
* Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
* Enable **Authentication** (Email/Password), **Firestore Database**, and **Storage**.
* Open `js/config.js`, locate the `firebaseConfig` object, and replace the placeholder values with your project's credentials.

**3. Serve the application:**
If you have Python installed, you can easily spin up a local server:
```bash
python -m http.server 8000
```
*Navigate to `http://localhost:8000` in your browser.*

## 📝 License
This project is licensed under the MIT License.
