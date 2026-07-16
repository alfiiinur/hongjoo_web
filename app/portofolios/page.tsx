"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projects } from "./data";

const categories = ["All", "Social Media", "Branding", "Ads", "Content", "Web"];

export default function PortofoliosPage() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <main className="flex-1 bg-background text-foreground min-h-screen">
      <div className="h-full w-full px-4 sm:px-6 lg:px-12 py-8 lg:py-12">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight mb-4">
            Karya kami adalah perpaduan{" "}
            <span className="text-foreground">pemikiran inovatif</span>{" "}
            <span className="text-muted-foreground font-normal">
              dan solusi praktis, memastikan setiap proyek unik dan efektif.
            </span>
          </h1>
        </div>

        {/* Filter tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-8 lg:mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors border ${
                active === cat
                  ? "bg-foreground text-background border-foreground"
                  : "bg-background text-muted-foreground border-border hover:text-foreground hover:border-foreground"
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Grid - 3 columns full page */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 max-w-screen-2xl mx-auto">
          {filtered.map((project) => (
            <Link
              key={project.slug}
              href={`/portofolios/${project.slug}`}
              className="group flex flex-col gap-3"
            >
              {/* Card image */}
              <div className="relative w-full aspect-3/4 rounded-lg overflow-hidden bg-muted">
                <Image
                  src={project.thumbnail ?? "/assets/images/default.png"}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Dark overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300" />
              </div>

              {/* Title below card */}
              <div>
                <h3 className="text-foreground font-bold text-base lg:text-lg">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-xs">
                  {project.category}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-20">
            Belum ada proyek di kategori ini.
          </p>
        )}
      </div>
    </main>
  );
}
