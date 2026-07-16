"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0a0a0f] text-white/60 text-xs">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        {/* Social Media */}
        <div className="flex flex-col gap-3">
          <p className="text-white/30 uppercase tracking-widest text-[10px] font-mono mb-1">
            Social Media
          </p>
          {[
            { label: "Instagram", href: "#" },
            { label: "LinkedIn", href: "#" },
            { label: "Dribbble", href: "#" },
            { label: "Behance", href: "#" },
          ].map((s) => (
            <Link
              key={s.label}
              href={s.href}
              className="hover:text-white transition-colors uppercase tracking-wider text-[11px]"
            >
              {s.label}
            </Link>
          ))}
        </div>

        {/* Pages */}
        <div className="flex flex-col gap-3">
          <p className="text-white/30 uppercase tracking-widest text-[10px] font-mono mb-1">
            Pages
          </p>
          {[
            { label: "Home", href: "/" },
            { label: "Portfolio", href: "/portofolios" },
            { label: "Services", href: "/services" },
          ].map((p) => (
            <Link
              key={p.label}
              href={p.href}
              className="hover:text-white transition-colors uppercase tracking-wider text-[11px]"
            >
              {p.label}
            </Link>
          ))}
        </div>

        {/* Office */}
        <div className="flex flex-col gap-2">
          <p className="text-white/30 uppercase tracking-widest text-[10px] font-mono mb-1">
            Office
          </p>
          <p className="leading-relaxed uppercase tracking-wider text-[11px]">
            Jl. Digital No. 10
            <br />
            Jakarta, Indonesia
          </p>
        </div>

        {/* Say Hi + Back to top */}
        <div className="flex flex-col gap-2">
          <p className="text-white/30 uppercase tracking-widest text-[10px] font-mono mb-1">
            Say Hi
          </p>
          <a
            href="mailto:hello@hongjoo.id"
            className="hover:text-white transition-colors text-[11px] tracking-wider"
          >
            hello@hongjoo.id
          </a>
          <a
            href="https://wa.me/6281234567890"
            className="hover:text-white transition-colors text-[11px] tracking-wider"
          >
            +62 812 3456 7890
          </a>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="mt-auto inline-flex items-center gap-1 text-[11px] uppercase tracking-widest hover:text-white transition-colors cursor-pointer self-start"
          >
            Back to Top ↑
          </button>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 px-6 lg:px-12 py-4 flex items-center justify-between">
        <p className="text-[10px] uppercase tracking-widest text-white/20">
          © {new Date().getFullYear()} Hongjoo Digital. All rights reserved.
        </p>
        <p className="text-[10px] uppercase tracking-widest text-white/20">
          Hongjoo_ST
        </p>
      </div>
    </footer>
  );
}
