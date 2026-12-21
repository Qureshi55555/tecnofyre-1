import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import AboutStory, { AboutValues } from "@/components/AboutStory";
import Team from "@/components/Team";
import Marquee from "@/components/Marquee";
import Process from "@/components/Process";
import Contact from "@/components/Contact";

export default function AboutPage() {
  return (
    <main>
      <PageHero light="Small team." strong="Big fyre." intro="Designers, engineers and growth marketers working as one crew, from first sketch to scale." />
      <AboutStory />
      <Team />
      <Marquee />
      <AboutValues />
      <Process />
      <Contact />
    </main>
  );
}

export const metadata: Metadata = {
  title: "About: Our Web, App & Automation Team",
  description: "Meet the Tecnofyre team: strategists, designers and engineers who design, build, launch and grow digital products, and stay for the results.",
  alternates: { canonical: "/about" },
};
