import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Share2, MessageCircle, Video, Globe, Mail } from "lucide-react"

export default function Footer() {
  return (
    <>
      {/* FINAL CTA BAND */}
      <section className="relative bg-primary text-primary-foreground py-24 overflow-hidden">
        {/* Subtle Topographic/Dot Texture */}
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '24px 24px' }}>
        </div>
        
        <div className="container relative z-10 mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold mb-6">Siap untuk Mulai Belajar?</h2>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10">
            Temukan tutor yang tepat untukmu dan raih target akademismu sekarang juga.
          </p>
          <Button size="lg" variant="outline" className="px-10 py-6 text-lg font-bold bg-transparent text-accent border-2 border-accent hover:bg-accent hover:text-accent-foreground rounded-xl transition-all shadow-[0_0_20px_rgba(244,169,10,0.3)] hover:shadow-[0_0_30px_rgba(244,169,10,0.5)]">
            Cari Tutor Sekarang
          </Button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0b281f] text-[#a4b5ad] py-16">
        <div className="container mx-auto px-6">
          <div className="grid gap-12 md:grid-cols-4 lg:grid-cols-12 mb-12">
            <div className="lg:col-span-4">
              <Image src="/assets/icons/Lernz-Logo.png" alt="Lernz Academy Logo" width={140} height={48} className="h-12 w-auto brightness-0 invert opacity-90 mb-6" />
              <p className="text-sm leading-relaxed max-w-sm">
                Platform bimbingan belajar online yang menghubungkan siswa dengan tutor mahasiswa terbaik.
              </p>
            </div>
            
            <div className="lg:col-span-2">
              <h4 className="font-heading font-bold text-white uppercase tracking-wider mb-6 text-sm">Navigasi</h4>
              <ul className="space-y-3 text-sm">
                <li><Link href="#fitur" className="hover:text-white transition-colors">Fitur</Link></li>
                <li><Link href="#tutor" className="hover:text-white transition-colors">Tutor</Link></li>
                <li><Link href="#tentang-kami" className="hover:text-white transition-colors">Tentang Kami</Link></li>
                <li><Link href="#testimoni" className="hover:text-white transition-colors">Testimoni</Link></li>
              </ul>
            </div>
            
            <div className="lg:col-span-3">
              <h4 className="font-heading font-bold text-white uppercase tracking-wider mb-6 text-sm">Karir</h4>
              <p className="text-sm mb-4">Punya semangat mengajar? Bergabunglah dengan tim kami!</p>
              <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold">
                Daftar Jadi Tutor
              </Button>
            </div>
            
            <div className="lg:col-span-3">
              <h4 className="font-heading font-bold text-white uppercase tracking-wider mb-6 text-sm">Hubungi Kami</h4>
              <div className="flex items-center gap-3 text-sm mb-6 hover:text-white transition-colors cursor-pointer">
                <Mail className="w-4 h-4" />
                <span>lernzacademy@gmail.com</span>
              </div>
              <div className="flex items-center gap-4">
                <Link href="#" className="hover:text-white transition-colors"><MessageCircle className="w-5 h-5" /></Link>
                <Link href="#" className="hover:text-white transition-colors"><Globe className="w-5 h-5" /></Link>
                <Link href="#" className="hover:text-white transition-colors"><Share2 className="w-5 h-5" /></Link>
                <Link href="#" className="hover:text-white transition-colors"><Video className="w-5 h-5" /></Link>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-center md:text-left gap-4">
            <p>&copy; 2026 Lernz Academy. All rights reserved.</p>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-white">Privacy Policy</Link>
              <Link href="#" className="hover:text-white">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
