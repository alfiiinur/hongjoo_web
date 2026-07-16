import Image from "next/image";

const clients = [
  "Social Media",
  "Branding",
  "Digital Ads",
  "Website Dev",
  "Influencer",
  "Content",
];

export default function AboutPage() {
  return (
    <main className="flex-1 bg-background text-foreground">
      {/* ── Section 1: Hero headline + scattered images ── */}
      <section className="max-w-3xl mx-auto px-6 pt-20 pb-10">
        <h1 className="text-4xl sm:text-5xl font-bold leading-tight tracking-tight mb-12">
          Kami spesialis dalam menciptakan{" "}
          <span className="text-muted-foreground font-normal">
            pengalaman digital yang berdampak nyata
          </span>
        </h1>

        {/* Scattered image collage */}
        <div className="relative w-full h-72 sm:h-96 mb-12 select-none">
          <div className="absolute top-0 left-[5%] w-36 sm:w-44 aspect-square rounded-2xl overflow-hidden shadow-lg -rotate-6">
            <Image
              src="/assets/images/default.png"
              alt="project 1"
              fill
              className="object-cover"
              sizes="176px"
            />
          </div>
          <div className="absolute top-4 left-[38%] w-44 sm:w-52 aspect-video rounded-2xl overflow-hidden shadow-lg rotate-3">
            <Image
              src="/assets/images/default.png"
              alt="project 2"
              fill
              className="object-cover"
              sizes="208px"
            />
          </div>
          <div className="absolute top-2 right-[2%] w-32 sm:w-40 aspect-square rounded-2xl overflow-hidden shadow-lg rotate-[7deg]">
            <Image
              src="/assets/images/default.png"
              alt="project 3"
              fill
              className="object-cover"
              sizes="160px"
            />
          </div>
          <div className="absolute bottom-0 left-[18%] w-48 sm:w-56 aspect-video rounded-2xl overflow-hidden shadow-lg -rotate-3">
            <Image
              src="/assets/images/default.png"
              alt="project 4"
              fill
              className="object-cover"
              sizes="224px"
            />
          </div>
          <div className="absolute bottom-4 right-[10%] w-32 sm:w-36 aspect-square rounded-2xl overflow-hidden shadow-lg rotate-[5deg]">
            <Image
              src="/assets/images/default.png"
              alt="project 5"
              fill
              className="object-cover"
              sizes="144px"
            />
          </div>
        </div>

        {/* First long text */}
        <p className="text-sm text-muted-foreground leading-loose">
          Hongjoo lahir dari keyakinan sederhana: setiap bisnis, sekecil apapun,
          berhak tampil profesional dan kompetitif di dunia digital. Kami
          memulai perjalanan ini dengan melayani satu klien dalam satu waktu —
          mendengarkan kebutuhan mereka, memahami tantangan yang dihadapi, dan
          merayakan setiap pencapaian kecil bersama-sama. Kemenangan-kemenangan
          kecil itulah yang menjadi fondasi, membangun momentum yang terus
          mendorong kami hingga hari ini. Setiap proyek adalah bukti nyata bahwa
          dedikasi dan kepercayaan klien adalah bahan bakar terbaik untuk
          bertumbuh.
        </p>
      </section>

      {/* ── Section 2: 3-column image row + second paragraph ── */}
      <section className="max-w-3xl mx-auto px-6 py-10">
        <div className="grid grid-cols-3 gap-3 mb-10">
          <div className="relative aspect-3/4 rounded-xl overflow-hidden bg-muted">
            <Image
              src="/assets/images/default.png"
              alt="work sample 1"
              fill
              className="object-cover"
              sizes="33vw"
            />
          </div>
          <div className="relative aspect-3/4 rounded-xl overflow-hidden bg-muted mt-6">
            <Image
              src="/assets/images/default.png"
              alt="work sample 2"
              fill
              className="object-cover"
              sizes="33vw"
            />
          </div>
          <div className="relative aspect-3/4 rounded-xl overflow-hidden bg-muted">
            <Image
              src="/assets/images/default.png"
              alt="work sample 3"
              fill
              className="object-cover"
              sizes="33vw"
            />
          </div>
        </div>

        <p className="text-sm text-muted-foreground leading-loose">
          Hari ini, Hongjoo telah berkembang menjadi full-service digital
          marketing agency yang menangani social media management, graphic
          design, digital advertising, website development, dan influencer
          management. Namun semangat kami tetap sama — menjadi partner sejati
          bagi klien, bukan sekadar vendor. Kami percaya bahwa hasil terbaik
          lahir dari kolaborasi yang tulus, komunikasi yang terbuka, dan
          komitmen untuk terus belajar. Setiap brand yang kami tangani membawa
          pelajaran baru, dan setiap pelajaran membuat kami semakin tajam dalam
          merancang solusi yang tepat sasaran.
        </p>
      </section>

      {/* ── Section 3: Stats ── */}
      <section className="max-w-3xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-border pt-10">
          {[
            { value: "50+", label: "Klien Aktif" },
            { value: "3+", label: "Tahun Pengalaman" },
            { value: "200+", label: "Proyek Selesai" },
            { value: "5", label: "Layanan Utama" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="text-3xl font-bold text-foreground">
                {stat.value}
              </span>
              <span className="text-xs text-muted-foreground">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Section 4: Dark banner — services marquee ── */}
      <section className="w-full bg-foreground text-background py-16 overflow-hidden">
        <div className="max-w-3xl mx-auto px-6 text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
            Kami membangun brand untuk bisnis-bisnis{" "}
            <span className="opacity-60">yang ingin tumbuh lebih cepat</span>
          </h2>
        </div>

        {/* Scrolling ticker */}
        <div className="flex gap-8 overflow-hidden whitespace-nowrap">
          <div className="flex gap-8 animate-marquee">
            {[...clients, ...clients, ...clients].map((c, i) => (
              <span
                key={i}
                className="text-sm uppercase tracking-widest font-mono opacity-50 shrink-0"
              >
                {c} ✦
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 5: Values ── */}
      <section className="max-w-3xl mx-auto px-6 py-20">
        <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono mb-2">
          Our Values
        </p>
        <h2 className="text-3xl font-bold text-foreground mb-10">
          Yang kami pegang teguh
        </h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {[
            {
              title: "Transparansi",
              desc: "Kami selalu terbuka tentang strategi, progress, dan hasil yang kami capai. Tidak ada yang disembunyikan.",
            },
            {
              title: "Kolaborasi",
              desc: "Klien kami adalah partner, bukan sekadar pemberi tugas. Ide terbaik lahir dari diskusi yang jujur.",
            },
            {
              title: "Kreativitas Bertujuan",
              desc: "Kreativitas kami selalu berangkat dari data dan tujuan bisnis — bukan hanya estetika semata.",
            },
            {
              title: "Pertumbuhan Berkelanjutan",
              desc: "Kami tidak berhenti di satu kampanye. Kami selalu mencari cara untuk mendorong hasil yang lebih baik.",
            },
          ].map((v) => (
            <div
              key={v.title}
              className="p-6 rounded-2xl border border-border hover:border-foreground/30 transition-colors"
            >
              <h3 className="font-semibold text-foreground mb-2">{v.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
