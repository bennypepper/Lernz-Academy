import { Wallet, ShieldCheck, Clock } from "lucide-react";

export default function Features() {
  const features = [
    {
      title: "Harga Terjangkau",
      description: "Belajar berkualitas tidak harus mahal. Bimbingan dari mahasiswa berprestasi dengan tarif mulai Rp 50.000 per jam yang ramah di kantong.",
      icon: Wallet,
      bgColor: "bg-[#F5F0E8]",
      iconColor: "text-accent",
    },
    {
      title: "Tutor Terseleksi",
      description: "Semua pengajar adalah mahasiswa dari kampus unggulan seperti UI, ITB, UGM, ITS, dan Unair yang terbukti menguasai materi bimbingan.",
      icon: ShieldCheck,
      bgColor: "bg-[#E8F3EE]",
      iconColor: "text-primary",
    },
    {
      title: "Jadwal Fleksibel",
      description: "Atur waktu belajarmu secara mandiri. Pilih sesi pagi, siang, sore, atau malam sesuai kesepakatan langsung bersama tutor pilihanmu.",
      icon: Clock,
      bgColor: "bg-[#FDF0E9]",
      iconColor: "text-[#C4622D]",
    },
  ];

  return (
    <section id="fitur" className="py-20 bg-background">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground">
            Kenapa Memilih Lernz Academy?
          </h2>
          <p className="mt-3 text-base sm:text-lg text-muted-foreground">
            Tiga keunggulan utama dalam mendampingi perjalanan akademismu.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, i) => (
            <div
              key={i}
              className={`${feature.bgColor} p-8 rounded-[28px] border border-black/5 flex flex-col items-start transition-transform hover:-translate-y-1 duration-300 shadow-xs`}
            >
              <div className="mb-5 p-3 rounded-2xl bg-card/60 backdrop-blur-xs">
                <feature.icon className={`w-8 h-8 ${feature.iconColor} stroke-[2]`} />
              </div>
              <h3 className="text-xl font-heading font-extrabold text-foreground mb-2.5">
                {feature.title}
              </h3>
              <p className="text-foreground/75 leading-relaxed text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
