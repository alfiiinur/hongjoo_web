import type { Metadata } from "next";
import { Poppins } from "next/font/google"; // 1. Import Poppins di sini
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import { ThemeProvider } from "@/components/theme-provider";
import localFont from "next/font/local";

// 2. Konfigurasi font Poppins (berat font yang umum digunakan untuk teks & heading)
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const moreSugar = localFont({
  src: [
    {
      path: "../lib/fonts/MoreSugar-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../lib/fonts/MoreSugar-Extras.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../lib/fonts/MoreSugar-Thin.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-more-sugar",
});

export const metadata: Metadata = {
  title: "Hongjoo Social Digital Management",
  description: "Hongjoo Social Digital Management Specialist",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable}  ${moreSugar.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans bg-[#f5f3ef]">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
