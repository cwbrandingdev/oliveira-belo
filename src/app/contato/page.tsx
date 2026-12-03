import type { Metadata } from "next";

import { PageHero } from "@/components/layout/page-hero";
import { LeadForm } from "@/components/lead-form";
import { contact } from "@/config/site";

export const metadata: Metadata = {
  title: "Faça seu registro",
  description:
    "Envie seus dados para uma busca prévia gratuita e saiba se a sua marca está livre para registro.",
};

export default function RegisterPage() {
  return (
    <>
      <PageHero
        eyebrow="Faça seu registro"
        title="Fale com nossos especialistas"
        description="Registre sua marca hoje, garanta seu sucesso amanhã!"
        image="/images/contato.webp"
      />

      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
          <div>
            <p className="font-display text-3xl leading-snug">
              A Oliveira Belo Propriedade Intelectual conta com mais de 15 anos
              de experiência na área de Registro de Marcas, atendendo clientes
              no Brasil e no exterior.
            </p>
            <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground">
              Contamos com um time de especialistas pronto para atendê-lo(a) de
              forma rápida e eficaz. Saiba se sua marca está livre para registro
              e também quais são os próximos passos.
            </p>

            <address className="mt-12 space-y-6 border-t pt-10 not-italic">
              <p>
                <a href={contact.phone.href}>{contact.phone.label}</a>
                <br />
                <a
                  href={contact.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {contact.whatsapp.label} (WhatsApp)
                </a>
                <br />
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </p>
              <p>
                {contact.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <p className="text-muted-foreground">{contact.hours}</p>
            </address>
          </div>

          <div className="border bg-card p-8 md:p-12">
            <h2 className="eyebrow mb-10 text-gold-deep">
              Busca prévia gratuita
            </h2>
            <LeadForm />
          </div>
        </div>
      </section>
    </>
  );
}
