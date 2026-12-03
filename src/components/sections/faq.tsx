import { Reveal } from "@/components/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faq } from "@/config/site";

export function Faq() {
  return (
    <section className="px-6 py-28 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <p className="eyebrow text-gold-deep">Dúvidas</p>
          <h2 className="mt-8 font-display text-5xl font-light md:text-6xl">
            Perguntas <em className="text-gold-deep">frequentes</em>
          </h2>
        </Reveal>
        <Accordion className="border-t">
          {faq.map((item) => (
            <AccordionItem
              key={item.question}
              value={item.question}
              className="border-b"
            >
              <AccordionTrigger className="items-center gap-6 rounded-none py-7 font-display text-2xl font-medium hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="max-w-2xl pb-7 text-base leading-relaxed text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
