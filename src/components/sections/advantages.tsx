import { Reveal } from "@/components/reveal";
import { advantages } from "@/config/site";

export function Advantages() {
  return (
    <section
      id="vantagens"
      className="bg-navy-deep px-6 py-28 text-white md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-col items-center text-center">
          <p className="eyebrow text-peach">Vantagens</p>
          <h2 className="mt-8 max-w-3xl font-display text-5xl font-light text-balance md:text-6xl">
            O que a marca registrada <em className="text-peach">garante</em>
          </h2>
        </Reveal>

        <ol className="mt-20 grid border-t border-l border-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((advantage, index) => (
            <li
              key={advantage}
              className="group relative overflow-hidden border-r border-b border-white/10 p-8"
            >
              <span className="absolute inset-0 bg-linear-to-t from-gold/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
              <Reveal delay={(index % 4) * 0.08} className="relative">
                <span className="font-display text-3xl text-gold italic">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-8 min-h-12 text-sm leading-relaxed text-white/85">
                  {advantage}
                </p>
              </Reveal>
            </li>
          ))}
          {/* Completa a grade: 14 vantagens + este bloco de 2 colunas. */}
          <li className="flex items-end border-r border-b border-white/10 bg-gold p-8 text-navy-deep sm:col-span-2">
            <p className="font-display text-3xl leading-tight">
              A sua marca como patrimônio, com uso exclusivo em todo o
              território nacional.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}
