import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";

import { contact, navigation, social } from "@/config/site";

async function getCurrentYear() {
  "use cache";
  cacheLife("days");

  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="border-t border-white/10 bg-navy-deep px-6 pt-20 pb-10 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-start gap-12 md:grid-cols-2 lg:grid-cols-[1.2fr_1.2fr_0.8fr_0.6fr]">
          <Image
            src="/images/logo-claro.webp"
            alt="Oliveira Belo Propriedade Intelectual"
            width={215}
            height={127}
            className="h-24 w-auto"
          />

          <address className="space-y-4 text-sm leading-relaxed text-white/70 not-italic">
            <FooterTitle>Contato</FooterTitle>
            <p>
              {contact.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <p>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <br />
              <a href={contact.phone.href}>{contact.phone.label}</a>
              <br />
              <a href={contact.whatsapp.href}>{contact.whatsapp.label}</a>
            </p>
            <p>{contact.hours}</p>
          </address>

          <FooterLinks title="Navegação" links={navigation} />
          <FooterLinks title="Social" links={social} />
        </div>

        <p className="mt-16 border-t border-white/10 pt-8 text-xs tracking-wider text-white/50">
          © {year} Oliveira Belo Propriedade Intelectual. Todos os direitos
          reservados.
        </p>
      </div>
    </footer>
  );
}

function FooterTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-xs font-semibold tracking-[0.25em] text-peach uppercase">
      {children}
    </h3>
  );
}

function FooterLinks({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div className="text-sm text-white/70">
      <FooterTitle>{title}</FooterTitle>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="transition-colors hover:text-peach"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
