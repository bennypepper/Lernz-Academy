"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Play, GraduationCap, ShieldCheck } from "lucide-react";
import VideoModal from "./VideoModal";

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState({
    src: "/assets/media/withkaksarah.mp4",
    title: "Bimbingan Belajar Bersama Kak Sarah (UI)",
  });

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tutorSection = document.getElementById("tutor");
    if (tutorSection) {
      tutorSection.scrollIntoView({ behavior: "smooth" });
    }
    window.dispatchEvent(new CustomEvent("lernz-search", { detail: searchQuery }));
  };

  const openVideoDemo = (src: string, title: string) => {
    setActiveVideo({ src, title });
    setIsVideoOpen(true);
  };

  return (
    <section className="relative w-full overflow-hidden bg-background pt-16 pb-20 md:pt-24 md:pb-28">
      <div
        className="absolute inset-0 z-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="container relative z-10 mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
          
          <div className="flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-xs mb-5">
              <ShieldCheck className="w-4 h-4" />
              <span>30+ Tutor Terpilih dari UI, ITB, UGM, ITS, Unair</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold text-foreground leading-[1.12] tracking-[-0.03em] mb-6">
              Temukan Tutor{" "}
              <span className="text-primary relative inline-block">
                Mahasiswa Berprestasi
                <svg
                  className="absolute -bottom-2 w-full h-3 text-accent/50"
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 5 Q 50 10 100 5"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="transparent"
                  />
                </svg>
              </span>{" "}
              Pilihanmu.
            </h1>

            <p className="text-base sm:text-lg text-foreground/75 leading-relaxed mb-8 max-w-xl">
              Bimbingan belajar privat terjangkau untuk jenjang SD, SMP, SMA, hingga Kuliah. Dipandu langsung oleh mahasiswa berprestasi yang kompeten dan bersemangat mengajar.
            </p>

            <form onSubmit={handleSearchSubmit} className="w-full max-w-xl mb-8">
              <div className="flex flex-col sm:flex-row items-center gap-2 bg-card p-2 rounded-2xl shadow-xl shadow-primary/5 border border-border">
                <div className="relative w-full flex items-center">
                  <Search className="absolute left-4 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari nama tutor, mata pelajaran, atau kampus..."
                    className="w-full pl-12 pr-4 py-5 border-0 bg-transparent text-sm sm:text-base focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full sm:w-auto px-7 py-5 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/90 text-sm sm:text-base cursor-pointer shadow-md shadow-primary/20"
                >
                  Cari Tutor
                </Button>
              </div>
            </form>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openVideoDemo("/assets/media/withkaksarah.mp4", "Sesi Biologi SMA bersama Kak Sarah (UI)")}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-card border border-border hover:bg-accent/10 hover:border-accent/40 text-foreground text-xs font-semibold transition cursor-pointer shadow-xs"
              >
                <div className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </div>
                <span>Tonton Cuplikan Belajar (Kak Sarah)</span>
              </button>

              <button
                type="button"
                onClick={() => openVideoDemo("/assets/media/matematikalearning.mp4", "Sesi Matematika Interaktif")}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-card border border-border hover:bg-primary/10 hover:border-primary/40 text-foreground text-xs font-semibold transition cursor-pointer shadow-xs"
              >
                <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </div>
                <span>Simulasi Matematika</span>
              </button>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
              <div className="absolute -inset-4 bg-gradient-to-tr from-accent/20 to-primary/20 rounded-[40px] blur-2xl -z-10" />

              <div className="relative rounded-[32px] overflow-hidden border-2 border-border/80 shadow-2xl bg-card">
                <Image
                  src="/assets/media/lernzmockupphone.png"
                  alt="Lernz Academy Mobile Interface Mockup"
                  width={600}
                  height={1200}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>

              <div className="absolute -bottom-4 -left-4 bg-card/95 backdrop-blur-xs border border-border p-3.5 rounded-2xl shadow-xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent text-accent-foreground flex items-center justify-center font-bold text-sm">
                  Rp
                </div>
                <div>
                  <span className="text-[11px] text-muted-foreground block font-medium">Tarif Hemat</span>
                  <span className="text-sm font-extrabold text-foreground">Mulai 50rb/jam</span>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 bg-card/95 backdrop-blur-xs border border-border p-3.5 rounded-2xl shadow-xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] text-muted-foreground block font-medium">Top Kampus</span>
                  <span className="text-sm font-extrabold text-foreground">100% Terverifikasi</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoSrc={activeVideo.src}
        title={activeVideo.title}
      />
    </section>
  );
}
