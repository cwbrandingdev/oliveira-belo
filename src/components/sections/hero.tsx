"use client";

import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

import { NumberTicker } from "@/components/ui/number-ticker";

const headline = [
  { text: "O que você cria", accent: false },
  { text: "merece ter", accent: false },
  { text: "dono.", accent: true },
];

const stats = [
  { value: 15, prefix: "+", label: "Anos de experiência" },
  { value: 20, prefix: "", label: "Áreas de atuação" },
  { value: 10, prefix: "", label: "Anos de validade da marca, renováveis" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section
      ref={ref}
      id="inicio"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-navy-deep text-white"
    >
      <motion.div
        style={{ y }}
        className="absolute inset-0 -z-10 lg:left-[28%]"
      >
        <motion.div
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease }}
          className="relative size-full"
        >
          <Image
            src="/images/hero.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 72vw, 100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover object-[35%_center]"
          />
        </motion.div>
        <div className="absolute inset-0 bg-linear-to-r from-navy-deep via-navy-deep/60 to-navy-deep/20" />
        <div className="absolute inset-0 bg-linear-to-t from-navy-deep via-navy-deep/10 to-navy-deep/70" />
      </motion.div>

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pt-32 pb-8">
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2, ease }}
          className="eyebrow text-peach"
        >
          Propriedade Intelectual · Curitiba
        </motion.p>

        <h1 className="mt-6 font-display text-[clamp(2.75rem,min(7vw,9.5svh),6.5rem)] leading-[1.05] font-normal tracking-tight">
          {headline.map((line, index) => (
            <span key={line.text} className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, delay: 0.35 + index * 0.14, ease }}
                className={
                  line.accent
                    ? "block bg-linear-to-r from-gold via-peach to-gold bg-clip-text pr-4 text-transparent italic"
                    : "block"
                }
              >
                {line.text}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease }}
        >
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/75">
            Assessoria em Propriedade Intelectual com profissionais
            especializados, para proteger marcas, invenções e criações.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-8">
            <Link href="/contato" className="btn-gold">
              Solicitar busca gratuita
              <ArrowRight className="size-4" />
            </Link>
            <a
              href="#atuacao"
              className="border-b border-white/30 pb-1 text-xs tracking-[0.2em] uppercase transition-colors hover:border-white"
            >
              Conhecer a atuação
            </a>
          </div>
        </motion.div>
      </div>

      <dl className="mx-auto grid w-full max-w-7xl grid-cols-3 border-t border-white/15 px-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col-reverse justify-end gap-1 border-white/15 py-5 not-first:border-l not-first:pl-4 md:flex-row-reverse md:items-center md:justify-end md:gap-5 md:not-first:pl-10"
          >
            <dt className="max-w-44 text-[0.65rem] tracking-[0.18em] text-white/60 uppercase">
              {stat.label}
            </dt>
            <dd className="font-display text-5xl font-light text-peach md:text-5xl">
              {stat.prefix}
              <NumberTicker
                value={stat.value}
                delay={1}
                className="tracking-normal text-peach"
              />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
