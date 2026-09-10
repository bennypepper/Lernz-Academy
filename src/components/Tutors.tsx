"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { initialTutors, Tutor } from "@/lib/tutors-data";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, GraduationCap, MapPin, Search, X } from "lucide-react";
import BookingModal from "./BookingModal";

export default function Tutors() {
  const [tutorsList, setTutorsList] = useState<Tutor[]>(initialTutors);
  const [selectedLevel, setSelectedLevel] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedTutor, setSelectedTutor] = useState<Tutor | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<any | null>(null);

  const filters = ["Semua", "SD", "SMP", "SMA", "Kuliah"];

  useEffect(() => {
    const handleSearchEvent = (e: any) => {
      if (typeof e.detail === "string") {
        setSearchQuery(e.detail);
      }
    };
    window.addEventListener("lernz-search", handleSearchEvent);
    return () => window.removeEventListener("lernz-search", handleSearchEvent);
  }, []);

  useEffect(() => {
    const fetchMe = () => {
      fetch("/api/auth/me")
        .then((res) => res.json())
        .then((data) => {
          if (data?.user) setCurrentUser(data.user);
          else setCurrentUser(null);
        })
        .catch(() => {});
    };

    fetchMe();

    const handleAuthChanged = (e: any) => {
      if (e.detail) {
        setCurrentUser(e.detail);
      } else {
        fetchMe();
      }
    };

    window.addEventListener("lernz-auth-changed", handleAuthChanged);
    return () => window.removeEventListener("lernz-auth-changed", handleAuthChanged);
  }, []);

  const filteredTutors = useMemo(() => {
    return tutorsList.filter((tutor) => {
      const matchLevel =
        selectedLevel === "Semua" || tutor.level.toLowerCase() === selectedLevel.toLowerCase();
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        tutor.nama.toLowerCase().includes(q) ||
        tutor.pelajaran.toLowerCase().includes(q) ||
        tutor.universitas.toLowerCase().includes(q) ||
        tutor.jurusan.toLowerCase().includes(q);
      return matchLevel && matchSearch;
    });
  }, [tutorsList, selectedLevel, searchQuery]);

  const openProfile = (tutor: Tutor) => {
    setSelectedTutor(tutor);
    setIsProfileModalOpen(true);
  };

  const startBooking = async (tutor: Tutor) => {
    setSelectedTutor(tutor);
    setIsProfileModalOpen(false);
    try {
      const res = await fetch("/api/auth/me");
      const data = await res.json();
      if (data?.user) {
        setCurrentUser(data.user);
      }
    } catch {
      // ignore network errors and continue with existing state
    }
    setIsBookingModalOpen(true);
  };

  return (
    <section id="tutor" className="py-20 bg-background border-t border-border/40">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground">
            Temukan Tutor Terbaikmu
          </h2>
          <p className="mt-3 text-base sm:text-lg text-muted-foreground">
            Pilih mentor belajar dari 30 mahasiswa berprestasi dengan keahlian materi teruji.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {filters.map((filter) => (
              <Button
                key={filter}
                variant={selectedLevel === filter ? "default" : "outline"}
                onClick={() => setSelectedLevel(filter)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition cursor-pointer ${
                  selectedLevel === filter
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                    : "text-foreground border-border hover:border-primary/50"
                }`}
              >
                {filter}
              </Button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari tutor atau pelajaran..."
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-full border border-border bg-card text-foreground focus:outline-hidden focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        <div className="flex items-center justify-between mb-6 text-xs text-muted-foreground px-1">
          <span>
            Menampilkan <strong className="text-foreground">{filteredTutors.length}</strong> tutor
            {selectedLevel !== "Semua" ? ` untuk jenjang ${selectedLevel}` : ""}
          </span>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="text-primary hover:underline font-semibold cursor-pointer"
            >
              Reset Pencarian
            </button>
          )}
        </div>

        {filteredTutors.length === 0 ? (
          <div className="text-center py-16 bg-card border border-border rounded-3xl p-8">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4 text-muted-foreground">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="font-heading font-bold text-xl text-foreground mb-2">
              Tidak Ada Tutor Yang Cocok
            </h3>
            <p className="text-muted-foreground text-sm max-w-md mx-auto mb-6">
              Tidak ditemukan tutor untuk kriteria "{searchQuery}". Coba kata kunci lain atau ubah filter jenjang.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSelectedLevel("Semua");
                setSearchQuery("");
              }}
              className="rounded-xl font-bold cursor-pointer"
            >
              Tampilkan Semua Tutor
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredTutors.map((tutor) => (
              <Card
                key={tutor.id}
                className="border-border/60 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden bg-card flex flex-col group rounded-2xl"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted/40">
                  <Image
                    src={tutor.foto}
                    alt={`Foto ${tutor.nama}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="bg-card/90 backdrop-blur-xs text-primary border border-border/60 px-2.5 py-1 rounded-full text-xs font-bold shadow-xs">
                      {tutor.level}
                    </span>
                  </div>
                  <div className="absolute top-3 left-3 bg-card/90 backdrop-blur-xs text-foreground px-2 py-0.5 rounded-md text-xs font-bold flex items-center gap-1 shadow-xs">
                    <Star className="w-3.5 h-3.5 text-accent fill-accent" />
                    <span>{tutor.rating.toFixed(1)}</span>
                  </div>
                </div>

                <CardContent className="p-5 pb-3 flex-1 flex flex-col">
                  <h3 className="font-heading font-bold text-lg text-foreground mb-1 group-hover:text-primary transition-colors">
                    {tutor.nama}
                  </h3>

                  <div className="flex items-center text-xs text-muted-foreground gap-1 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                    <span className="truncate">{tutor.universitas}</span>
                  </div>

                  <div className="flex items-center text-xs text-muted-foreground gap-1 mb-3">
                    <GraduationCap className="w-3.5 h-3.5 text-accent-foreground flex-shrink-0" />
                    <span className="truncate">{tutor.jurusan}</span>
                  </div>

                  <div className="mb-3">
                    <Badge
                      variant="secondary"
                      className="bg-primary/10 text-primary hover:bg-primary/15 border-none px-2.5 py-0.5 text-xs font-semibold"
                    >
                      {tutor.pelajaran}
                    </Badge>
                  </div>

                  <p className="text-foreground/75 text-xs leading-relaxed italic line-clamp-2 mt-auto">
                    "{tutor.bio}"
                  </p>
                </CardContent>

                <CardFooter className="p-5 pt-3 flex items-center justify-between border-t border-border/50 bg-muted/20">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-muted-foreground block">
                      Tarif Sesi
                    </span>
                    <span className="font-heading font-bold text-primary text-base">
                      Rp {tutor.harga.toLocaleString("id-ID")}
                      <span className="text-xs font-normal text-muted-foreground">/jam</span>
                    </span>
                  </div>

                  <Button
                    size="sm"
                    onClick={() => openProfile(tutor)}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold rounded-lg px-3 py-1.5 cursor-pointer shadow-xs"
                  >
                    Lihat Profil
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>

      {isProfileModalOpen && selectedTutor && (
        <div className="fixed inset-0 z-[105] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-card text-foreground w-full max-w-2xl rounded-[28px] overflow-hidden shadow-2xl relative border border-border flex flex-col md:flex-row max-h-[90vh]">
            <button
              onClick={() => setIsProfileModalOpen(false)}
              className="absolute top-4 right-4 z-10 text-muted-foreground hover:text-foreground bg-card/80 backdrop-blur-xs p-1.5 rounded-full hover:bg-muted transition-colors cursor-pointer border border-border"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full md:w-5/12 aspect-[3/4] md:aspect-auto min-h-[360px] bg-muted">
              <Image
                src={selectedTutor.foto}
                alt={`Foto ${selectedTutor.nama}`}
                fill
                className="object-cover object-top"
              />
              <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-xs px-2.5 py-1 rounded-full text-xs font-bold text-primary shadow-xs">
                Jenjang {selectedTutor.level}
              </div>
            </div>

            <div className="p-6 md:p-8 flex-1 flex flex-col overflow-y-auto">
              <div className="flex items-center gap-1 text-accent font-bold text-sm mb-1">
                <Star className="w-4 h-4 fill-current" />
                <span>{selectedTutor.rating.toFixed(1)}</span>
                <span className="text-xs text-muted-foreground font-normal">
                  ({selectedTutor.reviewCount} ulasan)
                </span>
              </div>

              <h2 className="text-2xl font-heading font-extrabold text-foreground mb-1">
                {selectedTutor.nama}
              </h2>

              <p className="text-sm font-medium text-primary mb-1">
                {selectedTutor.universitas}
              </p>
              <p className="text-xs text-muted-foreground mb-4">
                Jurusan {selectedTutor.jurusan}
              </p>

              <div className="mb-5">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-1.5">
                  Spesialisasi Materi
                </span>
                <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-lg text-xs font-bold">
                  {selectedTutor.pelajaran}
                </span>
              </div>

              <div className="mb-6 flex-1">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-1.5">
                  Profil Pengajaran
                </span>
                <p className="text-sm text-foreground/80 leading-relaxed italic bg-muted/40 p-3.5 rounded-xl border border-border/50">
                  "{selectedTutor.bio}"
                </p>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between gap-4 mt-auto">
                <div>
                  <span className="text-[11px] text-muted-foreground block font-medium">Tarif Bimbingan</span>
                  <span className="text-xl font-heading font-bold text-primary">
                    Rp {selectedTutor.harga.toLocaleString("id-ID")}
                    <span className="text-xs font-normal text-muted-foreground">/jam</span>
                  </span>
                </div>

                <Button
                  onClick={() => startBooking(selectedTutor)}
                  className="px-6 py-5 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/90 text-sm shadow-md shadow-primary/20 cursor-pointer"
                >
                  Pesan Kelas Sekarang
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <BookingModal
        tutor={selectedTutor}
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        isLoggedIn={!!currentUser}
        onOpenAuth={() => {
          setIsBookingModalOpen(false);
          const navLoginBtn = document.querySelector("header button") as HTMLButtonElement;
          navLoginBtn?.click();
        }}
        userRole={currentUser?.role}
      />
    </section>
  );
}
