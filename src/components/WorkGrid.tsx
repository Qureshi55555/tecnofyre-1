"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { cases, slug } from "@/lib/content";
import { CaseImage } from "./Cases";
import { ease } from "./ui";

/** Work page: every case as a large card, honestly labelled, with results always visible and a link to its page. */
export default function WorkGrid() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-16 sm:px-10 sm:py-24">
      <div className="grid gap-6 md:grid-cols-2">
        {cases.map((c, i) => (
          <motion.article key={c.no} data-cursor className={`group relative overflow-hidden rounded-[26px] bg-white p-3 shadow-[0_30px_70px_-50px_rgba(163,40,94,.5)] ${i === 0 ? "md:col-span-2" : ""}`}
            initial={{ opacity: 0, y: 70 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1.1, ease, delay: (i % 2) * 0.08 }}>
            <div className={`relative overflow-hidden rounded-[20px] bg-night ${i === 0 ? "aspect-[16/9] md:aspect-[21/9]" : "aspect-[16/10]"}`}>
              <CaseImage c={c} i={i} />
              <span className="absolute left-5 top-4 text-[12px] text-white/70">case</span>
              <span className="absolute right-5 top-4 text-[12px] text-white/70">{c.no}</span>
              {c.concept && (
                <span className="absolute bottom-4 left-5 rounded-full bg-white/90 px-3 py-1 text-[11.5px] font-medium text-ink">Concept project</span>
              )}
            </div>
            <div className="px-3 pb-3 pt-6 sm:px-4">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <h2 className="text-[clamp(24px,2.6vw,36px)] tracking-[-0.03em]">{c.title}</h2>
                  <p className="mt-1 text-[14px] text-muted">{c.client ? `${c.client} · ` : ""}niche: {c.niche}</p>
                </div>
                <div>
                  <p className="mb-2 text-[12px] text-muted">{c.concept ? "Target results" : c.timeframe ? `Results in ${c.timeframe}` : "Results after launch"}</p>
                  <div className="flex gap-6">
                    {c.results.map((r) => (
                      <div key={r.label}>
                        <p className="text-[clamp(26px,2.4vw,34px)] font-semibold leading-none tracking-tight text-wine">{r.value}</p>
                        <p className="mt-1 text-[12.5px] leading-tight text-muted">{r.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {c.summary && <p className="mt-5 max-w-[640px] text-[14.5px] leading-relaxed text-ink/75">{c.summary}</p>}
              <p className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-wine group-hover:underline group-hover:underline-offset-4">
                {c.concept ? "View concept" : "Read case study"} <span aria-hidden>↗</span>
              </p>
            </div>
            <Link href={`/work/${slug(c.title)}`} aria-label={`${c.concept ? "View" : "Read"} ${c.title} ${c.concept ? "concept" : "case study"}`} className="absolute inset-0 z-10 rounded-[26px] outline-none focus-visible:ring-2 focus-visible:ring-wine" />
          </motion.article>
        ))}
      </div>
    </section>
  );
}
