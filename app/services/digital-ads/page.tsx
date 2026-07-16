"use client";

import Link from "next/link";
import { useState } from "react";

// ── FAQ Accordion ─────────────────────────────────────────────────────────
const faqs = [
  {
    q: "Minimum budget iklan berapa?",
    a: "Budget iklan minimum yang kami rekomendasikan adalah Rp 3 juta/bulan per platform. Namun kami bisa konsultasikan sesuai tujuan dan skala bisnis kamu.",
  },
  {
    q: "Berapa lama untuk lihat hasilnya?",
    a: "Iklan biasanya mulai menunjukkan hasil awal dalam 7–14 hari pertama. Performa optimal biasanya dicapai setelah 30–60 hari optimasi berjalan.",
  },
  {
    q: "Apakah termasuk biaya platform?",
    a: "Biaya manajemen kami terpisah dari budget iklan platform (Meta, Google, TikTok). Budget iklan langsung dikeluarkan dari akun kamu dan kami laporkan secara transparan.",
  },
  {
    q: "Bagaimana cara kerja retargeting?",
    a: "Kami memasang pixel/tag di website atau app kamu untuk melacak pengunjung, lalu menampilkan iklan kembali kepada mereka di platform yang relevan untuk meningkatkan konversi.",
  },
  {
    q: "Laporan diberikan seberapa sering?",
    a: "Laporan mingguan ringkas dan laporan bulanan lengkap. Kamu juga bisa request akses dashboard real-time untuk memantau performa iklan kapan saja.",
  },
];

function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="py-20 px-6 sm:px-12 bg-muted">
      <div className="max-w-3xl mx-auto">
        <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-2">
          FAQ
        </p>
        <h2 className="text-3xl font-bold text-foreground mb-10">
          Pertanyaan yang Sering Diajukan
        </h2>
        <div className="flex flex-col divide-y divide-border">
          {faqs.map((faq, i) => (
            <div key={i} className="py-5">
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
export default function DigitalAdsPage() {
  const benefits = [
    {
      icon: "G",
      title: "Google Search Ads",
      desc: "Tampil di posisi teratas Google saat audiens sedang aktif mencari produk atau jasa kamu.",
    },
    {
      icon: "M",
      title: "Meta Ads (FB & IG)",
      desc: "Jangkau audiens spesifik di Facebook dan Instagram berdasarkan demografi, minat, dan perilaku.",
    },
    {
      icon: "T",
      title: "TikTok Ads",
      desc: "Manfaatkan format video pendek TikTok untuk menjangkau Gen Z dan Millennial secara masif.",
    },
    {
      icon: "R",
      title: "Retargeting Campaign",
      desc: "Kejar kembali pengunjung yang belum konversi dengan iklan personal yang relevan.",
    },
    {
      icon: "A",
      title: "A/B Testing",
      desc: "Uji berbagai variasi iklan secara sistematis untuk menemukan kombinasi terbaik.",
    },
    {
      icon: "D",
      title: "Detailed Reporting",
      desc: "Laporan transparan lengkap dengan data spend, impresi, klik, konversi, dan ROAS.",
    },
  ];

  const steps = [
    {
      n: "01",
      title: "Audit & Goal Setting",
      desc: "Analisis kampanye eksisting dan penetapan KPI yang jelas dan terukur.",
    },
    {
      n: "02",
      title: "Audience Research",
      desc: "Riset mendalam untuk menemukan target audiens yang paling potensial untuk dikonversi.",
    },
    {
      n: "03",
      title: "Ad Creative",
      desc: "Produksi materi iklan — copy, visual, dan video — yang menarik perhatian dan mendorong aksi.",
    },
    {
      n: "04",
      title: "Campaign Launch",
      desc: "Setup dan launch kampanye dengan struktur yang teroptimasi di semua platform.",
    },
    {
      n: "05",
      title: "Optimisation",
      desc: "Optimasi rutin berdasarkan data: bid, audience, creative, dan landing page.",
    },
    {
      n: "06",
      title: "Reporting",
      desc: "Laporan mingguan dan bulanan dengan insights actionable untuk keputusan bisnis.",
    },
  ];

  const metrics = [
    { value: "4.2x", label: "ROAS rata-rata", sub: "Return on Ad Spend" },
    { value: "3.8%", label: "CTR rata-rata", sub: "Click-Through Rate" },
    { value: "↓45%", label: "CPA turun", sub: "Cost Per Acquisition" },
    { value: "100%", label: "Spend efisien", sub: "Budget Utilisation" },
  ];

  return (
    <main className="flex-1 bg-background text-foreground">
      {/* ── HERO: Gradient dark to foreground, bold typography ───────────── */}
      <section className="w-full bg-foreground text-background px-6 py-24 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full border border-background/10" />
          <div className="absolute -bottom-40 -left-20 w-[600px] h-[600px] rounded-full border border-background/5" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-background/5" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <Link
            href="/services"
            className="text-xs opacity-50 hover:opacity-100 transition-opacity mb-8 inline-flex items-center gap-1"
          >
            ← Semua Layanan
          </Link>
          <div className="mt-4 mb-6">
            <span className="inline-block text-xs font-mono uppercase tracking-widest opacity-60 border border-background/30 rounded-full px-3 py-1">
              Digital Ads
            </span>
          </div>
          <div className="max-w-4xl">
            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold leading-none tracking-tight mb-6">
              Iklan yang
              <br />
              <span className="opacity-40">Tepat Sasaran,</span>
              <br />
              Hasil yang
              <br />
              <span className="opacity-40">Terukur.</span>
            </h1>
          </div>
          <p className="text-lg opacity-70 leading-relaxed max-w-xl mt-8 mb-10">
            Google Ads, Meta Ads, TikTok Ads — kami kelola campaign kamu dari A
            sampai Z dengan fokus pada ROAS tertinggi.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/contacts"
              className="px-6 py-3 bg-background text-foreground font-semibold rounded-md hover:opacity-90 transition-opacity text-center"
            >
              Mulai Campaign
            </Link>
            <Link
              href="/portofolios"
              className="px-6 py-3 border border-background/30 rounded-md text-background font-semibold hover:bg-background/10 transition-colors text-center"
            >
              Lihat Hasil Klien
            </Link>
          </div>
        </div>
      </section>

      {/* ── BENEFITS: Icon + text horizontal rows ────────────────────────── */}
      <section className="py-20 px-6 sm:px-12">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-2">
            Layanan
          </p>
          <h2 className="text-3xl font-bold text-foreground mb-12">
            Platform yang Kami Kelola
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="flex items-start gap-5 p-5 rounded-xl border border-border hover:border-foreground/30 transition-colors bg-background"
              >
                <div className="shrink-0 w-10 h-10 rounded-lg bg-foreground text-background flex items-center justify-center font-bold text-sm">
                  {b.icon}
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

      {/* ── APPROACH: Circular/badge numbered list ────────────────────────── */}
      <section className="py-20 px-6 sm:px-12 bg-muted">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-2">
            Proses
          </p>
          <h2 className="text-3xl font-bold text-foreground mb-12">
            Cara Kami Jalankan Campaign
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {steps.map((step, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center gap-3"
              >
                <div className="w-16 h-16 rounded-full bg-foreground text-background flex flex-col items-center justify-center shadow-md">
                  <span className="text-[10px] font-mono opacity-60">
                    {step.n}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm mb-1">
                    {step.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed hidden sm:block">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RESULTS: Metrics dashboard cards ─────────────────────────────── */}
      <section className="py-20 px-6 sm:px-12">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-2">
            Hasil
          </p>
          <h2 className="text-3xl font-bold text-foreground mb-12">
            Angka yang Bicara Sendiri
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((m, i) => (
              <div
                key={i}
                className="bg-foreground text-background rounded-2xl p-8 flex flex-col gap-2"
              >
                <span className="text-4xl sm:text-5xl font-bold leading-none">
                  {m.value}
                </span>
                <span className="text-sm font-semibold opacity-90 mt-2">
                  {m.label}
                </span>
                <span className="text-xs opacity-50 font-mono">{m.sub}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            * Angka merupakan rata-rata performa campaign klien aktif Hongjoo.
          </p>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <FAQSection />
    </main>
  );
}
