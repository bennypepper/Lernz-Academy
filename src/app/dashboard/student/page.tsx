"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Booking } from "@/lib/store";
import { Calendar, Clock, MessageSquare, AlertCircle, ArrowLeft, Trash2, CheckCircle, Search } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function StudentDashboard() {
  const [currentUser, setCurrentUser] = useState<any | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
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

  const handleCancelBooking = async (bookingId: string) => {
    if (!confirm("Apakah Anda yakin ingin membatalkan permintaan booking ini?")) return;
    setActionError(null);
    try {
      const res = await fetch(`/api/bookings/${bookingId}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal membatalkan pemesanan.");
      setBookings((prev) => prev.filter((b) => b.id !== bookingId));
    } catch (err: any) {
      setActionError(err.message);
    }
  };

  const totalBookings = bookings.length;
  const acceptedBookings = bookings.filter((b) => b.status === "Diterima").length;
  const pendingBookings = bookings.filter((b) => b.status === "Menunggu Konfirmasi").length;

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
              Dashboard Siswa
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Selamat datang kembali, <strong className="text-foreground">{currentUser?.name || "Siswa"}</strong>! Pantau status kelas dan jadwal bimbinganmu di sini.
            </p>
          </div>

          <Link
            href="/#tutor"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-bold shadow-sm hover:bg-primary/90 transition self-start sm:self-auto cursor-pointer"
          >
            <Search className="w-4 h-4" />
            Cari Tutor Lain
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="p-5 rounded-2xl bg-card border border-border shadow-xs">
            <span className="text-xs uppercase font-bold text-muted-foreground block mb-1">
              Total Sesi Didaftarkan
            </span>
            <span className="text-3xl font-heading font-extrabold text-foreground">
              {totalBookings}
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200/60 shadow-xs">
            <span className="text-xs uppercase font-bold text-emerald-800 block mb-1">
              Sesi Diterima & Terjadwal
            </span>
            <span className="text-3xl font-heading font-extrabold text-emerald-700">
              {acceptedBookings}
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200/60 shadow-xs">
            <span className="text-xs uppercase font-bold text-amber-800 block mb-1">
              Menunggu Konfirmasi
            </span>
            <span className="text-3xl font-heading font-extrabold text-amber-700">
              {pendingBookings}
            </span>
          </div>
        </div>

        {actionError && (
          <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-xl text-destructive text-sm flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4" />
            <span>{actionError}</span>
          </div>
        )}

        <div className="bg-card rounded-[24px] border border-border shadow-xs overflow-hidden">
          <div className="p-6 border-b border-border flex items-center justify-between">
            <h2 className="text-lg font-heading font-bold text-foreground">
              Riwayat Pemesanan Bimbingan Belajar
            </h2>
            <span className="text-xs text-muted-foreground">
              Diperbarui secara real-time
            </span>
          </div>

          {isLoading ? (
            <div className="p-12 text-center text-muted-foreground text-sm">
              Memuat data pemesanan...
            </div>
          ) : bookings.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mx-auto mb-3 text-muted-foreground">
                <Calendar className="w-7 h-7" />
              </div>
              <h3 className="font-heading font-bold text-foreground text-base mb-1">
                Belum Ada Riwayat Pemesanan
              </h3>
              <p className="text-muted-foreground text-xs max-w-sm mx-auto mb-5">
                Anda belum memesan sesi bimbingan belajar. Jelajahi katalog 30 tutor kami dan jadwalkan sesi pertamamu.
              </p>
              <Link
                href="/#tutor"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 transition cursor-pointer"
              >
                Pilih Tutor Sekarang
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {bookings.map((booking) => {
                const isAccepted = booking.status === "Diterima";
                const isPending = booking.status === "Menunggu Konfirmasi";
                const isRejected = booking.status === "Ditolak";

                const waMessage = encodeURIComponent(
                  `Halo Kak ${booking.tutorName}, saya ${booking.studentName} dari Lernz Academy. Saya ingin mengonfirmasi sesi bimbingan ${booking.subject} pada tanggal ${booking.sessionDate} (${booking.sessionTime}). Terima kasih!`
                );
                const waUrl = `https://wa.me/${booking.tutorPhone || "6281333549403"}?text=${waMessage}`;

                return (
                  <div
                    key={booking.id}
                    className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 hover:bg-muted/20 transition"
                  >
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-base font-heading font-bold text-foreground">
                          {booking.tutorName}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">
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
                          <span className="font-semibold text-foreground">Catatan Materi:</span> {booking.notes}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                      <div>
                        {isAccepted && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                            <CheckCircle className="w-3.5 h-3.5" />
                            Diterima
                          </span>
                        )}
                        {isPending && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">
                            <Clock className="w-3.5 h-3.5" />
                            Menunggu Konfirmasi
                          </span>
                        )}
                        {isRejected && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200">
                            Ditolak
                          </span>
                        )}
                      </div>

                      {isAccepted && (
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          Hubungi Tutor via WhatsApp
                        </a>
                      )}

                      {isPending && (
                        <button
                          onClick={() => handleCancelBooking(booking.id)}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Batalkan
                        </button>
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
