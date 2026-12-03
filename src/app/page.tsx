import { About } from "@/components/sections/about";
import { Advantages } from "@/components/sections/advantages";
import { Contact } from "@/components/sections/contact";
import { Expertise } from "@/components/sections/expertise";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Partners } from "@/components/sections/partners";
import { Process } from "@/components/sections/process";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Expertise />
      <Process />
      <Advantages />
      <Partners />
      <Faq />
      <Contact />
    </>
  );
}
