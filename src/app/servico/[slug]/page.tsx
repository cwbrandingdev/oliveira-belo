import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ContentBlocks } from "@/components/content-blocks";
import { PageHero } from "@/components/layout/page-hero";
import { Contact } from "@/components/sections/contact";
import { excerpt, getPillar, getService, services } from "@/config/services";
import { contact } from "@/config/site";

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/servico/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};

  return { title: service.title, description: excerpt(service, 155) };
}

export default async function ServicePage({
  params,
}: PageProps<"/servico/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const pillar = getPillar(service.title);

  return (
    <>
      <PageHero
        eyebrow={pillar.title}
        title={service.title}
        image={pillar.image}
      />

      <div className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1fr_22rem]">
          <article className="max-w-3xl">
            <ContentBlocks blocks={service.blocks} />
          </article>

          <aside className="space-y-6 self-start lg:sticky lg:top-28">
            <div className="bg-navy p-8 text-white">
              <p className="font-display text-3xl leading-snug">
                Busca prévia <em className="text-peach">gratuita</em>
              </p>
              <p className="mt-4 text-sm text-white/70">
                Fale com nossos especialistas sobre {service.title}.
              </p>
              <Link href="/contato" className="btn-gold mt-8 w-full">
                Solicitar
                <ArrowRight className="size-4" />
              </Link>
              <a
                href={contact.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 block text-center text-sm text-peach"
              >
                WhatsApp {contact.whatsapp.label}
              </a>
            </div>

            <nav aria-label="Outros serviços" className="border bg-card p-8">
              <h2 className="text-xs font-semibold tracking-[0.25em] uppercase">
                Veja outros serviços
              </h2>
              <ul className="mt-4 max-h-80 overflow-y-auto pr-2 text-sm">
                {services
                  .filter((item) => item.slug !== service.slug)
                  .map((item) => (
                    <li key={item.slug} className="border-b last:border-0">
                      <Link
                        href={`/servico/${item.slug}`}
                        className="flex justify-between gap-3 py-3 hover:text-gold-deep"
                      >
                        {item.title}
                        <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-gold" />
                      </Link>
                    </li>
                  ))}
              </ul>
            </nav>
          </aside>
        </div>
      </div>

      <Contact />
    </>
  );
}
