import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";
import { posts } from "@/lib/posts";

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function BlogPage() {
  return (
    <main>
      <PageHero light="Practical guides" strong="for growth." intro="Plain-language advice on websites, online stores and getting found on Google." />
      <section className="mx-auto max-w-[900px] px-5 py-16 sm:px-10 sm:py-24">
        <ul className="divide-y divide-ink/10 border-y border-ink/10">
          {posts.map((p) => (
            <li key={p.slug} className="py-8">
              <p className="text-[13px] text-muted">{fmt(p.date)} · {p.readTime}</p>
              <h2 className="mt-2 text-[clamp(24px,2.6vw,34px)] leading-tight tracking-[-0.02em]">
                <Link href={`/blog/${p.slug}`} className="hover:text-wine">{p.title}</Link>
              </h2>
              <p className="mt-3 max-w-[640px] text-[16px] leading-relaxed text-ink/75">{p.description}</p>
              <Link href={`/blog/${p.slug}`} className="mt-4 inline-block text-[14px] font-medium text-wine underline-offset-4 hover:underline">Read the guide</Link>
            </li>
          ))}
        </ul>
      </section>
      <Contact />
    </main>
  );
}

export const metadata: Metadata = {
  title: "Blog: Guides on Websites, E-commerce & Local SEO",
  description: "Practical guides from Tecnofyre on choosing an e-commerce platform, local SEO, websites and growth.",
  alternates: { canonical: "/blog" },
};
