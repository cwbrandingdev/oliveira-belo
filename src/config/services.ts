import data from "@/content/services.json";
import { pillars } from "@/config/site";

export type ContentBlock = { type: string; text: string };

export type Service = {
  slug: string;
  title: string;
  blocks: ContentBlock[];
};

export const services: Service[] = data;

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function serviceHref(title: string) {
  const service = services.find((item) => item.title === title);
  return service ? `/servico/${service.slug}` : "/servicos";
}

export function getPillar(title: string) {
  return (
    pillars.find((pillar) => pillar.services.includes(title)) ?? pillars[0]
  );
}

/** Primeiro parágrafo, cortado para resumos e descrições de busca. */
export function excerpt(service: Service, length = 150) {
  const text = service.blocks[0]?.text ?? "";
  if (text.length <= length) return text;

  return `${text.slice(0, text.lastIndexOf(" ", length))}…`;
}
