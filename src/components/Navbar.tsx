"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export default function Navbar() {
  const [showAuth, setShowAuth] = useState(false)
  const [authMode, setAuthMode] = useState<"login" | "register">("login")

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-[#0b281f] text-white border-b border-white/10 shadow-md">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/assets/icons/Lernz-Logo.png" alt="Lernz Academy" width={160} height={50} className="h-12 w-auto brightness-0 invert" />
          </Link>
          <nav className="hidden md:flex gap-8 items-center font-heading font-medium text-white/80">
            <Link href="#fitur" className="hover:text-accent transition-colors">Fitur</Link>
            <Link href="#tutor" className="hover:text-accent transition-colors">Tutor</Link>
            <Link href="#tentang-kami" className="hover:text-accent transition-colors">Tentang Kami</Link>
            <Link href="#testimoni" className="hover:text-accent transition-colors">Testimoni</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden md:inline-flex text-white hover:text-accent hover:bg-white/10" onClick={() => { setAuthMode("login"); setShowAuth(true); }}>Masuk</Button>
            <Button className="hidden md:inline-flex bg-accent text-accent-foreground hover:bg-accent/90 font-bold" onClick={() => { setAuthMode("register"); setShowAuth(true); }}>Daftar</Button>
            <Button variant="ghost" size="icon" className="md:hidden text-white hover:bg-white/10">
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </header>

      {/* Dummy Auth Modal */}
      {showAuth && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
          <div className="bg-card text-foreground w-full max-w-md p-8 rounded-3xl relative animate-in fade-in zoom-in-95 duration-200">
            <button onClick={() => setShowAuth(false)} className="absolute top-6 right-6 text-muted-foreground hover:text-foreground">
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-2xl font-heading font-bold mb-2">
              {authMode === "login" ? "Selamat Datang Kembali" : "Buat Akun Baru"}
            </h2>
            <p className="text-muted-foreground mb-6">
              {authMode === "login" ? "Masuk untuk melanjutkan ke dashboard." : "Daftar untuk mulai mencari tutor terbaik."}
            </p>
            
            <div className="space-y-4">
              {authMode === "register" && (
                <div>
                  <label className="text-sm font-medium mb-1 block">Nama Lengkap</label>
                  <input type="text" className="w-full border border-border rounded-xl px-4 py-2.5 bg-background" placeholder="Budi Santoso" />
                </div>
              )}
              <div>
                <label className="text-sm font-medium mb-1 block">Email</label>
                <input type="email" className="w-full border border-border rounded-xl px-4 py-2.5 bg-background" placeholder="budi@example.com" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Password</label>
                <input type="password" className="w-full border border-border rounded-xl px-4 py-2.5 bg-background" placeholder="••••••••" />
              </div>
              
              <Button className="w-full mt-2 py-6 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => {
                alert("Ini adalah versi MVP. Autentikasi belum terhubung ke database!");
                setShowAuth(false);
              }}>
                {authMode === "login" ? "Masuk Sekarang" : "Daftar Sekarang"}
              </Button>
              
              <p className="text-center text-sm text-muted-foreground mt-4">
                {authMode === "login" ? "Belum punya akun? " : "Sudah punya akun? "}
                <button onClick={() => setAuthMode(authMode === "login" ? "register" : "login")} className="text-primary font-bold hover:underline">
                  {authMode === "login" ? "Daftar di sini" : "Masuk di sini"}
                </button>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
