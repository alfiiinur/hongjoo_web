"use client";

import { useState } from "react";

const approaches = [
  {
    number: "01",
    title: "Discovery & Strategy",
    description:
      "Kami mulai dengan memahami bisnis, target audiens, dan tujuan kamu secara mendalam. Dari sini kami menyusun strategi digital yang tepat sasaran dan terukur.",
  },
  {
    number: "02",
    title: "Creative Concept",
    description:
      "Tim kreatif kami merancang konsep visual dan konten yang selaras dengan identitas brand kamu — mulai dari desain grafis, copywriting, hingga video content.",
  },
  {
    number: "03",
    title: "Execution & Production",
    description:
      "Semua aset diproduksi dan dipublikasikan sesuai jadwal dengan standar kualitas tinggi. Kami memastikan setiap konten tampil konsisten di semua platform.",
  },
  {
    number: "04",
    title: "Monitoring & Optimisation",
    description:
      "Kami memantau performa campaign secara real-time dan melakukan optimasi berkelanjutan untuk memastikan hasil terbaik dari setiap rupiah yang diinvestasikan.",
  },
  {
    number: "05",
    title: "Reporting & Growth",
    description:
      "Laporan transparan diberikan secara berkala lengkap dengan insight dan rekomendasi untuk terus mendorong pertumbuhan bisnis kamu ke level berikutnya.",
  },
];

export default function ApproachSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="w-full px-4 sm:px-6 lg:px-12 py-20 bg-muted/40">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Left label */}
          <div className="lg:w-[35%]">
            <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-2">
              How We Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight">
              Our Approach
            </h2>
            <p className="text-muted-foreground text-sm mt-4 leading-relaxed">
              Proses kerja kami terstruktur dan transparan, memastikan setiap
              proyek berjalan lancar dari awal hingga akhir.
            </p>
          </div>

          {/* Right accordion */}
          <div className="lg:w-[65%] flex flex-col divide-y divide-border">
            {approaches.map((item, i) => (
              <div key={i} className="py-5">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 text-left group"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-mono text-muted-foreground w-6 shrink-0">
                      {item.number}
                    </span>
                    <span className="text-base font-semibold text-foreground group-hover:text-foreground/80 transition-colors">
                      {item.title}
                    </span>
                  </div>
                  <span className="text-muted-foreground text-xl leading-none shrink-0">
                    {open === i ? "−" : "+"}
                  </span>
                </button>

                {open === i && (
                  <p className="mt-3 ml-10 text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
