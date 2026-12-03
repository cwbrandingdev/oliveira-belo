import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/reveal";
import { BorderBeam } from "@/components/ui/border-beam";
import { contact } from "@/config/site";

export function Contact() {
  return (
    <section
      id="contato"
      className="relative isolate overflow-hidden bg-navy-deep px-6 py-28 text-white md:py-40"
    >
      <Image
        src="/images/contato.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover opacity-80"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-navy-deep via-navy/20 to-navy-deep" />

      <Reveal className="mx-auto max-w-4xl">
        <div className="relative border border-white/15 bg-navy-deep/55 px-6 py-16 text-center md:px-16">
          <BorderBeam
            size={160}
            duration={10}
            colorFrom="#ffd4a4"
            colorTo="#b38258"
          />
          <p className="eyebrow justify-center text-peach">Comece agora</p>
          <h2 className="mt-8 font-display text-5xl font-light text-balance md:text-7xl">
            Solicite uma <em className="text-peach">busca gratuita</em>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-white/75">
            Fale com a nossa equipe e descubra o caminho para proteger o que é
            seu.
          </p>
          <div className="mt-10 flex flex-col items-center gap-6">
            <a
              href={contact.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              Conversar no WhatsApp
              <ArrowRight className="size-4" />
            </a>
            <Link
              href="/contato"
              className="border-b border-white/30 pb-1 text-xs tracking-[0.2em] uppercase"
            >
              Preencher o formulário
            </Link>
            <a href={contact.phone.href} className="text-sm text-white/70">
              ou ligue {contact.phone.label}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
