export default function About() {
  return (
    <section id="tentang-kami" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground">Tentang Lernz Academy</h2>
          <p className="mt-4 text-lg text-muted-foreground">Kami percaya pendidikan berkualitas harus bisa diakses oleh semua orang, tanpa terkecuali.</p>
        </div>
        
        <div className="max-w-4xl mx-auto bg-background p-10 md:p-14 rounded-[2rem] shadow-lg shadow-primary/5 border border-border/50">
          <h3 className="text-2xl font-heading font-bold text-primary mb-4">Platform Kami</h3>
          <p className="text-foreground/80 leading-relaxed mb-10 text-lg">
            Lernz Academy adalah platform ed-tech inovatif yang menjembatani kesenjangan antara kebutuhan
            belajar siswa dengan potensi besar yang dimiliki oleh para mahasiswa berprestasi di Indonesia.
            Kami menyediakan sebuah marketplace di mana siswa dari tingkat SD hingga mahasiswa dapat dengan
            mudah menemukan dan menjadwalkan sesi bimbingan belajar privat dengan tutor mahasiswa yang
            kompeten, terverifikasi, dan memiliki semangat mengajar yang tinggi—semuanya dengan harga yang
            jauh lebih terjangkau.
          </p>

          <h3 className="text-2xl font-heading font-bold text-primary mb-4">Visi Kami</h3>
          <p className="text-foreground/80 leading-relaxed mb-10 text-lg">
            Menjadi platform ed-tech terdepan di Indonesia yang mendemokratisasi akses terhadap
            pendidikan berkualitas, memberdayakan generasi muda untuk meraih potensi terbaik mereka.
          </p>

          <h3 className="text-2xl font-heading font-bold text-primary mb-4">Misi Kami</h3>
          <ul className="space-y-4 text-foreground/80 list-disc list-inside leading-relaxed marker:text-accent font-medium">
            <li>Menyediakan bimbingan belajar yang fleksibel dan terjangkau untuk semua kalangan.</li>
            <li>Memberdayakan mahasiswa berprestasi sebagai tutor, memberikan mereka pengalaman mengajar dan sumber penghasilan tambahan yang berarti.</li>
            <li>Membangun platform teknologi yang intuitif, aman, dan mudah digunakan bagi siswa maupun tutor.</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
