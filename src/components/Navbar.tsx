"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, LogOut, LayoutDashboard, Check } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [currentUser, setCurrentUser] = useState<any | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"student" | "tutor">("student");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    checkCurrentUser();
  }, []);

  const checkCurrentUser = async () => {
    try {
      const res = await fetch("/api/auth/me");
      const data = await res.json();
      if (data.user) {
        setCurrentUser(data.user);
      } else {
        setCurrentUser(null);
      }
    } catch {
      setCurrentUser(null);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setCurrentUser(null);
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("lernz-auth-changed", { detail: null }));
      }
      router.refresh();
    } catch (err) {
      console.error(err);
    }
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setAuthError(null);

    const endpoint = authMode === "login" ? "/api/auth/login" : "/api/auth/register";
    const payload =
      authMode === "login"
        ? { email, password }
        : { name, email, password, role, phone };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal memproses autentikasi.");
      }

      setCurrentUser(data.user);
      setShowAuth(false);
      resetForm();
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("lernz-auth-changed", { detail: data.user }));
      }
      router.refresh();
    } catch (err: any) {
      setAuthError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setPassword("");
    setPhone("");
    setAuthError(null);
  };

  const setDemoLogin = (demoRole: "student" | "tutor") => {
    setAuthMode("login");
    if (demoRole === "student") {
      setEmail("siswa@lernz.academy");
      setPassword("password123");
    } else {
      setEmail("bima@lernz.academy");
      setPassword("password123");
    }
    setAuthError(null);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-[#143B29] text-white border-b border-white/10 shadow-md">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group py-1">
            <Image
              src="/assets/icons/Lernz-Mark-trimmed.png"
              alt="Lernz Academy Logo"
              width={50}
              height={50}
              className="h-10 w-auto brightness-0 invert transition-transform group-hover:scale-105"
              priority
            />
            <div className="flex flex-col">
              <span className="font-heading font-black text-2xl tracking-tight text-white leading-none">
                Lernz<span className="text-accent">.</span>
              </span>
              <span className="text-[10px] font-bold text-white/70 tracking-widest uppercase mt-0.5">
                Academy
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex gap-8 items-center font-heading font-medium text-white/85 text-[15px]">
            <Link href="#fitur" className="hover:text-accent transition-colors">
              Fitur
            </Link>
            <Link href="#tutor" className="hover:text-accent transition-colors">
              Tutor
            </Link>
            <Link href="#tentang-kami" className="hover:text-accent transition-colors">
              Tentang Kami
            </Link>
            <Link href="#testimoni" className="hover:text-accent transition-colors">
              Testimoni
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            {currentUser ? (
              <div className="flex items-center gap-3">
                <Link
                  href={currentUser.role === "tutor" ? "/dashboard/tutor" : "/dashboard/student"}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition"
                >
                  <LayoutDashboard className="w-4 h-4 text-accent" />
                  <span className="hidden sm:inline">Dashboard</span>
                  <span className="text-xs bg-accent text-accent-foreground font-bold px-2 py-0.5 rounded-full capitalize">
                    {currentUser.role === "tutor" ? "Tutor" : "Siswa"}
                  </span>
                </Link>

                <button
                  onClick={handleLogout}
                  title="Keluar"
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-white/80 hover:text-white transition cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-3">
                <Button
                  variant="ghost"
                  className="text-white hover:text-accent hover:bg-white/10 cursor-pointer"
                  onClick={() => {
                    setAuthMode("login");
                    setShowAuth(true);
                  }}
                >
                  Masuk
                </Button>
                <Button
                  className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold px-5 rounded-xl shadow-xs cursor-pointer"
                  onClick={() => {
                    setAuthMode("register");
                    setShowAuth(true);
                  }}
                >
                  Daftar
                </Button>
              </div>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0e2d20] border-b border-white/10 px-6 py-4 flex flex-col gap-3 animate-in slide-in-from-top-2 duration-200">
            <Link
              href="#fitur"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-white/90 hover:text-accent text-sm font-medium"
            >
              Fitur
            </Link>
            <Link
              href="#tutor"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-white/90 hover:text-accent text-sm font-medium"
            >
              Tutor
            </Link>
            <Link
              href="#tentang-kami"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-white/90 hover:text-accent text-sm font-medium"
            >
              Tentang Kami
            </Link>
            <Link
              href="#testimoni"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-white/90 hover:text-accent text-sm font-medium"
            >
              Testimoni
            </Link>
            {!currentUser && (
              <div className="pt-3 border-t border-white/10 flex gap-2">
                <button
                  onClick={() => {
                    setAuthMode("login");
                    setShowAuth(true);
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 py-2 rounded-lg bg-white/10 text-white text-sm font-medium"
                >
                  Masuk
                </button>
                <button
                  onClick={() => {
                    setAuthMode("register");
                    setShowAuth(true);
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 py-2 rounded-lg bg-accent text-accent-foreground text-sm font-bold"
                >
                  Daftar
                </button>
              </div>
            )}
          </div>
        )}
      </header>

      {showAuth && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-card text-foreground w-full max-w-md p-6 sm:p-8 rounded-[28px] relative border border-border shadow-2xl">
            <button
              onClick={() => setShowAuth(false)}
              className="absolute top-6 right-6 text-muted-foreground hover:text-foreground p-1 rounded-full hover:bg-muted transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex gap-2 p-1 bg-muted/60 rounded-xl mb-6 w-full">
              <button
                type="button"
                onClick={() => {
                  setAuthMode("login");
                  setAuthError(null);
                }}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition cursor-pointer ${
                  authMode === "login"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Masuk
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode("register");
                  setAuthError(null);
                }}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition cursor-pointer ${
                  authMode === "register"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Daftar Baru
              </button>
            </div>

            <h2 className="text-2xl font-heading font-extrabold mb-1">
              {authMode === "login" ? "Selamat Datang Kembali" : "Buat Akun Lernz Academy"}
            </h2>
            <p className="text-muted-foreground text-xs mb-5">
              {authMode === "login"
                ? "Masuk untuk melihat sesi bimbingan atau booking tutor."
                : "Daftar sebagai siswa untuk mulai mencari tutor atau daftar sebagai tutor pengajar."}
            </p>

            {authMode === "login" && (
              <div className="mb-5 p-3 bg-muted/40 rounded-xl border border-border/50 text-xs">
                <span className="text-muted-foreground block mb-2 font-medium">Uji Coba Akun Demo Cepat:</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setDemoLogin("student")}
                    className="flex-1 py-1.5 px-2 bg-primary/10 hover:bg-primary/20 text-primary font-semibold rounded-lg text-center transition cursor-pointer"
                  >
                    Akun Siswa Demo
                  </button>
                  <button
                    type="button"
                    onClick={() => setDemoLogin("tutor")}
                    className="flex-1 py-1.5 px-2 bg-accent/20 hover:bg-accent/30 text-accent-foreground font-semibold rounded-lg text-center transition cursor-pointer"
                  >
                    Akun Tutor (Bima)
                  </button>
                </div>
              </div>
            )}

            {authError && (
              <div className="mb-4 p-3 bg-destructive/10 border border-destructive/20 rounded-xl text-destructive text-xs font-medium">
                {authError}
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-3.5">
              {authMode === "register" && (
                <>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1 block">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border border-border rounded-xl px-3.5 py-2.5 bg-background text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary/20"
                      placeholder="Contoh: Fauzan Arya"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1 block">
                      Daftar Sebagai
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setRole("student")}
                        className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                          role === "student"
                            ? "bg-primary text-primary-foreground border-primary"
                            : "border-border text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {role === "student" && <Check className="w-3.5 h-3.5" />}
                        Siswa / Pelajar
                      </button>
                      <button
                        type="button"
                        onClick={() => setRole("tutor")}
                        className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                          role === "tutor"
                            ? "bg-primary text-primary-foreground border-primary"
                            : "border-border text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {role === "tutor" && <Check className="w-3.5 h-3.5" />}
                        Tutor Pengajar
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1 block">
                      Nomor WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full border border-border rounded-xl px-3.5 py-2.5 bg-background text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary/20"
                      placeholder="081234567890"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1 block">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-border rounded-xl px-3.5 py-2.5 bg-background text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary/20"
                  placeholder="nama@email.com"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1 block">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-border rounded-xl px-3.5 py-2.5 bg-background text-sm text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary/20"
                  placeholder="Minimal 6 karakter"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2 py-5 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/90 text-sm cursor-pointer shadow-md shadow-primary/20"
              >
                {isSubmitting
                  ? "Memproses..."
                  : authMode === "login"
                  ? "Masuk Sekarang"
                  : "Daftar Akun Baru"}
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
