import type { Metadata } from "next";
import Image from "next/image";

import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/reveal";
import { Contact } from "@/components/sections/contact";
import { Partners } from "@/components/sections/partners";

export const metadata: Metadata = {
  title: "A empresa",
  description:
    "Com mais de 15 anos de experiência, a Oliveira Belo Propriedade Intelectual conta com profissionais especializados na área.",
};

const reasons = [
  "Somos uma empresa com anos de experiência no setor, possuímos um profundo conhecimento da legislação e normativas que regem a proteção dos bens intangíveis. Estamos constantemente atualizados com as mudanças legais e tendências do mercado, garantindo que nossos clientes recebam aconselhamento atualizado.",
  "Trabalhamos em estreita colaboração com nossos clientes para entender suas necessidades específicas e desenvolver estratégias sob medida e contamos com uma rede de parceiros internacionais, estando preparados para ajudar nossos clientes a proteger e fazer valer seus direitos em escala global.",
  "Oferecemos uma abordagem completa e personalizada para proteger suas inovações e criações, desde a análise inicial e registro até a defesa em casos de infração. Nosso objetivo é assegurar que seus direitos estejam sempre protegidos, permitindo que você se concentre no crescimento do seu negócio.",
];

export default function CompanyPage() {
  return (
    <>
      <PageHero
        eyebrow="A empresa"
        title="Sua marca ou invenção como nosso bem mais valioso"
        image="/images/juridico.webp"
      />

      <section className="px-6 py-24 md:py-32">
        <Reveal className="mx-auto max-w-5xl">
          <p className="font-display text-2xl leading-relaxed md:text-4xl md:leading-snug">
            Com mais de 15 anos de experiência no mercado, a Oliveira Belo
            Propriedade Intelectual conta com profissionais especializados na
            área e tem como missão garantir maior qualidade e segurança aos
            nossos clientes, tratando sua marca ou invenção como nosso bem mais
            valioso. Com o objetivo de ser reconhecida nacional e
            internacionalmente como uma empresa de excelência.
          </p>
        </Reveal>

        <div className="mx-auto mt-24 grid max-w-7xl gap-16 lg:grid-cols-2">
          <div className="self-start lg:sticky lg:top-32">
            <h2 className="font-display text-4xl md:text-5xl">
              Por que contratar a{" "}
              <em className="text-gold-deep">Oliveira Belo?</em>
            </h2>
            <Image
              src="/images/sobre.webp"
              alt="Profissional analisando um documento"
              width={1000}
              height={480}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="mt-10 aspect-4/3 w-full object-cover brightness-90 sepia-[0.25]"
            />
          </div>
          <ol className="border-t">
            {reasons.map((reason, index) => (
              <li key={reason} className="border-b py-10">
                <Reveal>
                  <span className="font-display text-3xl text-gold-deep italic">
                    0{index + 1}
                  </span>
                  <p className="mt-5 leading-[1.85] text-foreground/80">
                    {reason}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Partners />
      <Contact />
    </>
  );
}
