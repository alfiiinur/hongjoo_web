"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";
import ContactModal from "./ContactModal";

const serviceItems = [
  { label: "Graphic Design", href: "/services/graphic-design" },
  {
    label: "Social Media Management",
    href: "/services/social-media-management",
  },
  { label: "Website Development", href: "/services/website-development" },
  { label: "Digital Ads", href: "/services/digital-ads" },
  { label: "Influencer Management", href: "/services/influencer-management" },
];

const navLinks = [
  { label: "Home", href: "/" },

  { label: "Work", href: "/portofolios" },
  // { label: "Service", href: "/services" },
  { label: "About", href: "/abouts" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [serviceOpen, setServiceOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServiceOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isServiceActive = pathname.startsWith("/services");

  return (
    <header className="w-full px-8 py-4 flex items-center bg-background border-b border-border shadow-sm">
      {/* Logo */}
      <div className="shrink-0">
        <Link href="/" className="font-bold text-[#ac0000]">
          HONGJOO_ST
        </Link>
      </div>

      {/* Nav links - center */}
      <nav className="flex-1 flex justify-center">
        <div className="flex items-center gap-1 border border-border rounded-full px-4 py-2">
          {navLinks.map(({ label, href }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {label}
              </Link>
            );
          })}

          {/* Services dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setServiceOpen((prev) => !prev)}
              className={`flex items-center gap-1 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                isServiceActive
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              Service
              <svg
                className={`w-3.5 h-3.5 transition-transform duration-200 ${serviceOpen ? "rotate-180" : ""}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>

            {serviceOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-56 bg-background border border-border rounded-2xl shadow-lg py-2 z-50">
                {serviceItems.map(({ label, href }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setServiceOpen(false)}
                    className={`block px-4 py-2.5 text-sm transition-colors ${
                      pathname === href
                        ? "text-foreground font-semibold bg-muted"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Right: Contact + Theme */}
      <div className="shrink-0 flex items-center gap-3">
        <button
          onClick={() => setContactOpen(true)}
          className="px-5 py-2 rounded-full text-sm font-medium transition-colors border bg-background text-foreground border-foreground hover:bg-foreground hover:text-background"
        >
          Contact
        </button>
        <ThemeToggle />
      </div>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </header>
  );
}
