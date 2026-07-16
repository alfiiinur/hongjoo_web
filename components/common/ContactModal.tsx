"use client";

import { useEffect, useRef, useState } from "react";

const services = [
  "Graphic Design",
  "Social Media Management",
  "Website Development",
  "Digital Ads",
  "Influencer Management",
];

const budgets = [
  "< Rp 1.000.000",
  "Rp 1.000.000 – Rp 5.000.000",
  "Rp 5.000.000 – Rp 15.000.000",
  "Rp 15.000.000 – Rp 50.000.000",
  "> Rp 50.000.000",
];

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function ContactModal({ open, onClose }: Props) {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  const toggleService = (s: string) =>
    setSelectedServices((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s],
    );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setSelectedServices([]);
    onClose();
  };

  return (
    <div
      ref={overlayRef}
      onClick={(e) => e.target === overlayRef.current && handleClose()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-background rounded-3xl shadow-2xl">
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors z-10"
          aria-label="Close"
        >
          ✕
        </button>

        {submitted ? (
          /* ── Success state ── */
          <div className="flex flex-col items-center justify-center gap-4 py-24 px-8 text-center">
            <span className="text-5xl">✦</span>
            <h2 className="text-2xl font-bold text-foreground">
              Pesan Terkirim!
            </h2>
            <p className="text-muted-foreground text-sm max-w-sm">
              Terima kasih sudah menghubungi Hongjoo. Tim kami akan segera
              membalas dalam 1×24 jam.
            </p>
            <button
              onClick={handleClose}
              className="mt-4 px-6 py-2.5 bg-foreground text-background rounded-full text-sm font-semibold hover:opacity-80 transition-opacity"
            >
              Tutup
            </button>
          </div>
        ) : (
          /* ── Form ── */
          <div className="p-8 sm:p-10">
            {/* Header */}
            <div className="mb-8">
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-2">
                Let&apos;s Work Together
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight">
                Mari berkolaborasi untuk{" "}
                <span className="text-muted-foreground font-normal">
                  proyek kamu
                </span>{" "}
                ✦
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              {/* Name + Email */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-foreground">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Enter your name"
                    className="bg-transparent border-b border-border py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-foreground">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="Enter your email address"
                    className="bg-transparent border-b border-border py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors"
                  />
                </div>
              </div>

              {/* Services */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-foreground">
                  Services
                </label>
                <div className="flex flex-wrap gap-2">
                  {services.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => toggleService(s)}
                      className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                        selectedServices.includes(s)
                          ? "bg-foreground text-background border-foreground"
                          : "bg-background text-muted-foreground border-border hover:border-foreground hover:text-foreground"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-foreground">
                  Budget
                </label>
                <select
                  className="bg-background border-b border-border py-2 text-sm text-foreground focus:outline-none focus:border-foreground transition-colors cursor-pointer"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Pilih range budget
                  </option>
                  {budgets.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-foreground">
                  Message
                </label>
                <textarea
                  rows={3}
                  placeholder="Write your message here..."
                  className="bg-transparent border-b border-border py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors resize-none"
                />
              </div>

              {/* Submit */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-foreground text-background rounded-full text-sm font-semibold hover:opacity-80 transition-opacity"
                >
                  Send Message
                </button>
                <button
                  type="submit"
                  className="w-10 h-10 rounded-full bg-foreground text-background flex items-center justify-center hover:opacity-80 transition-opacity text-base"
                  aria-label="Send"
                >
                  ↗
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
