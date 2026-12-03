import Image from "next/image";

import { Reveal } from "@/components/reveal";
import { ScrollText } from "@/components/scroll-text";
import { reasons } from "@/config/site";

export function About() {
  return (
    <section id="escritorio" className="px-6 py-28 md:py-40">
      <div className="mx-auto max-w-5xl">
        <p className="eyebrow mb-10 text-gold-deep">O escritório</p>
        <ScrollText text="Há mais de 15 anos tratamos a sua marca ou invenção como o nosso bem mais valioso." />
      </div>

      <div className="mx-auto mt-24 grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <Reveal className="relative pr-5 pb-5">
          <div className="absolute inset-0 top-5 left-5 border border-gold" />
          <Image
            src="/images/sobre.webp"
            alt="Profissional analisando um documento"
            width={1000}
            height={480}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="relative aspect-4/3 w-full object-cover brightness-90 sepia-[0.25]"
          />
        </Reveal>

        <div>
          <Reveal>
            <h2 className="font-display text-4xl font-light md:text-5xl">
              Por que a <em className="text-gold-deep">Oliveira Belo</em>
            </h2>
            <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground">
              Profissionais especializados, voltados a garantir qualidade e
              segurança na prestação dos serviços, com o objetivo de ser uma
              empresa reconhecida pela excelência.
            </p>
          </Reveal>
          <ul className="mt-12 border-t">
            {reasons.map((reason, index) => (
              <li key={reason.title} className="border-b">
                <Reveal delay={index * 0.1} className="py-7">
                  <h3 className="font-display text-2xl font-medium">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {reason.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
