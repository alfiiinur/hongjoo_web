const testimonials = [
  {
    name: "Andi Prasetyo",
    role: "CEO, TokoBaju.id",
    text: "Hongjoo benar-benar mengubah cara kami berpromosi. Engagement Instagram kami naik 3x lipat dalam 2 bulan pertama. Tim mereka responsif dan selalu on-brand.",
    avatar: "AP",
  },
  {
    name: "Sari Dewi",
    role: "Founder, Klinik Cantika",
    text: "Awalnya ragu karena budget kami terbatas, tapi Hongjoo memberikan solusi yang sesuai. Website baru kami banjir inquiry setelah mereka handle Google Ads-nya.",
    avatar: "SD",
  },
  {
    name: "Reza Firmansyah",
    role: "Marketing Manager, PropNesia",
    text: "Konten yang mereka buat selalu fresh dan relevan. Report bulanan sangat detail dan transparan. Sudah 1 tahun kerja sama dan hasilnya konsisten.",
    avatar: "RF",
  },
  {
    name: "Mega Lestari",
    role: "Owner, Mega Kuliner",
    text: "Dulu media sosial kami sepi, sekarang ramai terus. Hongjoo tahu betul cara bikin konten F&B yang bikin orang ngiler dan langsung mau datang.",
    avatar: "ML",
  },
  {
    name: "Budi Santoso",
    role: "Director, EduTech Nusantara",
    text: "Meta Ads campaign yang Hongjoo kelola berhasil turunkan cost per lead kami hampir 50%. Profesional, kreatif, dan selalu ada saat dibutuhkan.",
    avatar: "BS",
  },
  {
    name: "Lina Haryanto",
    role: "Brand Manager, Kosmetika Alami",
    text: "Brand identity kami jadi jauh lebih kuat setelah Hongjoo handle semua visual. Klien-klien kami sendiri yang bilang tampilan kami makin premium.",
    avatar: "LH",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-12 py-20 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-2">
            Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Apa Kata Klien Kami
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="flex flex-col gap-4 p-6 rounded-2xl border border-border bg-background hover:border-foreground/20 transition-colors"
            >
              {/* Stars */}
              <div className="flex gap-0.5 text-amber-400 text-sm">
                {Array.from({ length: 5 }).map((_, s) => (
                  <span key={s}>★</span>
                ))}
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-2 border-t border-border">
                <div className="w-9 h-9 rounded-full bg-foreground text-background flex items-center justify-center text-xs font-bold shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {t.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
