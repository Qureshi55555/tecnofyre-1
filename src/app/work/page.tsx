import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import WorkGrid from "@/components/WorkGrid";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";

export default function WorkPage() {
  return (
    <main>
      <PageHero light="Work that" strong="pays for itself." intro="Concept projects that show how we would solve common growth problems for real businesses. Real client case studies will be added here as they are published." />
      <WorkGrid />
      <Testimonials />
      <Contact />
    </main>
  );
}

export const metadata: Metadata = {
  title: "Work: Concept Projects for E-commerce, Apps, SaaS & SEO",
  description: "Tecnofyre concept projects across e-commerce, mobile apps, SaaS dashboards, SEO and clinic websites, with the problem, the plan and the target results for each.",
  alternates: { canonical: "/work" },
};
