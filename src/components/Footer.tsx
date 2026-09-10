import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#143B29] text-white pt-16 pb-12 border-t border-white/10">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3.5 mb-5 group">
              <Image
                src="/assets/icons/Lernz-Mark-trimmed.png"
                alt="Lernz Academy Logo"
                width={70}
                height={70}
                className="h-12 w-auto brightness-0 invert transition-transform group-hover:scale-105"
              />
              <div className="flex flex-col">
                <span className="font-heading font-black text-2xl tracking-tight text-white leading-none">
                  Lernz<span className="text-accent">.</span>
                </span>
                <span className="text-xs font-bold text-white/70 tracking-widest uppercase mt-1">
                  Academy
                </span>
              </div>
            </Link>
            <p className="text-white/75 text-sm leading-relaxed max-w-md mb-4">
              Platform bimbingan belajar terpercaya yang menghubungkan pelajar dengan mahasiswa berprestasi dari kampus terkemuka di Indonesia.
            </p>
            <p className="text-white/50 text-xs leading-relaxed">
              Catatan Prototype: Proyek ini dikembangkan sebagai prototipe platform bimbingan belajar peer-to-peer (Technopreneurship). Seluruh elemen visual, foto dokumentasi, profil pengajar, serta data tutor yang ditampilkan merupakan materi fiktif yang digunakan semata-mata untuk keperluan demonstrasi konsep.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-accent mb-4">
              Navigasi
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="#fitur" className="hover:text-accent transition-colors">
                  Fitur Utama
                </Link>
              </li>
              <li>
                <Link href="#tutor" className="hover:text-accent transition-colors">
                  Daftar 30 Tutor
                </Link>
              </li>
              <li>
                <Link href="#tentang-kami" className="hover:text-accent transition-colors">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="#testimoni" className="hover:text-accent transition-colors">
                  Ulasan Siswa
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-accent mb-4">
              Jenjang Belajar
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>Sekolah Dasar (SD)</li>
              <li>Sekolah Menengah Pertama (SMP)</li>
              <li>Sekolah Menengah Atas (SMA)</li>
              <li>Tingkat Kuliah / Perguruan Tinggi</li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-white/60 gap-4">
          <p>© 2026 Lernz Academy. Hak cipta dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}
