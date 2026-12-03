import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MotionProvider } from "@/components/motion-provider";
import { cn } from "@/lib/utils";

import "./globals.css";

const sans = Manrope({ subsets: ["latin"], variable: "--font-sans" });

const display = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  icons: { icon: "/images/icon.webp" },
  title: {
    default: "Oliveira Belo | Propriedade Intelectual em Curitiba",
    template: "%s | Oliveira Belo",
  },
  description:
    "Assessoria em Propriedade Intelectual: registro de marcas, patentes, desenho industrial, software e mais. Solicite uma busca gratuita.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={cn(sans.variable, display.variable)}
    >
      <body>
        <MotionProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
