const hongjooFeatures = [
  {
    label: "Full-service digital agency",
    desc: "Semua kebutuhan digital kamu tersedia dalam satu tempat.",
  },
  {
    label: "Siap membantu setiap saat",
    desc: "Tim kami aktif 7 hari seminggu untuk mendukung kamu.",
  },
  {
    label: "Update & komunikasi rutin",
    desc: "Laporan dan koordinasi berkala tanpa perlu kamu minta.",
  },
  {
    label: "Track record terbukti",
    desc: "Sudah menangani 50+ klien dari berbagai industri.",
  },
  {
    label: "Strategi berbasis data",
    desc: "Keputusan kami selalu didukung analitik dan insight nyata.",
  },
];

const othersFeatures = [
  "Hanya menangani satu layanan.",
  "Hanya tersedia saat weekdays.",
  "Seringkali sulit dihubungi.",
  "Hasil belum tentu teruji.",
  "Mengandalkan asumsi saja.",
];

export default function WhyUsSection() {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-12 py-20 bg-muted/40">
      <div className="max-w-7xl mx-auto">
        {/* Label */}
        <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-4">
          Why Choose Us?
        </p>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left */}
          <div className="lg:w-[38%]">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight mb-4">
              Hongjoo.{" "}
              <span className="text-foreground">
                Lebih dari Sekadar Agency Digital
              </span>{" "}
              ✨
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Kami percaya, kesuksesan lahir dari kolaborasi, layanan
              menyeluruh, dan komunikasi intens sebagai partner — bukan sekadar
              vendor.
            </p>
          </div>

          {/* Right: comparison table */}
          <div className="lg:w-[62%]">
            {/* Table header */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-foreground text-background text-sm font-bold">
                <span className="w-2 h-2 rounded-full bg-background/60 inline-block" />
                HONGJOO
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border text-sm font-semibold text-muted-foreground">
                Agency Lainnya
              </div>
            </div>

            {/* Rows */}
            <div className="flex flex-col gap-3">
              {hongjooFeatures.map((feat, i) => (
                <div key={i} className="grid grid-cols-2 gap-4">
                  {/* Hongjoo col */}
                  <div className="flex items-start gap-3 px-4 py-3 rounded-xl bg-background border border-border">
                    <span className="text-green-500 mt-0.5 shrink-0">✓</span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {feat.label}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                  {/* Others col */}
                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-border/50 bg-muted/30">
                    <span className="text-red-400 shrink-0">✕</span>
                    <p className="text-sm text-muted-foreground">
                      {othersFeatures[i]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
