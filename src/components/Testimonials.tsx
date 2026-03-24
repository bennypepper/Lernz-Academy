import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Quote } from "lucide-react"

export default function Testimonials() {
  const testimonials = [
    {
      initial: "F",
      name: "Fauzan A.",
      role: "Siswa Kelas 12 SMA",
      quote: "Kak Bima sabar banget ngajarnya. Konsep fisika kinematika yang tadinya bikin pusing jadi gampang dimengerti lewat simulasi sederhana. Nilai TO aku langsung naik signifikan, makasih banyak Lernz!",
    },
    {
      initial: "S",
      name: "Salsa Nabila",
      role: "Siswa Kelas 12 SMA IPA",
      quote: "Awalnya pesimis bisa ngejar materi Biologi & Kimia buat persiapan masuk Kedokteran. Kak Michelle ngasih strategi belajar dan cara bedah soal-soal HOTS yang jitu banget. Sekarang jadi jauh lebih siap dan optimis!",
    }
  ]

  return (
    <section id="testimoni" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground">Apa Kata Mereka?</h2>
          <p className="mt-4 text-lg text-muted-foreground">Pengalaman nyata dari para siswa kami.</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
          {testimonials.map((testi, i) => (
            <div key={i} className="bg-card p-10 rounded-[2rem] shadow-sm border border-border/50 relative hover:-translate-y-1 transition-transform duration-300">
              <Quote className="absolute top-8 right-8 w-12 h-12 text-primary/10 rotate-180" />
              <p className="text-foreground/80 leading-relaxed text-lg italic mb-8 relative z-10">"{testi.quote}"</p>
              
              <div className="flex items-center gap-4">
                <Avatar className="h-14 w-14 border-2 border-background shadow-sm ring-2 ring-primary/20">
                  <AvatarFallback className="bg-primary text-primary-foreground font-heading font-bold text-xl">{testi.initial}</AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-heading font-bold text-foreground text-lg">{testi.name}</h4>
                  <p className="text-sm text-muted-foreground">{testi.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
