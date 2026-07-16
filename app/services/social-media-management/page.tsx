"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// ── FAQ Accordion ─────────────────────────────────────────────────────────
const faqs = [
  {
    q: "Platform apa saja yang dikelola?",
    a: "Kami mengelola Instagram, TikTok, Facebook, LinkedIn, Twitter/X, dan YouTube Shorts. Paket bisa disesuaikan dengan platform yang paling relevan untuk bisnis kamu.",
  },
  {
    q: "Berapa postingan per bulan?",
    a: "Paket standar mencakup 20–30 postingan per bulan per platform, termasuk feed, story, dan reels. Frekuensi bisa ditingkatkan sesuai kebutuhan dan budget.",
  },
  {
    q: "Siapa yang buat konten & caption?",
    a: "Tim kreatif Hongjoo yang menangani seluruh proses — dari konsep, desain, hingga penulisan caption. Kamu tetap dilibatkan di tahap approval sebelum posting.",
  },
  {
    q: "Bagaimana cara monitoring performa?",
    a: "Kami menggunakan tools analytics terpadu dan menyajikan laporan bulanan yang mencakup reach, engagement, follower growth, dan insight konten terbaik.",
  },
  {
    q: "Apakah bisa custom request konten?",
    a: "Tentu! Kamu bisa request tema, produk highlight, atau konten promosi khusus kapan saja. Kami juga menyediakan slot konten fleksibel untuk kebutuhan mendadak.",
  },
];

function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="py-20 px-6 bg-foreground text-background w-full">
      <div className="max-w-3xl mx-auto">
        <p className="text-xs opacity-50 uppercase tracking-widest font-mono mb-2">
          FAQ
        </p>
        <h2 className="text-3xl font-bold mb-10">
          Pertanyaan yang Sering Diajukan
        </h2>
        <div className="flex flex-col divide-y divide-background/20">
          {faqs.map((faq, i) => (
            <div key={i} className="py-5">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between text-left gap-4"
              >
                <span className="font-medium">{faq.q}</span>
                <span className="shrink-0 opacity-60 text-xl leading-none">
                  {open === i ? "−" : "+"}
                </span>
              </button>
              {open === i && (
                <p className="mt-3 text-sm opacity-70 leading-relaxed">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────
export default function SocialMediaManagementPage() {
  const stats = [
    { value: "50+", label: "Klien" },
    { value: "3x", label: "Rata-rata Engagement Growth" },
    { value: "200+", label: "Konten/Bulan" },
    { value: "7 Hari", label: "Support" },
  ];

  const benefits = [
    {
      title: "Content Strategy",
      desc: "Strategi konten berbasis data, diselaraskan dengan tujuan bisnis dan target audiens spesifik brand kamu.",
    },
    {
      title: "Daily Posting",
      desc: "Jadwal posting konsisten setiap hari agar akun tetap aktif, relevan, dan terus tumbuh.",
    },
    {
      title: "Community Management",
      desc: "Respons komentar dan DM secara cepat dan profesional, membangun loyalitas komunitas.",
    },
    {
      title: "Analytics & Reporting",
      desc: "Laporan performa lengkap setiap bulan — data yang bisa langsung jadi dasar pengambilan keputusan.",
    },
    {
      title: "Hashtag Research",
      desc: "Riset hashtag terbarukan untuk meningkatkan discoverability konten di setiap platform.",
    },
    {
      title: "Caption Copywriting",
      desc: "Caption yang engaging, sesuai tone of voice brand, dan mendorong interaksi nyata.",
    },
  ];

  const steps = [
    {
      n: "01",
      title: "Audit & Strategy",
      desc: "Analisis mendalam pada akun eksisting, kompetitor, dan peluang konten untuk menyusun strategi yang tepat.",
    },
    {
      n: "02",
      title: "Content Planning",
      desc: "Penyusunan content calendar bulanan dengan tema, format, dan jadwal posting yang terstruktur.",
    },
    {
      n: "03",
      title: "Content Creation",
      desc: "Produksi konten — desain visual, video pendek, dan caption — sesuai panduan brand kamu.",
    },
    {
      n: "04",
      title: "Scheduling & Posting",
      desc: "Konten dijadwalkan dan diposting di waktu optimal berdasarkan data insight audiens.",
    },
    {
      n: "05",
      title: "Monitor & Optimise",
      desc: "Pemantauan performa harian dan optimasi strategi berdasarkan data real-time setiap bulannya.",
    },
  ];

  return (
    <main className="flex-1 bg-background text-foreground">
      {/* ── HERO: Full-width dark, centered text ─────────────────────────── */}
      <section className="w-full bg-foreground text-background px-6 pt-24 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          <Link
            href="/services"
            className="text-xs opacity-50 hover:opacity-100 transition-opacity mb-8 inline-flex items-center gap-1"
          >
            ← Semua Layanan
          </Link>
          <div className="mt-4">
            <span className="inline-block text-xs font-mono uppercase tracking-widest opacity-60 border border-background/30 rounded-full px-3 py-1 mb-6">
              Social Media Management
            </span>
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6">
            Kelola Semua Platform,{" "}
            <span className="opacity-60 font-normal">Raih Semua Audiens</span>
          </h1>
          <p className="text-lg opacity-70 leading-relaxed max-w-2xl mx-auto mb-12">
            Dari strategi konten hingga posting harian — kami yang urus semuanya
            agar kamu fokus ke bisnis.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-background/20 pt-12 mt-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-1">
                <span className="text-4xl font-bold">{s.value}</span>
                <span className="text-xs opacity-50 font-mono uppercase tracking-wider">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BENEFITS: Horizontal scrollable / grid ────────────────────────── */}
      <section className="py-20 px-6 sm:px-12">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-2">
            Layanan
          </p>
          <h2 className="text-3xl font-bold text-foreground mb-12">
            Yang Kami Tawarkan
          </h2>
          {/* Mobile: horizontal scroll — Desktop: grid */}
          <div className="flex gap-4 overflow-x-auto pb-4 lg:overflow-visible lg:grid lg:grid-cols-3 lg:gap-6">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="shrink-0 w-72 lg:w-auto bg-muted rounded-2xl p-6 border border-border hover:border-foreground/30 transition-colors"
              >
                <h3 className="font-semibold text-foreground mb-2">
                  {b.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {b.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── APPROACH: Alternating left-right ─────────────────────────────── */}
      <section className="py-20 px-6 sm:px-12 bg-muted">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-2">
            Proses
          </p>
          <h2 className="text-3xl font-bold text-foreground mb-12">
            Pendekatan Kami
          </h2>
          <div className="flex flex-col gap-8">
            {steps.map((step, i) => (
              <div
                key={i}
                className={`flex flex-col sm:flex-row gap-6 items-start ${
                  i % 2 === 1 ? "sm:flex-row-reverse" : ""
                }`}
              >
                <div className="shrink-0 w-14 h-14 rounded-full bg-foreground text-background flex items-center justify-center font-bold text-sm">
                  {step.n}
                </div>
                <div
                  className={`flex-1 bg-background rounded-2xl p-6 border border-border ${
                    i % 2 === 1 ? "sm:text-right" : ""
                  }`}
                >
                  <h3 className="font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RESULTS: 3-column portrait grid ─────────────────────────────── */}
      <section className="py-20 px-6 sm:px-12">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-2">
            Portfolio
          </p>
          <h2 className="text-3xl font-bold text-foreground mb-12">
            Hasil Nyata Klien Kami
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="relative aspect-9/16 rounded-2xl overflow-hidden bg-muted"
              >
                <Image
                  src="/assets/images/default.png"
                  alt={`Social media result ${n}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/portofolios"
              className="px-6 py-3 border border-border rounded-md text-foreground font-semibold hover:bg-muted transition-colors inline-block"
            >
              Lihat Semua Portfolio →
            </Link>
          </div>
        </div>
      </section>

      {/* ── FAQ on dark background ────────────────────────────────────────── */}
      <FAQSection />
    </main>
  );
}
