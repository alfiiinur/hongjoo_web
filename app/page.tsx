import Link from "next/link";
import PortfolioSection from "@/components/home/PortfolioSection";
import ApproachSection from "@/components/home/ApproachSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import WhyUsSection from "@/components/home/WhyUsSection";
import { KineticText } from "@/components/ui/kinetic-text";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <main
        className="flex-1 flex flex-col items-center justify-center text-center px-6 py-24 bg-background relative min-h-[90vh]"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--color-border) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        {/* Decorative corner circles */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full border border-border" />
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full border border-border" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full border border-border" />
          <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full border border-border" />
          <div className="absolute inset-0 grid grid-cols-3">
            <div className="border-r border-border/40" />
            <div className="border-r border-border/40" />
            <div />
          </div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-8">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-foreground leading-tight font-display">
            <KineticText text="HONGJOO" />
            <br className="hidden sm:block" />
            <span className="font-sans font-medium text-muted-foreground">
              Digital Marketing Agency
            </span>
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground leading-relaxed">
            Kami membantu bisnis kamu tumbuh secara digital. Hongjoo
            menghadirkan strategi{" "}
            <strong className="text-foreground font-semibold">
              social media & digital marketing
            </strong>{" "}
            yang tepat sasaran dan berdampak nyata.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <Link
              href="/contacts"
              className="px-6 py-3 bg-foreground text-background font-semibold rounded-md hover:opacity-80 transition-opacity"
            >
              Mulai Sekarang
            </Link>
            <Link
              href="/services"
              className="px-6 py-3 text-foreground font-semibold rounded-md border border-border hover:bg-muted transition-colors"
            >
              Lihat Layanan
            </Link>
          </div>

          <p className="text-muted-foreground text-sm font-mono">
            ✦ &nbsp;social media · content · branding · ads
          </p>
        </div>
      </main>

      {/* Portfolio preview */}
      <PortfolioSection />

      {/* Our approach accordion */}
      <ApproachSection />

      {/* Why choose us */}
      <WhyUsSection />

      {/* Client testimonials */}
      <TestimonialsSection />
    </>
  );
}
