"use client";

import { Menu, X } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { SocialLinks } from "@/components/social-links";

import { navigation } from "@/config/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/servicos" ? pathname.startsWith("/servico") : pathname === href;

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b text-white transition-all duration-500",
        scrolled || open
          ? "border-white/10 bg-navy-deep/95 backdrop-blur"
          : "border-transparent",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 transition-all duration-500",
          scrolled ? "h-20" : "h-28",
        )}
      >
        <Link href="/" aria-label="Oliveira Belo, página inicial">
          <Image
            src="/images/logo-claro.webp"
            alt="Oliveira Belo Propriedade Intelectual"
            width={215}
            height={127}
            loading="eager"
            className={cn(
              "w-auto transition-all duration-500",
              scrolled ? "h-13" : "h-17",
            )}
          />
        </Link>

        <nav className="hidden gap-8 text-xs tracking-[0.16em] uppercase xl:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className="relative py-2 text-white/80 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:text-white hover:after:scale-x-100 aria-[current=page]:text-peach aria-[current=page]:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <SocialLinks className="ml-auto hidden sm:flex xl:ml-0" />

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="ml-auto flex size-11 items-center justify-center sm:ml-0 xl:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col border-t border-white/10 px-6 py-6 font-display text-3xl xl:hidden">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-white/10 py-3"
            >
              {item.label}
            </Link>
          ))}
          <SocialLinks className="mt-6 flex" />
        </nav>
      )}
    </header>
  );
}
