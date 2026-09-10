import { initialTutors, Tutor } from "./tutors-data";
import crypto from "crypto";

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: "student" | "tutor" | "admin";
  phone: string;
  createdAt: string;
}

export interface Booking {
  id: string;
  studentId: string;
  studentName: string;
  tutorId: number;
  tutorName: string;
  subject: string;
  educationLevel: string;
  sessionDate: string;
  sessionTime: string;
  notes: string;
  status: "Menunggu Konfirmasi" | "Diterima" | "Ditolak" | "Selesai";
  tutorPhone: string;
  createdAt: string;
}

// Global in-memory data store singleton across hot-reloads
interface GlobalStore {
  tutors: Tutor[];
  users: User[];
  bookings: Booking[];
}

declare global {
  // eslint-disable-next-line no-var
  var __LERNZ_STORE__: GlobalStore | undefined;
}

function hashPassword(password: string): string {
  return crypto.scryptSync(password, "lernz_academy_salt", 32).toString("hex");
}

function initStore(): GlobalStore {
  const defaultUsers: User[] = [
    {
      id: "usr_student_1",
      name: "Fauzan Arya",
      email: "siswa@lernz.academy",
      passwordHash: hashPassword("password123"),
      role: "student",
      phone: "081234567890",
      createdAt: new Date().toISOString()
    },
    {
      id: "usr_tutor_15",
      name: "Bima Aditya",
      email: "bima@lernz.academy",
      passwordHash: hashPassword("password123"),
      role: "tutor",
      phone: "6281333549403",
      createdAt: new Date().toISOString()
    }
  ];

  const defaultBookings: Booking[] = [
    {
      id: "bk_demo_1",
      studentId: "usr_student_1",
      studentName: "Fauzan Arya",
      tutorId: 15,
      tutorName: "Bima Aditya",
      subject: "Fisika",
      educationLevel: "SMA",
      sessionDate: "2026-09-15",
      sessionTime: "15:00 WIB",
      notes: "Persiapan Penilaian Akhir Semester topik Kinematika dan Dinamika Gerak.",
      status: "Diterima",
      tutorPhone: "6281333549403",
      createdAt: new Date(Date.now() - 3600 * 24 * 1000).toISOString()
    },
    {
      id: "bk_demo_2",
      studentId: "usr_student_1",
      studentName: "Fauzan Arya",
      tutorId: 11,
      tutorName: "Sarah Larasati",
      subject: "Biologi",
      educationLevel: "SMA",
      sessionDate: "2026-09-18",
      sessionTime: "16:30 WIB",
      notes: "Materi genetika dan sintesis protein.",
      status: "Menunggu Konfirmasi",
      tutorPhone: "6281333549411",
      createdAt: new Date(Date.now() - 3600 * 12 * 1000).toISOString()
    }
  ];

  return {
    tutors: [...initialTutors],
    users: defaultUsers,
    bookings: defaultBookings
  };
}

if (!global.__LERNZ_STORE__) {
  global.__LERNZ_STORE__ = initStore();
}

export const store = global.__LERNZ_STORE__;

export const dataService = {
  getTutors(filter?: { level?: string; q?: string }) {
    let result = [...store.tutors];
    if (filter?.level && filter.level !== "Semua") {
      result = result.filter(t => t.level.toLowerCase() === filter.level!.toLowerCase());
    }
    if (filter?.q) {
      const q = filter.q.toLowerCase().trim();
      result = result.filter(
        t =>
          t.nama.toLowerCase().includes(q) ||
          t.pelajaran.toLowerCase().includes(q) ||
          t.universitas.toLowerCase().includes(q) ||
          t.jurusan.toLowerCase().includes(q)
      );
    }
    return result;
  },

  getTutorById(id: number) {
    return store.tutors.find(t => t.id === id);
  },

  updateTutorProfile(id: number, data: Partial<Tutor>) {
    const idx = store.tutors.findIndex(t => t.id === id);
    if (idx !== -1) {
      store.tutors[idx] = { ...store.tutors[idx], ...data };
      return store.tutors[idx];
    }
    return null;
  },

  findUserByEmail(email: string) {
    return store.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  },

  findUserById(id: string) {
    return store.users.find(u => u.id === id);
  },

  createUser(params: { name: string; email: string; passwordHash: string; role: "student" | "tutor"; phone: string }) {
    const newUser: User = {
      id: "usr_" + crypto.randomBytes(6).toString("hex"),
      name: params.name,
      email: params.email,
      passwordHash: params.passwordHash,
      role: params.role,
      phone: params.phone,
      createdAt: new Date().toISOString()
    };
    store.users.push(newUser);
    return newUser;
  },

  getBookingsForUser(userId: string, role: string) {
    if (role === "tutor") {
      // Find matching tutor by user name or ID (demo mapping for tutor Bima Aditya = 15)
      const user = this.findUserById(userId);
      return store.bookings.filter(b => b.tutorName.toLowerCase() === user?.name.toLowerCase() || b.tutorId === 15);
    }
    return store.bookings.filter(b => b.studentId === userId);
  },

  createBooking(booking: Omit<Booking, "id" | "status" | "createdAt">) {
    const newBooking: Booking = {
      ...booking,
      id: "bk_" + crypto.randomBytes(6).toString("hex"),
      status: "Menunggu Konfirmasi",
      createdAt: new Date().toISOString()
    };
    store.bookings.unshift(newBooking);
    return newBooking;
  },

  updateBookingStatus(bookingId: string, status: "Diterima" | "Ditolak" | "Selesai") {
    const booking = store.bookings.find(b => b.id === bookingId);
    if (booking) {
      booking.status = status;
      return booking;
    }
    return null;
  },

  cancelBooking(bookingId: string, studentId: string) {
    const idx = store.bookings.findIndex(b => b.id === bookingId && b.studentId === studentId);
    if (idx !== -1) {
      const removed = store.bookings.splice(idx, 1)[0];
      return removed;
    }
    return null;
  }
};
