"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { use } from "react";
import { projects } from "../data";

interface Props {
  params: Promise<{ slug: string }>;
}

export default function PortfolioDetailPage({ params }: Props) {
  const { slug } = use(params);
  const project = projects.find((p) => p.slug === slug);

  if (!project) return notFound();

  const columns = project.galleryColumns ?? 7;

  return (
    <main className="flex-1 bg-background text-foreground">
      {/* Hero split: full viewport on desktop */}
      <section className="relative w-full h-screen flex flex-col lg:flex-row">
        {/* Left panel - 40% on desktop */}
        <div className="relative z-10 w-full lg:w-[40%] flex flex-col justify-between px-6 py-8 lg:px-12 lg:py-12 bg-[#0a0a0f] text-white overflow-y-auto">
          {/* Back button */}
          <Link
            href="/portofolios"
            className="text-xs text-white/50 hover:text-white transition-colors mb-6 inline-flex items-center gap-2"
          >
            ← Back to Portfolio
          </Link>

          {/* Content */}
          <div className="flex flex-col gap-4 lg:gap-6 flex-1">
            <p className="text-xs text-white/50 tracking-widest uppercase font-mono">
              / {String(project.index).padStart(2, "0")} / {project.category}
            </p>

            <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight">
              {project.title}
            </h1>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 text-xs text-white/60">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            {/* Year badge */}
            {project.year && (
              <span className="inline-block border border-white/20 text-white/60 text-xs px-3 py-1 rounded-sm w-fit font-mono">
                | {project.year} |
              </span>
            )}

            {/* Overview */}
            <div className="mt-2 space-y-3">
              <div>
                <h3 className="text-sm font-semibold mb-1 text-white/80">
                  Project Overview
                </h3>
                <p className="text-sm text-white/60 leading-relaxed">
                  {project.overview}
                </p>
              </div>

              {project.brief && (
                <div>
                  <h3 className="text-sm font-semibold mb-1 text-white/80">
                    Brief
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed">
                    {project.brief}
                  </p>
                </div>
              )}
            </div>

            {/* Tools */}
            {project.tools && project.tools.length > 0 && (
              <div className="mt-auto pt-6">
                <h3 className="text-sm font-semibold mb-3 text-white/80">
                  Tools
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="bg-white/10 text-white/80 text-xs px-3 py-1.5 rounded font-mono"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right panel - 60% on desktop */}
        <div className="hidden lg:flex lg:w-[60%] relative bg-[#0f0f1a] overflow-hidden items-center justify-center">
          <div className="w-full h-full grid grid-cols-3 gap-2 p-6 lg:p-8">
            {(project.gallery ?? []).slice(0, 9).map((src, i) => (
              <div
                key={i}
                className="relative aspect-9/16 rounded-lg overflow-hidden bg-white/5 shadow-lg"
              >
                <Image
                  src={src}
                  alt={`${project.title} ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="300px"
                />
              </div>
            ))}
          </div>
          {/* overlay gradient */}
          <div className="absolute inset-0 bg-linear-to-r from-[#0a0a0f]/40 via-transparent to-transparent pointer-events-none" />
        </div>
      </section>

      {/* Gallery grid section */}
      <section className="bg-background px-6 py-12">
        <div className="max-w-screen-2xl mx-auto">
          <div
            className="grid gap-2"
            style={{
              gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
            }}
          >
            {(project.gallery ?? []).map((src, i) => (
              <div
                key={i}
                className="relative aspect-9/16 rounded-md overflow-hidden bg-muted"
              >
                <Image
                  src={src}
                  alt={`${project.title} item ${i + 1}`}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 640px) 50vw, 200px"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
