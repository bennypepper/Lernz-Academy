"use client";

import { useState, useEffect } from "react";
import { Tutor } from "@/lib/tutors-data";
import { X, Calendar, Clock, BookOpen, AlertCircle, CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

interface BookingModalProps {
  tutor: Tutor | null;
  isOpen: boolean;
  onClose: () => void;
  isLoggedIn: boolean;
  onOpenAuth: () => void;
  userRole?: string;
}

export default function BookingModal({
  tutor,
  isOpen,
  onClose,
  isLoggedIn,
  onOpenAuth,
  userRole
}: BookingModalProps) {
  const [sessionDate, setSessionDate] = useState("");
  const [sessionTime, setSessionTime] = useState("15:00 WIB");
  const [subject, setSubject] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successBooking, setSuccessBooking] = useState<any | null>(null);
  const [sessionUser, setSessionUser] = useState<any | null>(null);

  useEffect(() => {
    if (isOpen) {
      fetch("/api/auth/me")
        .then((res) => res.json())
        .then((data) => {
          if (data?.user) {
            setSessionUser(data.user);
          } else {
            setSessionUser(null);
          }
        })
        .catch(() => {});
    }
  }, [isOpen]);

  useEffect(() => {
    const handleAuthChange = (e: any) => {
      setSessionUser(e.detail || null);
    };
    window.addEventListener("lernz-auth-changed", handleAuthChange);
    return () => window.removeEventListener("lernz-auth-changed", handleAuthChange);
  }, []);

  const effectiveLoggedIn = Boolean(sessionUser || isLoggedIn);
  const effectiveRole = sessionUser?.role || userRole;

  if (!isOpen || !tutor) return null;

  const currentSubject = subject || tutor.pelajaran;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    let isUserAuth = effectiveLoggedIn;
    let currentRole = effectiveRole;

    if (!isUserAuth) {
      try {
        const res = await fetch("/api/auth/me");
        const data = await res.json();
        if (data?.user) {
          setSessionUser(data.user);
          isUserAuth = true;
          currentRole = data.user.role;
        }
      } catch {
        // ignore
      }
    }

    if (!isUserAuth) {
      onOpenAuth();
      return;
    }

    if (currentRole === "tutor") {
      setErrorMessage("Akun dengan peran Tutor tidak dapat memesan kelas. Silakan gunakan akun Siswa.");
      return;
    }

    if (!sessionDate) {
      setErrorMessage("Silakan pilih tanggal bimbingan belajar.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tutorId: tutor.id,
          tutorName: tutor.nama,
          subject: currentSubject,
          educationLevel: tutor.level,
          sessionDate,
          sessionTime,
          notes,
          tutorPhone: tutor.phone
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal mengirimkan pemesanan.");
      }

      setSuccessBooking(data.data);
    } catch (err: any) {
      setErrorMessage(err.message || "Terjadi kesalahan pada server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSuccessBooking(null);
    setErrorMessage(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-card text-foreground w-full max-w-lg p-6 sm:p-8 rounded-[28px] relative border border-border shadow-2xl max-h-[90vh] overflow-y-auto">
        <button
          onClick={resetAndClose}
          className="absolute top-5 right-5 text-muted-foreground hover:text-foreground p-1.5 rounded-full hover:bg-muted transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {successBooking ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-heading font-extrabold text-foreground mb-2">
              Pemesanan Berhasil Dikirim!
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Permintaan bimbingan Anda dengan <span className="font-semibold text-primary">{tutor.nama}</span> untuk materi <span className="font-semibold">{currentSubject}</span> telah dicatat. Tutor akan segera meninjau jadwal Anda.
            </p>

            <div className="p-4 bg-muted/50 rounded-2xl border border-border/60 text-left text-sm space-y-2 mb-6">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Jadwal Sesi:</span>
                <span className="font-semibold text-foreground">{successBooking.sessionDate} ({successBooking.sessionTime})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status:</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                  Menunggu Konfirmasi
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-border/50">
                <span className="text-muted-foreground">Biaya Sesi:</span>
                <span className="font-bold text-primary">Rp {tutor.harga.toLocaleString("id-ID")}/jam</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/dashboard/student"
                className="flex-1 py-3.5 px-4 bg-primary text-primary-foreground font-bold rounded-xl text-sm hover:bg-primary/90 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                Buka Dashboard Siswa
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                onClick={resetAndClose}
                className="py-3.5 px-5 bg-muted hover:bg-muted/80 text-foreground font-semibold rounded-xl text-sm transition cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-heading font-extrabold text-lg">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-heading font-extrabold text-foreground">
                  Pesan Kelas Privat
                </h3>
                <p className="text-xs text-muted-foreground">
                  Bersama {tutor.nama} ({tutor.universitas})
                </p>
              </div>
            </div>

            {errorMessage && (
              <div className="mb-5 p-3.5 bg-destructive/10 border border-destructive/20 rounded-xl text-destructive text-sm flex items-center gap-2.5">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {!effectiveLoggedIn && (
              <div className="mb-5 p-4 bg-accent/15 border border-accent/30 rounded-2xl text-xs text-foreground/80 flex items-center justify-between gap-3">
                <span>Anda belum masuk. Masuk atau buat akun siswa untuk memesan.</span>
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="px-3 py-1.5 bg-accent text-accent-foreground font-bold rounded-lg whitespace-nowrap hover:bg-accent/90 transition cursor-pointer"
                >
                  Masuk Sekarang
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                  Mata Pelajaran
                </label>
                <input
                  type="text"
                  value={currentSubject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-hidden focus:ring-2 focus:ring-primary/20"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                    Tanggal Belajar
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-muted-foreground absolute left-3.5 top-3" />
                    <input
                      type="date"
                      value={sessionDate}
                      min={new Date().toISOString().split("T")[0]}
                      onChange={(e) => setSessionDate(e.target.value)}
                      className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-hidden focus:ring-2 focus:ring-primary/20"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                    Pilihan Waktu Sesi
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-muted-foreground absolute left-3.5 top-3" />
                    <select
                      value={sessionTime}
                      onChange={(e) => setSessionTime(e.target.value)}
                      className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-hidden focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="09:00 WIB">09:00 WIB (Pagi)</option>
                      <option value="13:30 WIB">13:30 WIB (Siang)</option>
                      <option value="15:00 WIB">15:00 WIB (Sore)</option>
                      <option value="16:30 WIB">16:30 WIB (Sore)</option>
                      <option value="19:00 WIB">19:00 WIB (Malam)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                  Catatan / Materi Yang Ingin Dipelajari
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Contoh: Pembahasan soal latihan persiapan ujian bab kalkulus atau bedah soal tugas sekolah..."
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-hidden focus:ring-2 focus:ring-primary/20"
                />
              </div>

              {/* Price Breakdown */}
              <div className="p-4 bg-muted/40 rounded-2xl border border-border/50 flex justify-between items-center">
                <div>
                  <span className="text-xs text-muted-foreground block">Estimasi Investasi Belajar</span>
                  <span className="text-xs font-medium text-foreground">Sesi 1 Jam Intensif</span>
                </div>
                <div className="text-right">
                  <span className="text-xl font-heading font-bold text-primary">
                    Rp {tutor.harga.toLocaleString("id-ID")}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-4 bg-primary text-primary-foreground font-bold rounded-xl text-base hover:bg-primary/90 transition shadow-md shadow-primary/20 disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? "Mengirim Permintaan..." : "Konfirmasi & Ajukan Jadwal"}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
