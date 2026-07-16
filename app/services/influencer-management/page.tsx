"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// ── FAQ Accordion ─────────────────────────────────────────────────────────
const faqs = [
  {
    q: "Tipe influencer apa yang tersedia?",
    a: "Kami bekerja sama dengan nano influencer (1K–10K), micro (10K–100K), macro (100K–1M), hingga mega influencer (1M+) di berbagai niche: lifestyle, kuliner, fashion, tech, beauty, dan lainnya.",
  },
  {
    q: "Bagaimana cara memilih influencer yang tepat?",
    a: "Pemilihan influencer didasarkan pada kesesuaian niche, kualitas engagement, demografi audiens, dan rekam jejak kolaborasi. Kami tidak hanya melihat jumlah followers.",
  },
  {
    q: "Apakah bisa pilih influencer sendiri?",
    a: "Tentu! Kamu bisa memberikan shortlist influencer yang kamu inginkan, dan kami akan melakukan due diligence serta handle proses outreach dan negosiasi.",
  },
  {
    q: "Bagaimana kalau konten tidak sesuai brief?",
    a: "Setiap konten melewati proses review sebelum dipublikasikan. Jika tidak sesuai brief, kami koordinasikan revisi dengan influencer sebelum konten go live.",
  },
  {
    q: "Berapa lama proses dari brief ke publish?",
    a: "Rata-rata 2–3 minggu: 3–5 hari untuk scouting & outreach, 3–5 hari negosiasi & brief, 5–7 hari produksi & review konten, lalu go live.",
  },
];

function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="py-20 px-6 sm:px-12 max-w-3xl mx-auto w-full">
      <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-2">
        FAQ
      </p>
      <h2 className="text-3xl font-bold text-foreground mb-10">
        Pertanyaan yang Sering Diajukan
      </h2>
      <div className="flex flex-col gap-0">
        {faqs.map((faq, i) => (
          <div key={i} className="border-b border-border">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-start justify-between text-left gap-4 py-5"
            >
              <span className="font-medium text-foreground text-sm">
                {faq.q}
              </span>
              <span className="shrink-0 text-muted-foreground text-xl leading-none mt-0.5">
                {open === i ? "−" : "+"}
              </span>
            </button>
            {open === i && (
              <p className="pb-5 text-sm text-muted-foreground leading-relaxed -mt-2">
                {faq.a}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────
export default function InfluencerManagementPage() {
  const benefits = [
    "Influencer Matching",
    "Campaign Strategy",
    "Content Brief",
    "Contract & Negotiation",
    "Performance Tracking",
    "Post-Campaign Report",
  ];

  const steps = [
    {
      n: "01",
      title: "Brief & Goal",
      desc: "Definisikan tujuan kampanye, target audiens, dan KPI yang jelas.",
    },
    {
      n: "02",
      title: "Influencer Scouting",
      desc: "Riset dan seleksi influencer berdasarkan niche, engagement, dan kesesuaian brand.",
    },
    {
      n: "03",
      title: "Outreach & Deal",
      desc: "Kontak influencer, negosiasi rate, dan finalisasi kesepakatan kontrak.",
    },
    {
      n: "04",
      title: "Content Review",
      desc: "Review konten yang dibuat influencer sebelum dipublikasikan agar sesuai brief.",
    },
    {
      n: "05",
      title: "Go Live",
      desc: "Konten dipublikasikan di platform yang disepakati pada waktu optimal.",
    },
    {
      n: "06",
      title: "Report & Analyse",
      desc: "Laporan performa lengkap: reach, engagement, views, klik, dan ROI.",
    },
  ];

  const caseStudyStats = [
    { value: "2.3M", label: "Total Reach" },
    { value: "18%", label: "Engagement Rate" },
    { value: "45K", label: "New Followers" },
    { value: "3.1x", label: "ROI Kampanye" },
  ];

  return (
    <main className="flex-1 bg-background text-foreground">
      {/* ── HERO: 3-column staggered photos on right ─────────────────────── */}
      <section className="min-h-[90vh] flex flex-col lg:flex-row overflow-hidden">
        {/* Left: text */}
        <div className="flex-1 flex flex-col justify-center px-8 sm:px-12 lg:px-16 py-20 lg:py-0">
          <Link
            href="/services"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors mb-8 inline-flex items-center gap-1"
          >
            ← Semua Layanan
          </Link>
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-muted-foreground border border-border rounded-full px-3 py-1 mb-6 w-fit">
            Influencer Management
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-foreground mb-6 max-w-xl">
            Jangkau Audiens Lebih Luas Lewat{" "}
            <span className="text-muted-foreground font-normal">
              Influencer
            </span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-lg">
            Kami hubungkan brand kamu dengan influencer yang tepat — dari nano
            hingga macro — untuk kampanye yang autentik dan berdampak.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/contacts"
              className="px-6 py-3 bg-foreground text-background font-semibold rounded-md hover:opacity-80 transition-opacity text-center"
            >
              Mulai Kampanye
            </Link>
            <Link
              href="/portofolios"
              className="px-6 py-3 border border-border rounded-md text-foreground font-semibold hover:bg-muted transition-colors text-center"
            >
              Lihat Portfolio
            </Link>
          </div>
        </div>

        {/* Right: 3 staggered portrait columns */}
        <div className="lg:w-[45%] hidden lg:flex items-center justify-center gap-4 px-8 py-16">
          {/* Column 1: pushed down */}
          <div className="flex flex-col gap-4 mt-16">
            <div className="relative w-36 aspect-3/4 rounded-2xl overflow-hidden bg-muted shadow-lg">
              <Image
                src="/assets/images/default.png"
                alt="Influencer 1"
                fill
                className="object-cover"
                sizes="144px"
              />
            </div>
          </div>
          {/* Column 2: center */}
          <div className="flex flex-col gap-4">
            <div className="relative w-36 aspect-3/4 rounded-2xl overflow-hidden bg-muted shadow-lg">
              <Image
                src="/assets/images/default.png"
                alt="Influencer 2"
                fill
                className="object-cover"
                sizes="144px"
              />
            </div>
            <div className="relative w-36 h-28 rounded-2xl overflow-hidden bg-muted shadow-lg">
              <Image
                src="/assets/images/default.png"
                alt="Influencer 2b"
                fill
                className="object-cover"
                sizes="144px"
              />
            </div>
          </div>
          {/* Column 3: pushed down */}
          <div className="flex flex-col gap-4 mt-24">
            <div className="relative w-36 aspect-3/4 rounded-2xl overflow-hidden bg-muted shadow-lg">
              <Image
                src="/assets/images/default.png"
                alt="Influencer 3"
                fill
                className="object-cover"
                sizes="144px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── BENEFITS: Pill/tag cloud style ───────────────────────────────── */}
      <section className="py-20 px-6 sm:px-12 bg-muted">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-2">
            Layanan
          </p>
          <h2 className="text-3xl font-bold text-foreground mb-10">
            Yang Kami Tangani
          </h2>
          <div className="flex flex-wrap gap-3">
            {benefits.map((b, i) => (
              <span
                key={i}
                className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-colors ${
                  i % 3 === 0
                    ? "bg-foreground text-background border-foreground"
                    : i % 3 === 1
                      ? "bg-background text-foreground border-border"
                      : "bg-background text-muted-foreground border-border"
                }`}
              >
                {b}
              </span>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted-foreground leading-relaxed max-w-2xl">
            Dari pencarian influencer yang tepat hingga laporan pasca-kampanye,
            kami menangani seluruh proses agar brand kamu mendapatkan hasil yang
            maksimal dengan effort yang minimal.
          </p>
        </div>
      </section>

      {/* ── APPROACH: Connected dot timeline horizontal ───────────────────── */}
      <section className="py-20 px-6 sm:px-12">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-2">
            Proses
          </p>
          <h2 className="text-3xl font-bold text-foreground mb-12">
            Dari Brief ke Hasil
          </h2>
          {/* Mobile: vertical; Desktop: horizontal connected dots */}
          <div className="relative">
            {/* Horizontal connector line (desktop) */}
            <div className="hidden lg:block absolute top-5 left-8 right-8 h-px bg-border z-0" />
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-0">
              {steps.map((step, i) => (
                <div
                  key={i}
                  className="flex-1 relative flex flex-col items-start lg:items-center"
                >
                  {/* Mobile vertical connector */}
                  {i < steps.length - 1 && (
                    <div className="lg:hidden absolute left-[9px] top-10 w-px h-full bg-border z-0" />
                  )}
                  <div className="flex lg:flex-col items-center gap-4 lg:gap-3 relative z-10">
                    <div className="shrink-0 w-5 h-5 rounded-full bg-foreground border-4 border-background ring-1 ring-foreground" />
                    <div className="lg:text-center lg:px-3">
                      <p className="text-[10px] font-mono text-muted-foreground mb-0.5">
                        {step.n}
                      </p>
                      <h3 className="font-semibold text-foreground text-sm mb-1">
                        {step.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── RESULTS: Case study card with big number highlights ──────────── */}
      <section className="py-20 px-6 sm:px-12 bg-muted">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-2">
            Case Study
          </p>
          <h2 className="text-3xl font-bold text-foreground mb-10">
            Hasil Kampanye Nyata
          </h2>
          <div className="bg-foreground text-background rounded-3xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Left: image */}
              <div className="relative min-h-64 lg:min-h-0">
                <Image
                  src="/assets/images/default.png"
                  alt="Case study"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {/* Right: numbers */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <p className="text-xs font-mono opacity-50 uppercase tracking-widest mb-2">
                  Brand Lokal × 5 Micro Influencer
                </p>
                <h3 className="text-xl font-bold mb-8 opacity-90">
                  Kampanye Product Launch — 4 Minggu
                </h3>
                <div className="grid grid-cols-2 gap-6">
                  {caseStudyStats.map((stat, i) => (
                    <div key={i} className="flex flex-col gap-1">
                      <span className="text-4xl font-bold leading-none">
                        {stat.value}
                      </span>
                      <span className="text-xs opacity-50 font-mono uppercase tracking-wider">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6 text-center">
            <Link
              href="/portofolios"
              className="px-6 py-3 border border-border rounded-md text-foreground font-semibold hover:bg-background transition-colors inline-block"
            >
              Lihat Semua Portfolio →
            </Link>
          </div>
        </div>
      </section>

      {/* ── FAQ: Minimal clean style ──────────────────────────────────────── */}
      <div className="flex justify-center">
        <FAQSection />
      </div>
    </main>
  );
}
