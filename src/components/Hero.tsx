"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-background pt-24 pb-32 md:pt-36 md:pb-48">
      {/* Subtle typographic/texture background element (Optional) */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '32px 32px' }}>
      </div>

      <div className="container relative z-10 mx-auto px-6 text-center max-w-5xl">
        <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground leading-[1.1] tracking-[-0.03em] animate-in fade-in slide-in-from-bottom-4 duration-700">
          Temukan Tutor <span className="text-accent relative inline-block">
            Mahasiswa Terbaik
            <svg className="absolute -bottom-2 w-full h-3 text-accent/30" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
            </svg>
          </span> <br className="hidden md:block" /> Pilihanmu.
        </h1>
        <p className="mt-8 text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150 fill-mode-both">
          Belajar lebih mudah dan terjangkau untuk semua jenjang, dari SD hingga Kuliah, dengan bimbingan mahasiswa berprestasi dari kampus ternama.
        </p>

        <div className="mt-12 max-w-xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300 fill-mode-both">
          <div className="flex flex-col sm:flex-row items-center gap-3 bg-card p-2.5 rounded-2xl shadow-xl shadow-primary/5 border border-border">
            <div className="relative w-full flex items-center">
              <Search className="absolute left-4 w-5 h-5 text-muted-foreground" />
              <Input 
                type="text" 
                placeholder="Cari nama tutor atau mata pelajaran..." 
                className="w-full pl-12 pr-4 py-6 border-0 bg-transparent text-base focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none"
              />
            </div>
            <Button size="lg" className="w-full sm:w-auto px-8 py-6 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/90 text-base" onClick={() => alert("Fitur pencarian tutor (MVP) belum terhubung ke database.")}>
              Cari Tutor
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
