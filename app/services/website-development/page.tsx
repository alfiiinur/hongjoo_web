"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// ── FAQ Accordion ─────────────────────────────────────────────────────────
const faqs = [
  {
    q: "Berapa lama proses pembuatan website?",
    a: "Landing page sederhana bisa selesai dalam 1–2 minggu. Company profile 2–4 minggu. E-commerce dan custom web app bisa memakan waktu 1–3 bulan tergantung kompleksitas fitur.",
  },
  {
    q: "Platform apa yang digunakan?",
    a: "Kami fleksibel — bisa menggunakan Next.js, WordPress, Webflow, atau platform lain sesuai kebutuhan. Untuk performa dan skalabilitas terbaik, kami merekomendasikan Next.js.",
  },
  {
    q: "Apakah website mobile-friendly?",
    a: "Ya, semua website yang kami bangun menggunakan pendekatan mobile-first dan diuji di berbagai perangkat dan ukuran layar sebelum launch.",
  },
  {
    q: "Apakah termasuk domain & hosting?",
    a: "Domain dan hosting bisa diatur secara terpisah atau sebagai paket lengkap. Kami akan bantu proses setup dan migrasi jika kamu sudah punya domain.",
  },
  {
    q: "Bagaimana proses maintenance setelah launch?",
    a: "Kami menyediakan paket maintenance bulanan yang mencakup update keamanan, backup rutin, monitoring uptime, dan perubahan konten minor. Detail bisa didiskusikan sesuai kebutuhan.",
  },
];

function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-2">
          FAQ
        </p>
        <h2 className="text-3xl font-bold text-foreground mb-10">
          Pertanyaan yang Sering Diajukan
        </h2>
        {/* 2-column accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-0">
          {faqs.map((faq, i) => (
            <div key={i} className="border-t border-border py-5">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between text-left gap-4"
              >
                <span className="font-medium text-foreground">{faq.q}</span>
                <span className="shrink-0 text-muted-foreground text-xl leading-none">
                  {open === i ? "−" : "+"}
                </span>
              </button>
              {open === i && (
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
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
export default function WebsiteDevelopmentPage() {
  const benefits = [
    {
      title: "Landing Page",
      desc: "Landing page yang dioptimasi untuk konversi — cepat, jelas, dan persuasif.",
    },
    {
      title: "Company Profile",
      desc: "Website perusahaan profesional yang merepresentasikan brand dan membangun kepercayaan.",
    },
    {
      title: "E-Commerce",
      desc: "Toko online lengkap dengan sistem pembayaran, manajemen produk, dan pengalaman belanja yang mulus.",
    },
    {
      title: "Custom Web App",
      desc: "Aplikasi web custom sesuai kebutuhan spesifik bisnis — dari portal internal hingga platform SaaS.",
    },
    {
      title: "SEO Optimisation",
      desc: "Struktur dan konten website dioptimasi agar mudah ditemukan di Google dan search engine lainnya.",
    },
    {
      title: "Speed & Performance",
      desc: "Website dibangun dengan standar performa tinggi — loading cepat, Core Web Vitals hijau.",
    },
  ];

  const steps = [
    {
      n: "01",
      title: "Discovery & Wireframe",
      desc: "Diskusi kebutuhan, tujuan, dan sitemap. Wireframe dibuat sebagai blueprint halaman.",
    },
    {
      n: "02",
      title: "UI/UX Design",
      desc: "Desain antarmuka dibuat di Figma — estetik, intuitif, dan selaras dengan brand.",
    },
    {
      n: "03",
      title: "Development",
      desc: "Coding dimulai dari frontend hingga backend, mengikuti standar modern dan clean code.",
    },
    {
      n: "04",
      title: "Testing & QA",
      desc: "Pengujian menyeluruh di berbagai browser dan perangkat sebelum website diluncurkan.",
    },
    {
      n: "05",
      title: "Launch & Support",
      desc: "Website diluncurkan dan kami standby untuk support teknis pasca-launch.",
    },
  ];

  return (
    <main className="flex-1 bg-background text-foreground">
      {/* ── HERO: Full-screen background image overlay ───────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center">
        <Image
          src="/assets/images/default.png"
          alt="Website Development"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-foreground/70" />
        {/* Content */}
        <div className="relative z-10 text-center text-background px-6 max-w-4xl mx-auto">
          <Link
            href="/services"
            className="text-xs opacity-50 hover:opacity-100 transition-opacity mb-8 inline-flex items-center gap-1"
          >
            ← Semua Layanan
          </Link>
          <div className="mt-4 mb-6">
            <span className="inline-block text-xs font-mono uppercase tracking-widest opacity-60 border border-background/30 rounded-full px-3 py-1">
              Website Development
            </span>
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6">
            Website Modern,{" "}
            <span className="opacity-60 font-normal">Performa Tinggi</span>
          </h1>
          <p className="text-lg opacity-70 leading-relaxed max-w-2xl mx-auto mb-10">
            Landing page, company profile, hingga e-commerce — kami bangun
            website yang tidak hanya cantik tapi juga convert.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contacts"
              className="px-6 py-3 bg-background text-foreground font-semibold rounded-md hover:opacity-90 transition-opacity"
            >
              Diskusi Project
            </Link>
            <Link
              href="/portofolios"
              className="px-6 py-3 border border-background/50 rounded-md text-background font-semibold hover:bg-background/10 transition-colors"
            >
              Lihat Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* ── BENEFITS: 2-column feature list with checkmarks ─────────────── */}
      <section className="py-20 px-6 sm:px-12 bg-muted">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-2">
            Layanan
          </p>
          <h2 className="text-3xl font-bold text-foreground mb-12">
            Yang Kami Bangun
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="flex gap-4 items-start bg-background rounded-xl p-5 border border-border"
              >
                <div className="shrink-0 w-6 h-6 rounded-full bg-foreground text-background flex items-center justify-center text-xs font-bold mt-0.5">
                  ✓
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    {b.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── APPROACH: Horizontal numbered steps (flex row on desktop) ────── */}
      <section className="py-20 px-6 sm:px-12">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-2">
            Proses
          </p>
          <h2 className="text-3xl font-bold text-foreground mb-12">
            Cara Kami Bekerja
          </h2>
          <div className="flex flex-col lg:flex-row gap-0">
            {steps.map((step, i) => (
              <div key={i} className="flex-1 flex flex-col lg:items-center">
                <div className="flex lg:flex-col items-start lg:items-center gap-4">
                  <div className="shrink-0 flex items-center lg:flex-col lg:items-center gap-4">
                    <div className="w-12 h-12 rounded-full border-2 border-foreground flex items-center justify-center font-bold text-sm text-foreground">
                      {step.n}
                    </div>
                    {/* Connector line */}
                    {i < steps.length - 1 && (
                      <div className="block lg:hidden w-px h-6 bg-border ml-[23px] mt-1" />
                    )}
                  </div>
                  <div className="lg:text-center lg:px-4 pb-8 lg:pb-0">
                    <h3 className="font-semibold text-foreground mb-1 text-sm">
                      {step.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
                {/* Horizontal connector on desktop */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block h-px w-full bg-border mt-[-44px] mr-[-8px] ml-[48px]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RESULTS: Full-width laptop mockup + 2 small below ────────────── */}
      <section className="py-20 px-6 sm:px-12 bg-muted">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-2">
            Portfolio
          </p>
          <h2 className="text-3xl font-bold text-foreground mb-8">
            Website yang Sudah Kami Bangun
          </h2>
          {/* Big mockup */}
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-background mb-6">
            <Image
              src="/assets/images/default.png"
              alt="Website mockup 1"
              fill
              className="object-cover"
              sizes="100vw"
            />
          </div>
          {/* Two smaller below */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[2, 3].map((n) => (
              <div
                key={n}
                className="relative aspect-video rounded-2xl overflow-hidden bg-background"
              >
                <Image
                  src="/assets/images/default.png"
                  alt={`Website mockup ${n}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/portofolios"
              className="px-6 py-3 border border-border rounded-md text-foreground font-semibold hover:bg-background transition-colors inline-block"
            >
              Lihat Semua Portfolio →
            </Link>
          </div>
        </div>
      </section>

      {/* ── FAQ: 2-column accordion ───────────────────────────────────────── */}
      <FAQSection />
    </main>
  );
}
