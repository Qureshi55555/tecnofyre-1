"use client";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useRef } from "react";
import { process } from "@/lib/content";
import { SplitReveal } from "./ui";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const DIM = 0.5; // opacity of inactive step headings (was 0.18, too faint to read)

/** Pinned on desktop: scrolling walks through each step while a progress rail fills. */
export default function Process() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const steps = gsap.utils.toArray<HTMLElement>(".p-step");
      const heads = steps.map((s) => s.querySelector<HTMLElement>(".p-head")).filter((el): el is HTMLElement => Boolean(el));
      gsap.set(heads, { opacity: DIM });
      gsap.set(heads[0], { opacity: 1 });
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: `+=${steps.length * 45}%`, pin: true, scrub: 0.8 } });
      tl.to(".p-rail", { scaleY: 1, ease: "none", duration: steps.length });
      steps.forEach((s, i) => {
        if (i === 0) return;
        tl.to(heads[i - 1], { opacity: DIM, duration: 0.4 }, i - 0.2).to(heads[i], { opacity: 1, duration: 0.4 }, i - 0.2)
          .fromTo(s.querySelector(".p-body"), { y: 20 }, { y: 0, duration: 0.4 }, i - 0.2);
      });
      tl.to(".p-glow", { yPercent: 300, ease: "none", duration: steps.length }, 0);
    });
    mm.add("(max-width: 1023px)", () => {
      gsap.utils.toArray<HTMLElement>(".p-step").forEach((s) => gsap.from(s, { opacity: 0, y: 40, duration: 1, ease: "expo.out", scrollTrigger: { trigger: s, start: "top 85%" } }));
    });
  }, { scope: root });

  return (
    <section id="process" ref={root} className="relative flex items-center overflow-hidden bg-white py-20 lg:min-h-[85svh] lg:py-20">
      <div className="p-glow pointer-events-none absolute -top-40 right-[10%] h-[380px] w-[380px] rounded-full bg-blush/60 blur-[120px]" />
      <div className="mx-auto grid w-full max-w-[1400px] gap-14 px-5 sm:px-10 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="h-display text-[clamp(36px,4.6vw,68px)]">
            <SplitReveal text="From spark" />
            <SplitReveal className="text-wine" text="to scale." delay={0.15} />
          </h2>
          <p className="mt-6 max-w-[380px] text-[16px] leading-snug text-muted">Four focused stages, a live demo every week and zero black boxes. You always know what&apos;s shipping and why.</p>
          <Link href="/contact" className="mt-8 inline-block rounded-full bg-wine px-7 py-3.5 text-[15px] font-medium text-white transition-opacity hover:opacity-90">
            Book a free strategy call
          </Link>
        </div>
        <div className="relative pl-8 sm:pl-10">
          <span className="absolute left-0 top-2 h-[calc(100%-16px)] w-px bg-ink/10" />
          <span className="p-rail absolute left-0 top-2 h-[calc(100%-16px)] w-px origin-top scale-y-0 bg-gradient-to-b from-[#ff8a3d] to-wine max-lg:scale-y-100" />
          <ol className="space-y-9 sm:space-y-12">
            {process.map((p) => (
              <li key={p.step} className="p-step relative">
                <span className="absolute -left-[37px] top-3 sm:-left-[45px] h-2.5 w-2.5 rounded-full border-2 border-white bg-wine shadow-[0_0_0_4px_rgba(163,40,94,.15)]" />
                <h3 className="p-head text-[clamp(30px,3.4vw,48px)] tracking-tight">{p.step}</h3>
                <p className="mt-1 text-[13px] font-medium text-wine">{p.time} · {p.deliverable}</p>
                <p className="p-body mt-2 max-w-[460px] text-[16px] leading-snug text-muted">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}