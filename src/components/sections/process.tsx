"use client";

import { motion, useScroll } from "motion/react";
import { useRef } from "react";

import { Reveal } from "@/components/reveal";
import { steps } from "@/config/site";

const numerals = ["I", "II", "III"];

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.6"],
  });

  return (
    <section id="processo" className="px-6 py-28 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="self-start lg:sticky lg:top-36">
          <p className="eyebrow text-gold-deep">Processo</p>
          <h2 className="mt-8 font-display text-5xl font-light md:text-6xl">
            Do estudo à <em className="text-gold-deep">concessão</em>
          </h2>
          <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground">
            Como funcionam os registros dos ativos de propriedade industrial.
          </p>
        </div>

        <ol ref={ref} className="relative">
          <span className="absolute top-0 bottom-0 left-6 w-px bg-border" />
          <motion.span
            style={{ scaleY: scrollYProgress }}
            className="absolute top-0 bottom-0 left-6 w-px origin-top bg-gold"
          />
          {steps.map((step, index) => (
            <li key={step.title} className="relative pb-20 pl-24 last:pb-0">
              <span className="absolute top-0 left-0 flex size-12 items-center justify-center rounded-full border border-gold bg-background font-display text-xl text-gold-deep">
                {numerals[index]}
              </span>
              <Reveal>
                <h3 className="font-display text-3xl font-medium md:text-4xl">
                  {step.title}
                </h3>
                <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
