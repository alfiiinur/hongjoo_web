"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// ── FAQ Accordion (client component) ──────────────────────────────────────
const faqs = [
  {
    q: "Berapa lama proses desain logo?",
    a: "Proses desain logo standar memakan waktu 7–14 hari kerja, mencakup brief, 2–3 konsep awal, dan sesi revisi. Timeline bisa menyesuaikan urgensi project.",
  },
  {
    q: "Berapa kali revisi yang tersedia?",
    a: "Paket standar mencakup 3 kali revisi. Revisi tambahan bisa diatur sesuai kebutuhan dengan biaya tambahan yang transparan.",
  },
  {
    q: "Format file apa yang akan diberikan?",
    a: "Kami menyerahkan file dalam berbagai format: AI, EPS, PDF (vector), serta PNG dan JPG (raster) dalam resolusi tinggi, siap cetak dan digital.",
  },
  {
    q: "Apakah bisa request style tertentu?",
    a: "Tentu! Kami sangat terbuka terhadap referensi visual. Kamu bisa sharing moodboard, contoh desain, atau deskripsi style yang diinginkan saat brief awal.",
  },
  {
    q: "Apakah termasuk brand guideline?",
    a: "Brand guideline tersedia di paket Brand Identity lengkap, mencakup panduan penggunaan logo, palet warna, tipografi, dan contoh aplikasi brand.",
  },
];

function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="py-20 px-6 max-w-3xl mx-auto w-full">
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
    </section>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────
export default function GraphicDesignPage() {
  const benefits = [
    {
      title: "Logo & Brand Identity",
      desc: "Logo profesional dan sistem brand yang konsisten di semua touchpoint.",
    },
    {
      title: "Social Media Design",
      desc: "Template feed, story, dan thumbnail yang on-brand dan scroll-stopping.",
    },
    {
      title: "Marketing Materials",
      desc: "Brosur, flyer, banner, dan materi promosi siap cetak maupun digital.",
    },
    {
      title: "Packaging Design",
      desc: "Desain kemasan produk yang menarik perhatian di rak toko maupun marketplace.",
    },
    {
      title: "Infographic & Presentation",
      desc: "Data dan informasi kompleks dikemas menjadi visual yang mudah dipahami.",
    },
    {
      title: "Motion Graphics",
      desc: "Animasi pendek untuk konten media sosial, iklan, dan presentasi.",
    },
  ];

  const steps = [
    {
      n: "01",
      title: "Brief & Discovery",
      desc: "Kami mulai dengan sesi diskusi mendalam untuk memahami brand, target audiens, dan tujuan visual kamu.",
    },
    {
      n: "02",
      title: "Concept & Moodboard",
      desc: "Tim desainer menyusun moodboard dan konsep awal berdasarkan brief yang telah disepakati.",
    },
    {
      n: "03",
      title: "Design Development",
      desc: "Konsep terpilih dikembangkan menjadi desain final dengan detail, warna, dan tipografi yang tepat.",
    },
    {
      n: "04",
      title: "Revisi & Feedback",
      desc: "Kamu memberikan feedback dan kami menyempurnakan desain sampai sesuai ekspektasi.",
    },
    {
      n: "05",
      title: "Final Delivery",
      desc: "File final dikirim dalam semua format yang dibutuhkan, lengkap dan siap digunakan.",
    },
  ];

  return (
    <main className="flex-1 bg-background text-foreground">
      {/* ── HERO: Left-right split ───────────────────────────────────────── */}
      <section className="min-h-[90vh] flex flex-col lg:flex-row">
        {/* Left: text */}
        <div className="flex-1 flex flex-col justify-center px-8 sm:px-12 lg:px-16 py-20 lg:py-0 max-w-2xl">
          <Link
            href="/services"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors mb-8 inline-flex items-center gap-1"
          >
            ← Semua Layanan
          </Link>
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-muted-foreground border border-border rounded-full px-3 py-1 mb-6 w-fit">
            Graphic Design
          </span>
          <h1 className="text-5xl sm:text-6xl font-bold leading-tight tracking-tight text-foreground mb-6">
            Visual yang Kuat,{" "}
            <span className="text-muted-foreground font-normal">
              Brand yang Diingat
            </span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-lg">
            Desain grafis profesional untuk semua kebutuhan brand kamu — dari
            logo hingga konten media sosial yang scroll-stopping.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/contacts"
              className="px-6 py-3 bg-foreground text-background font-semibold rounded-md hover:opacity-80 transition-opacity text-center"
            >
              Mulai Proyek
            </Link>
            <Link
              href="/portofolios"
              className="px-6 py-3 border border-border rounded-md text-foreground font-semibold hover:bg-muted transition-colors text-center"
            >
              Lihat Portfolio
            </Link>
          </div>
        </div>

        {/* Right: large image */}
        <div className="lg:flex-1 relative min-h-[50vh] lg:min-h-0">
          <Image
            src="/assets/images/default.png"
            alt="Graphic Design"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-r from-background via-transparent to-transparent lg:block hidden" />
        </div>
      </section>

      {/* ── BENEFITS: 3-column icon cards ────────────────────────────────── */}
      <section className="py-20 px-6 sm:px-12 bg-muted">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-2">
            Layanan
          </p>
          <h2 className="text-3xl font-bold text-foreground mb-12">
            Apa yang Kami Kerjakan
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="bg-background rounded-2xl p-6 border border-border hover:border-foreground/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-foreground/10 flex items-center justify-center mb-4">
                  <div className="w-4 h-4 bg-foreground rounded-sm" />
                </div>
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

      {/* ── APPROACH: Numbered vertical timeline ─────────────────────────── */}
      <section className="py-20 px-6 sm:px-12">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-2">
            Proses
          </p>
          <h2 className="text-3xl font-bold text-foreground mb-12">
            Pendekatan Kami
          </h2>
          <div className="relative flex flex-col gap-0">
            {/* Vertical line */}
            <div className="absolute left-5 top-8 bottom-8 w-px bg-border" />
            {steps.map((step, i) => (
              <div key={i} className="relative flex gap-8 pb-10 last:pb-0">
                {/* Circle */}
                <div className="shrink-0 w-10 h-10 rounded-full bg-foreground text-background flex items-center justify-center text-xs font-bold z-10">
                  {step.n}
                </div>
                <div className="pt-1">
                  <h3 className="font-semibold text-foreground mb-1">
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

      {/* ── RESULTS: Masonry-style 2+1 grid ─────────────────────────────── */}
      <section className="py-20 px-6 sm:px-12 bg-muted">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-2">
            Portfolio
          </p>
          <h2 className="text-3xl font-bold text-foreground mb-12">
            Hasil Karya Kami
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Left: two stacked portrait */}
            <div className="lg:col-span-2 grid grid-cols-2 gap-4">
              <div className="relative aspect-3/4 rounded-2xl overflow-hidden bg-background">
                <Image
                  src="/assets/images/default.png"
                  alt="Design work 1"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="relative aspect-3/4 rounded-2xl overflow-hidden bg-background mt-8">
                <Image
                  src="/assets/images/default.png"
                  alt="Design work 2"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                />
              </div>
            </div>
            {/* Right: one tall */}
            <div className="relative rounded-2xl overflow-hidden bg-background min-h-[400px] lg:min-h-0">
              <Image
                src="/assets/images/default.png"
                alt="Design work 3"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </div>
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

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <div className="flex justify-center">
        <FAQSection />
      </div>
    </main>
  );
}
