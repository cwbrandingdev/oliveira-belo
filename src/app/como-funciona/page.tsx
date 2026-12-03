import type { Metadata } from "next";

import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/reveal";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { contact, steps } from "@/config/site";

export const metadata: Metadata = {
  title: "Como funciona",
  description:
    "Como funcionam os registros dos ativos de Propriedade Industrial: pesquisa, depósito e concessão.",
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="Como funciona"
        title="Como funcionam os Registros dos Ativos de Propriedade Industrial"
        image="/images/marcas.webp"
      />

      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-5xl">
          <p className="eyebrow text-gold-deep">Etapas do processo</p>
          <ol className="mt-12 border-t">
            {steps.map((step, index) => (
              <li key={step.title} className="border-b py-14">
                <Reveal className="grid gap-6 md:grid-cols-[8rem_1fr]">
                  <span className="font-display text-6xl text-gold-deep italic">
                    0{index + 1}
                  </span>
                  <div>
                    <h2 className="font-display text-3xl md:text-4xl">
                      {step.title}
                    </h2>
                    <p className="mt-6 leading-[1.85] text-foreground/80">
                      {step.details}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-sm text-muted-foreground">
            Horário de funcionamento: {contact.hours}.
          </p>
        </div>
      </section>

      <div className="bg-card">
        <Faq />
      </div>
      <Contact />
    </>
  );
}
