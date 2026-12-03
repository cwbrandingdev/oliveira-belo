"use client";

import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { Reveal } from "@/components/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { serviceHref } from "@/config/services";
import { contact, pillars } from "@/config/site";

export function Expertise() {
  const [active, setActive] = useState(pillars[0].id);
  const current = pillars.find((pillar) => pillar.id === active) ?? pillars[0];

  return (
    <section id="atuacao" className="bg-navy px-6 py-28 text-white md:py-36">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="eyebrow text-peach">Atuação</p>
          <h2 className="mt-8 max-w-3xl font-display text-5xl font-light md:text-7xl">
            Uma proteção para cada{" "}
            <em className="text-peach">forma de criar</em>
          </h2>
        </Reveal>

        <div className="mt-20 grid gap-14 lg:grid-cols-[1.1fr_1fr]">
          <Accordion
            value={[active]}
            onValueChange={(value) => value[0] && setActive(String(value[0]))}
            className="border-t border-white/15"
          >
            {pillars.map((pillar, index) => (
              <AccordionItem
                key={pillar.id}
                value={pillar.id}
                className="border-b border-white/15"
              >
                <AccordionTrigger className="items-center rounded-none py-8 hover:no-underline aria-expanded:text-peach **:data-[slot=accordion-trigger-icon]:text-white/50">
                  <span className="flex items-baseline gap-6">
                    <span className="text-xs tracking-widest text-gold">
                      0{index + 1}
                    </span>
                    <span className="font-display text-3xl font-light md:text-4xl">
                      {pillar.title}
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-8 md:pl-12">
                  <p className="max-w-md leading-relaxed text-white/70">
                    {pillar.description}
                  </p>
                  <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                    {pillar.services.map((service) => (
                      <li key={service} className="flex gap-3 text-white/90">
                        <span className="mt-2 size-1 shrink-0 rotate-45 bg-gold" />
                        <Link
                          href={serviceHref(service)}
                          className="no-underline!"
                        >
                          {service}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={contact.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-2 text-xs tracking-[0.2em] text-peach uppercase no-underline!"
                  >
                    Falar com um especialista
                    <ArrowUpRight className="size-4" />
                  </a>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="hidden lg:block">
            <div className="sticky top-28 h-[min(40rem,75svh)] overflow-hidden">
              <AnimatePresence initial={false}>
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={current.image}
                    alt=""
                    fill
                    sizes="45vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-linear-to-t from-navy/70 to-transparent" />
              <div className="pointer-events-none absolute inset-5 border border-peach/40" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
