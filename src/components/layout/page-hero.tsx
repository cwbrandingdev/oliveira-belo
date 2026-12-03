import Image from "next/image";

import { Reveal } from "@/components/reveal";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  image: string;
};

/** Cabeçalho escuro das páginas internas. */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
}: PageHeroProps) {
  return (
    <section className="relative isolate flex min-h-[62svh] items-end overflow-hidden bg-navy-deep px-6 pt-40 pb-16 text-white">
      <Image
        src={image}
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        className="-z-10 object-cover opacity-50"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy-deep via-navy-deep/60 to-navy-deep/50" />
      <Reveal className="mx-auto w-full max-w-7xl">
        <p className="eyebrow text-peach">{eyebrow}</p>
        <h1 className="mt-6 max-w-4xl font-display text-4xl leading-[1.1] text-balance md:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-xl leading-relaxed text-white/75">
            {description}
          </p>
        )}
      </Reveal>
    </section>
  );
}
