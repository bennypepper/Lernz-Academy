import { Wallet, ShieldCheck, Clock } from "lucide-react"

export default function Features() {
  const features = [
    {
      title: "Harga Terjangkau",
      description: "Belajar berkualitas tidak harus mahal. Dapatkan bimbingan dari mahasiswa berprestasi dengan harga yang ramah di kantong.",
      icon: Wallet,
      bgColor: "bg-[#F5F0E8]", // Warm cream tint
      iconColor: "text-accent",
    },
    {
      title: "Tutor Kompeten & Terseleksi",
      description: "Semua tutor kami adalah mahasiswa dari universitas ternama yang telah kami verifikasi identitas dan kompetensinya.",
      icon: ShieldCheck,
      bgColor: "bg-[#E8F3EE]", // Light green tint
      iconColor: "text-primary",
    },
    {
      title: "Jadwal Super Fleksibel",
      description: "Atur sendiri jadwal belajarmu. Lakukan sesi belajar kapan pun dan di mana pun sesuai kesepakatan dengan tutor pilihanmu.",
      icon: Clock,
      bgColor: "bg-[#FDF0E9]", // Light terracotta tint
      iconColor: "text-[#C4622D]",
    }
  ]

  return (
    <section id="fitur" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground">Kenapa Memilih Lernz Academy?</h2>
          <p className="mt-4 text-lg text-muted-foreground">Tiga alasan utama untuk belajar bersama kami.</p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, i) => (
            <div key={i} className={`${feature.bgColor} p-10 rounded-[2rem] border border-black/5 flex flex-col items-start transition-transform hover:-translate-y-1 duration-300`}>
              <div className="mb-6">
                <feature.icon className={`w-12 h-12 ${feature.iconColor} stroke-[1.5]`} />
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="text-foreground/80 leading-relaxed text-left font-medium">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
