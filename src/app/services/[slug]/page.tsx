import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Contact from "@/components/Contact";
import { faqs, process, serviceDetails, services, slug } from "@/lib/content";

type Params = { params: Promise<{ slug: string }> };

const find = (s: string) => services.find((x) => slug(x.title) === s);

export function generateStaticParams() {
  return services.map((x) => ({ slug: slug(x.title) }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug: s } = await params;
  const svc = find(s);
  if (!svc) return {};
  const d = serviceDetails[svc.title];
  const title = `${svc.title} Services`;
  const description = `${d.intro} Includes ${d.deliverables.slice(0, 3).join(", ").toLowerCase()}.`;
  return {
    title,
    description,
    alternates: { canonical: `/services/${s}` },
    openGraph: { title: `${title} — Tecnofyre`, description, url: `/services/${s}` },
  };
}

export default async function ServicePage({ params }: Params) {
  const { slug: s } = await params;
  const svc = find(s);
  if (!svc) notFound();
  const d = serviceDetails[svc.title];
  const others = services.filter((x) => x.title !== svc.title);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: svc.title,
    description: d.intro,
    serviceType: svc.title,
    url: `https://tecnofyre.com/services/${s}`,
    provider: { "@type": "Organization", name: "Tecnofyre", url: "https://tecnofyre.com" },
  };

  return (
    <main className="mx-auto max-w-[1000px] px-5 pb-24 pt-36 sm:px-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Link href="/services" className="text-[13px] text-wine underline-offset-4 hover:underline">← All services</Link>

      <h1 className="h-display mt-8 text-[clamp(38px,5.4vw,72px)]">{svc.title}</h1>
      <p className="mt-5 max-w-[640px] text-[18px] leading-relaxed text-ink/80">{d.intro}</p>

      <section className="mt-14 grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-[22px] tracking-tight">What is included</h2>
          <ul className="mt-4 space-y-2.5 text-[16px]">
            {d.deliverables.map((x) => (
              <li key={x} className="flex items-center gap-3"><span className="h-1.5 w-1.5 shrink-0 rounded-full bg-wine" />{x}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-[22px] tracking-tight">Tools we use</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {d.stack.map((x) => <span key={x} className="rounded-full border border-ink/10 bg-white/60 px-3.5 py-1.5 text-[13.5px] text-ink/75">{x}</span>)}
          </div>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-[22px] tracking-tight">How a {svc.title.toLowerCase()} project runs</h2>
        <ol className="mt-5 grid gap-4 sm:grid-cols-2">
          {process.map((p) => (
            <li key={p.step} className="rounded-[18px] bg-white p-5">
              <h3 className="text-[18px] font-medium">{p.step}</h3>
              <p className="mt-1 text-[13px] font-medium text-wine">{p.time} · {p.deliverable}</p>
              <p className="mt-2 text-[14.5px] leading-snug text-ink/70">{p.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16">
        <h2 className="text-[22px] tracking-tight">Common questions</h2>
        <dl className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
          {faqs.slice(0, 4).map((f) => (
            <div key={f.q} className="py-5">
              <dt className="text-[16px] font-medium">{f.q}</dt>
              <dd className="mt-2 max-w-[700px] text-[15px] leading-relaxed text-ink/70">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Link href="/contact" className="mt-14 inline-block rounded-full bg-wine px-7 py-3.5 text-[15px] font-medium text-white">
        Get a free plan for {svc.title.toLowerCase()}
      </Link>

      <nav aria-label="Other services" className="mt-16 border-t border-ink/10 pt-8">
        <p className="text-[13px] text-muted">Other services</p>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          {others.map((x) => <li key={x.title}><Link href={`/services/${slug(x.title)}`} className="hover:text-wine">{x.title}</Link></li>)}
        </ul>
      </nav>
      <div className="mt-20 -mx-3 sm:-mx-5"><Contact /></div>
    </main>
  );
}
