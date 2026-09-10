"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Booking } from "@/lib/store";
import { Calendar, Clock, Check, X as XIcon, MessageSquare, AlertCircle, ArrowLeft, Award, BookOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TutorDashboard() {
  const [currentUser, setCurrentUser] = useState<any | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [actionError, setActionError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    loadTutorDashboard();
  }, []);

  const loadTutorDashboard = async () => {
    setIsLoading(true);
    try {
      const authRes = await fetch("/api/auth/me");
      const authData = await authRes.json();
      if (!authData.user) {
        setIsLoading(false);
        return;
      }
      setCurrentUser(authData.user);

      const bookingsRes = await fetch("/api/bookings");
      const bookingsData = await bookingsRes.json();
      if (bookingsData.success) {
        setBookings(bookingsData.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateStatus = async (bookingId: string, status: "Diterima" | "Ditolak") => {
    setActionError(null);
    setSuccessMessage(null);
    try {
      const res = await fetch(`/api/bookings/${bookingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal memperbarui status.");

      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? { ...b, status } : b))
      );
      setSuccessMessage(`Permintaan berhasil ${status.toLowerCase()}!`);
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err: any) {
      setActionError(err.message);
    }
  };

  const pendingRequests = bookings.filter((b) => b.status === "Menunggu Konfirmasi").length;
  const acceptedSessions = bookings.filter((b) => b.status === "Diterima").length;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-6 max-w-5xl py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-primary mb-2 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Kembali ke Beranda
            </Link>
            <h1 className="text-3xl font-heading font-extrabold text-foreground">
              Dashboard Tutor Pengajar
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Selamat datang, Kak <strong className="text-foreground">{currentUser?.name || "Tutor"}</strong>! Kelola sesi bimbingan belajar dan konfirmasi jadwal siswa di sini.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200/60 shadow-xs">
            <span className="text-xs uppercase font-bold text-amber-800 block mb-1">
              Permintaan Menunggu Respon
            </span>
            <span className="text-3xl font-heading font-extrabold text-amber-700">
              {pendingRequests}
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200/60 shadow-xs">
            <span className="text-xs uppercase font-bold text-emerald-800 block mb-1">
              Sesi Disetujui
            </span>
            <span className="text-3xl font-heading font-extrabold text-emerald-700">
              {acceptedSessions}
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-card border border-border shadow-xs">
            <span className="text-xs uppercase font-bold text-muted-foreground block mb-1">
              Status Akun
            </span>
            <div className="flex items-center gap-2 text-primary font-bold text-sm mt-2">
              <Award className="w-4 h-4" />
              <span>Tutor Terverifikasi</span>
            </div>
          </div>
        </div>

        {actionError && (
          <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-xl text-destructive text-sm flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4" />
            <span>{actionError}</span>
          </div>
        )}

        {successMessage && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-sm flex items-center gap-2.5">
            <Check className="w-4 h-4" />
            <span>{successMessage}</span>
          </div>
        )}

        <div className="bg-card rounded-[24px] border border-border shadow-xs overflow-hidden">
          <div className="p-6 border-b border-border flex items-center justify-between">
            <h2 className="text-lg font-heading font-bold text-foreground">
              Daftar Permintaan Masuk dari Siswa
            </h2>
            <span className="text-xs text-muted-foreground">
              Total {bookings.length} permintaan
            </span>
          </div>

          {isLoading ? (
            <div className="p-12 text-center text-muted-foreground text-sm">
              Memuat data permintaan booking...
            </div>
          ) : bookings.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mx-auto mb-3 text-muted-foreground">
                <BookOpen className="w-7 h-7" />
              </div>
              <h3 className="font-heading font-bold text-foreground text-base mb-1">
                Belum Ada Permintaan Booking
              </h3>
              <p className="text-muted-foreground text-xs max-w-sm mx-auto">
                Saat siswa memesan kelas bimbingan denganmu, permintaan jadwal dan topik materi akan langsung muncul di sini.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {bookings.map((booking) => {
                const isPending = booking.status === "Menunggu Konfirmasi";
                const isAccepted = booking.status === "Diterima";

                const waMessage = encodeURIComponent(
                  `Halo ${booking.studentName}, saya ${booking.tutorName} dari Lernz Academy. Permintaan sesi bimbingan ${booking.subject} Anda untuk tanggal ${booking.sessionDate} telah saya terima. Mari kita mulai koordinasi pelaksanaan belajarnya!`
                );
                const waUrl = `https://wa.me/?text=${waMessage}`;

                return (
                  <div
                    key={booking.id}
                    className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 hover:bg-muted/20 transition"
                  >
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-base font-heading font-bold text-foreground">
                          Dari: {booking.studentName}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-accent/20 text-accent-foreground">
                          {booking.subject} ({booking.educationLevel})
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground mb-3">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-primary" />
                          <span>{booking.sessionDate}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-accent-foreground" />
                          <span>{booking.sessionTime}</span>
                        </div>
                      </div>

                      {booking.notes && (
                        <p className="text-xs text-foreground/75 bg-muted/40 p-2.5 rounded-xl border border-border/40 inline-block max-w-xl">
                          <span className="font-semibold text-foreground">Kebutuhan Siswa:</span> {booking.notes}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                      {isPending ? (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleUpdateStatus(booking.id, "Diterima")}
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            Terima Jadwal
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(booking.id, "Ditolak")}
                            className="inline-flex items-center gap-1.5 px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold text-xs rounded-xl border border-rose-200 transition cursor-pointer"
                          >
                            <XIcon className="w-3.5 h-3.5" />
                            Tolak
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-3">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold ${
                              isAccepted
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-rose-100 text-rose-800"
                            }`}
                          >
                            {booking.status}
                          </span>

                          {isAccepted && (
                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 transition cursor-pointer"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                              Hubungi Siswa
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
