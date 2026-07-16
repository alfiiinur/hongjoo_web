"use client";

import Image from "next/image";
import Link from "next/link";
import { projects } from "@/app/portofolios/data";

export default function PortfolioSection() {
  const featured = projects.slice(0, 6);

  return (
    <section className="w-full px-4 sm:px-6 lg:px-12 py-20 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-2">
              Our Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight">
              Karya Terbaik Kami
            </h2>
          </div>
          <Link
            href="/portofolios"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border text-sm font-medium text-foreground hover:bg-foreground hover:text-background transition-colors"
          >
            See More →
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {featured.map((project) => (
            <Link
              key={project.slug}
              href={`/portofolios/${project.slug}`}
              className="group flex flex-col gap-3"
            >
              <div className="relative w-full aspect-3/4 rounded-xl overflow-hidden bg-muted">
                <Image
                  src={project.thumbnail ?? "/assets/images/default.png"}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
              </div>
              <div>
                <h3 className="text-foreground font-semibold text-sm lg:text-base">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-xs">
                  {project.category}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile see more */}
        <div className="flex justify-center mt-10 sm:hidden">
          <Link
            href="/portofolios"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border text-sm font-medium text-foreground hover:bg-foreground hover:text-background transition-colors"
          >
            See More →
          </Link>
        </div>
      </div>
    </section>
  );
}
