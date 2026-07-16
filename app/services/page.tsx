import Link from "next/link";

const services = [
  {
    slug: "graphic-design",
    name: "Graphic Design",
    badge: "Design",
    desc: "Logo, brand identity, social media design, packaging, dan semua kebutuhan visual brand kamu.",
    tag: "Visual & Brand",
  },
  {
    slug: "social-media-management",
    name: "Social Media Management",
    badge: "SMM",
    desc: "Strategi konten, daily posting, community management, dan analytics untuk semua platform.",
    tag: "Content & Growth",
  },
  {
    slug: "website-development",
    name: "Website Development",
    badge: "Web",
    desc: "Landing page, company profile, e-commerce, hingga custom web app yang cepat dan convert.",
    tag: "Tech & Dev",
  },
  {
    slug: "digital-ads",
    name: "Digital Ads",
    badge: "Ads",
    desc: "Google Ads, Meta Ads, TikTok Ads — campaign terukur dengan fokus pada ROAS tertinggi.",
    tag: "Paid Media",
  },
  {
    slug: "influencer-management",
    name: "Influencer Management",
    badge: "Influencer",
    desc: "Matching influencer yang tepat, brief, negosiasi, monitoring, dan laporan kampanye lengkap.",
    tag: "Influencer",
  },
];

export default function ServicesPage() {
  return (
    <main className="flex-1 bg-background text-foreground">
      {/* ── Header ───────────────────────────────────────────────────────── */}
      <section
        className="px-6 sm:px-12 pt-20 pb-16 relative"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--color-border) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-4">
            Layanan Hongjoo
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-foreground mb-6">
            Semua yang Kamu Butuhkan{" "}
            <span className="text-muted-foreground font-normal">
              untuk Tumbuh Digital
            </span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Dari desain grafis hingga iklan berbayar — kami hadir sebagai
            partner digital yang terintegrasi untuk bisnis kamu.
          </p>
        </div>
      </section>

      {/* ── Services Grid ────────────────────────────────────────────────── */}
      <section className="px-6 sm:px-12 pb-24">
        <div className="max-w-6xl mx-auto">
          {/* 2-column top row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            {services.slice(0, 2).map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group relative rounded-3xl border border-border bg-background hover:border-foreground/40 hover:bg-muted transition-all duration-300 p-8 flex flex-col gap-6 overflow-hidden"
              >
                {/* Top row */}
                <div className="flex items-start justify-between">
                  <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground border border-border rounded-full px-3 py-1">
                    {service.badge}
                  </span>
                  <span className="text-xs text-muted-foreground font-mono">
                    {service.tag}
                  </span>
                </div>
                {/* Content */}
                <div className="flex flex-col gap-3 flex-1">
                  <h2 className="text-2xl font-bold text-foreground group-hover:translate-x-1 transition-transform">
                    {service.name}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.desc}
                  </p>
                </div>
                {/* CTA */}
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  Lihat Selengkapnya
                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* 3-column bottom row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(2).map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group relative rounded-3xl border border-border bg-background hover:border-foreground/40 hover:bg-muted transition-all duration-300 p-8 flex flex-col gap-6 overflow-hidden"
              >
                {/* Top row */}
                <div className="flex items-start justify-between">
                  <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground border border-border rounded-full px-3 py-1">
                    {service.badge}
                  </span>
                  <span className="text-xs text-muted-foreground font-mono">
                    {service.tag}
                  </span>
                </div>
                {/* Content */}
                <div className="flex flex-col gap-3 flex-1">
                  <h2 className="text-xl font-bold text-foreground group-hover:translate-x-1 transition-transform">
                    {service.name}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.desc}
                  </p>
                </div>
                {/* CTA */}
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  Lihat Selengkapnya
                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────────────────── */}
      <section className="w-full bg-foreground text-background px-6 sm:px-12 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Tidak yakin mau mulai dari mana?
          </h2>
          <p className="text-lg opacity-70 mb-8">
            Konsultasikan kebutuhan digital kamu dengan tim Hongjoo. Gratis,
            tanpa komitmen.
          </p>
          <Link
            href="/contacts"
            className="inline-block px-8 py-3 bg-background text-foreground font-semibold rounded-md hover:opacity-90 transition-opacity"
          >
            Hubungi Kami
          </Link>
        </div>
      </section>
    </main>
  );
}
