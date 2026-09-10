import Image from "next/image";
import { CheckCircle } from "lucide-react";

export default function About() {
  return (
    <section id="tentang-kami" className="py-24 bg-card border-t border-border/40">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground">
            Tentang Lernz Academy
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground">
            Kami percaya pendidikan berkualitas harus bisa diakses oleh semua orang, tanpa terkecuali.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-4/5 rounded-3xl overflow-hidden shadow-lg border border-border/60">
              <Image
                src="/assets/media/tutoring_session_1.jpg"
                alt="Sesi Bimbingan Siswa SMA dan Mahasiswa Berprestasi"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-4/5 rounded-3xl overflow-hidden shadow-lg border border-border/60 mt-8">
              <Image
                src="/assets/media/tutoring_session_2.jpg"
                alt="Bimbingan Sains Bersama Mahasiswi Universitas Terkemuka"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-primary mb-4">
              Mendemokratisasi Akses Pendidikan Berkualitas
            </h3>
            <p className="text-foreground/80 leading-relaxed mb-6 text-base">
              Lernz Academy adalah platform ed-tech inovatif yang menjembatani kebutuhan belajar siswa dengan potensi besar para mahasiswa berprestasi di Indonesia. Kami menghadirkan marketplace bimbingan belajar privat yang terverifikasi, personal, dan ramah kantong.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <p className="text-sm text-foreground/85 leading-relaxed">
                  <strong>Aksesibel & Fleksibel:</strong> Belajar privat berkualitas tanpa beban biaya les konvensional yang mahal.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <p className="text-sm text-foreground/85 leading-relaxed">
                  <strong>Pemberdayaan Mahasiswa:</strong> Memberikan wadah bagi mahasiswa berprestasi untuk mengasah kepemimpinan mengajar dan memperoleh penghasilan mandiri.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <p className="text-sm text-foreground/85 leading-relaxed">
                  <strong>Teruji & Aman:</strong> Seluruh profil pengajar diverifikasi dari universitas terkemuka dengan alur koordinasi terstruktur.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
