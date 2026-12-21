import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { posts } from "@/lib/posts";

type Params = { params: Promise<{ slug: string }> };

const find = (s: string) => posts.find((p) => p.slug === s);
const fmt = (d: string) =>
  new Date(d).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = find(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      title: `${p.title} | Tecnofyre`,
      description: p.description,
      url: `/blog/${slug}`,
      publishedTime: p.date,
    },
  };
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const p = find(slug);
  if (!p) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    dateModified: p.date,
    mainEntityOfPage: `https://tecnofyre.com/blog/${slug}`,
    author: { "@type": "Organization", name: "Tecnofyre" },
    publisher: {
      "@type": "Organization",
      name: "Tecnofyre",
      logo: { "@type": "ImageObject", url: "https://tecnofyre.com/logo.svg" },
    },
  };

  return (
    <main className="mx-auto max-w-[760px] px-5 pb-24 pt-36 sm:px-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Link
        href="/blog"
        className="text-[13px] text-wine underline-offset-4 hover:underline"
      >
        &larr; All guides
      </Link>
      <p className="mt-8 text-[13px] text-muted">
        {fmt(p.date)} &middot; {p.readTime}
      </p>
      <h1 className="h-display mt-3 text-[clamp(32px,4.6vw,56px)]">
        {p.title}
      </h1>

      <article className="mt-10">
        {p.blocks.map((b, i) => {
          if (b.t === "h2")
            return (
              <h2 key={i} className="mt-12 text-[24px] tracking-tight">
                {b.text}
              </h2>
            );
          if (b.t === "ul") {
            return (
              <ul key={i} className="mt-4 space-y-2.5">
                {b.items.map((x) => (
                  <li
                    key={x}
                    className="flex gap-3 text-[17px] leading-relaxed text-ink/85"
                  >
                    <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-wine" />
                    {x}
                  </li>
                ))}
              </ul>
            );
          }
          return (
            <p key={i} className="mt-4 text-[17px] leading-relaxed text-ink/85">
              {b.text}
            </p>
          );
        })}
      </article>

      <div className="mt-16 rounded-[22px] bg-white p-7">
        <p className="text-[20px] tracking-tight">Want help with this?</p>
        <p className="mt-2 text-[15px] leading-relaxed text-ink/70">
          Tell us about your project and we will reply with a clear plan, a
          timeline and an honest estimate. The first call is free.
        </p>
        <Link
          href="/contact"
          className="mt-5 inline-block rounded-full bg-wine px-7 py-3.5 text-[15px] font-medium text-white"
        >
          Get a free plan
        </Link>
      </div>
    </main>
  );
}