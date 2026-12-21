import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Marquee from "@/components/Marquee";
import Cases from "@/components/Cases";
// import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import type { Metadata } from "next";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Marquee />
      <Cases />
      {/* <Process /> */}
      <Testimonials />
      <Contact />
    </main>
  );
}
