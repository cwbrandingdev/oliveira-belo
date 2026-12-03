import Image from "next/image";

import { Marquee } from "@/components/ui/marquee";
import { partners } from "@/config/site";

export function Partners() {
  return (
    <section aria-labelledby="parceiros" className="bg-card py-20">
      <h2 id="parceiros" className="eyebrow justify-center text-gold-deep">
        Parceiros
      </h2>
      <Marquee
        pauseOnHover
        repeat={2}
        className="mt-10 mask-[linear-gradient(to_right,transparent,black_15%,black_85%,transparent)] [--duration:50s] [--gap:4rem]"
      >
        {partners.map((partner) => (
          <Image
            key={partner.file}
            src={`/images/parceiros/${partner.file}.webp`}
            alt={partner.name}
            width={300}
            height={120}
            className="h-20 w-auto opacity-80 grayscale transition duration-500 hover:opacity-100 hover:grayscale-0"
          />
        ))}
      </Marquee>
    </section>
  );
}
