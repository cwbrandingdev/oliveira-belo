import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/reveal";
import { Contact } from "@/components/sections/contact";
import { excerpt, getService, serviceHref } from "@/config/services";
import { pillars } from "@/config/site";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Registro de marcas, patentes, desenho industrial, software, direito autoral e mais.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Serviços"
        title="Uma proteção para cada forma de criar"
        image="/images/patentes.webp"
      />

      <div className="px-6 py-24">
        <div className="mx-auto max-w-7xl space-y-24">
          {pillars.map((pillar) => (
            <section key={pillar.id} aria-labelledby={pillar.id}>
              <Reveal className="grid gap-4 border-b pb-8 md:grid-cols-2 md:items-end">
                <h2
                  id={pillar.id}
                  className="font-display text-4xl md:text-5xl"
                >
                  {pillar.title}
                </h2>
                <p className="max-w-md text-muted-foreground md:justify-self-end">
                  {pillar.description}
                </p>
              </Reveal>

              <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {pillar.services.map((title) => {
                  const href = serviceHref(title);
                  const service = getService(href.split("/").at(-1) ?? "");

                  return (
                    <li key={title}>
                      <Link
                        href={href}
                        className="group flex h-full flex-col border bg-card p-8 transition-colors duration-500 hover:bg-navy hover:text-white"
                      >
                        <h3 className="font-display text-2xl leading-snug">
                          {title}
                        </h3>
                        {service && (
                          <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground group-hover:text-white/70">
                            {excerpt(service)}
                          </p>
                        )}
                        <span className="mt-8 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-gold-deep uppercase group-hover:text-peach">
                          Saiba mais
                          <ArrowUpRight className="size-4" />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <Contact />
    </>
  );
}
