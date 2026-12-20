// "use client";
// import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
// import { useState } from "react";
// import { contact } from "@/lib/content";
// import { Arrow, ease, Magnetic, SplitReveal } from "./ui";

// const kinds = ["Website", "Mobile app", "UI/UX", "Marketing & SEO", "AI & automation", "Other"];

// export default function Contact() {
//   const [pick, setPick] = useState<string[]>(["Website"]);
//   const mx = useMotionValue(50), my = useMotionValue(50);
//   const bg = useMotionTemplate`radial-gradient(600px circle at ${mx}% ${my}%, rgba(255,138,61,.28), transparent 60%), radial-gradient(700px circle at 100% 100%, rgba(192,69,122,.45), transparent 60%), #0d090b`;

//   // No backend yet: opens the visitor's mail app with a pre-filled brief.
//   const submit = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     const f = new FormData(e.currentTarget);
//     const body = `Name: ${f.get("name")}\nEmail: ${f.get("email")}\nInterested in: ${pick.join(", ")}\n\n${f.get("msg")}`;
//     window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent("New project enquiry")}&body=${encodeURIComponent(body)}`;
//   };

//   const field = "w-full border-b border-white/15 bg-transparent py-3 text-[16px] text-white placeholder-white/35 outline-none transition-colors focus:border-blush";
//   return (
//     <section id="contact" className="px-3 pb-3 sm:px-5 sm:pb-5">
//       <motion.div style={{ background: bg }} onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set(((e.clientX - r.left) / r.width) * 100); my.set(((e.clientY - r.top) / r.height) * 100); }}
//         initial={{ opacity: 0, y: 80, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1.2, ease }}
//         className="grain relative overflow-hidden rounded-[24px] px-5 py-16 text-white sm:rounded-[32px] sm:px-14 sm:py-28">
//         <div className="mx-auto grid max-w-[1300px] gap-12 sm:gap-16 lg:grid-cols-2">
//           <div>
//             <h2 className="h-display text-[clamp(38px,5.6vw,84px)]">
//               <SplitReveal text="Got a big idea?" />
//               <SplitReveal wordClass="bg-gradient-to-r from-[#ff9a5a] to-blush bg-clip-text text-transparent" text="Let’s make it unmissable." delay={0.15} />
//             </h2>
//             <p className="mt-6 max-w-[380px] text-[16px] leading-snug text-white/60">Tell us what you&apos;re building. We&apos;ll come back with a clear plan, a timeline and an honest estimate. The first call is free.</p>
//             <div className="mt-10 space-y-1 text-[15px] text-white/80">
//               <a href={`mailto:${contact.email}`} className="block hover:text-blush">{contact.email}</a>
//               <a href={contact.site} className="block hover:text-blush">tecnofyre.com</a>
//             </div>
//           </div>
//           <form onSubmit={submit} className="space-y-8">
//             <div className="flex flex-wrap gap-2">
//               {kinds.map((k) => {
//                 const on = pick.includes(k);
//                 return (
//                   <button type="button" key={k} onClick={() => setPick((p) => (on ? p.filter((x) => x !== k) : [...p, k]))} aria-pressed={on}
//                     className={`rounded-full border px-4 py-2.5 text-[13px] transition-all duration-300 ${on ? "border-blush bg-blush text-ink" : "border-white/20 hover:border-white/50"}`}>{k}</button>
//                 );
//               })}
//             </div>
//             <input required name="name" placeholder="Your name" className={field} autoComplete="name" />
//             <input required type="email" name="email" placeholder="Email address" className={field} autoComplete="email" />
//             <textarea name="msg" rows={3} placeholder="Tell us about your project" className={`${field} resize-none`} />
//             <Magnetic strength={0.2}>
//               <button type="submit" className="group inline-flex items-center gap-3 rounded-full bg-blush py-4 pl-8 pr-4 text-[15px] font-medium text-ink transition-colors duration-500 hover:bg-flame">
//                 Start my project <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:rotate-[-45deg]"><Arrow /></span>
//               </button>
//             </Magnetic>
//           </form>
//         </div>
//       </motion.div>
//     </section>
//   );
// }


"use client";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { useState } from "react";
import { contact } from "@/lib/content";
import { Arrow, ease, Magnetic, SplitReveal } from "./ui";

const kinds = ["Website", "Mobile app", "UI/UX", "Marketing & SEO", "AI & automation", "Other"];
const budgets = ["Not sure yet", "Under $1,000", "$1,000 – $5,000", "$5,000 – $15,000", "$15,000+"];

export default function Contact() {
  const [pick, setPick] = useState<string[]>(["Website"]);
  const [sent, setSent] = useState(false);
  const mx = useMotionValue(50), my = useMotionValue(50);
  const bg = useMotionTemplate`radial-gradient(600px circle at ${mx}% ${my}%, rgba(255,138,61,.28), transparent 60%), radial-gradient(700px circle at 100% 100%, rgba(192,69,122,.45), transparent 60%), #0d090b`;

  // No backend yet: opens the visitor's mail app with a pre-filled brief.
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `Name: ${f.get("name")}\nEmail: ${f.get("email")}\nPhone / WhatsApp: ${f.get("phone") || "not given"}\nBudget: ${f.get("budget")}\nInterested in: ${pick.join(", ")}\n\n${f.get("msg")}`;
    setSent(true);
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent("New project enquiry")}&body=${encodeURIComponent(body)}`;
  };

  const socials = ([["LinkedIn", contact.linkedin], ["Instagram", contact.instagram], ["Facebook", contact.facebook]] as const)
    .filter(([, href]) => href) as unknown as [string, string][];

  const field = "w-full border-b border-white/30 bg-transparent py-3.5 text-[17px] text-white placeholder-white/60 outline-none transition-colors focus:border-blush";
  const link = "block hover:text-blush";
  return (
    <section id="contact" className="px-3 pb-3 sm:px-5 sm:pb-5">
      <motion.div style={{ background: bg }} onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set(((e.clientX - r.left) / r.width) * 100); my.set(((e.clientY - r.top) / r.height) * 100); }}
        initial={{ opacity: 0, y: 80, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1.2, ease }}
        className="grain relative overflow-hidden rounded-[24px] px-5 py-16 text-white sm:rounded-[32px] sm:px-14 sm:py-28">
        <div className="mx-auto grid max-w-[1300px] gap-12 sm:gap-16 lg:grid-cols-2">
          <div>
            <h2 className="h-display text-[clamp(38px,5.6vw,84px)]">
              <SplitReveal text="Got a big idea?" />
              <SplitReveal wordClass="bg-gradient-to-r from-[#ff9a5a] to-blush bg-clip-text text-transparent" text="Let’s make it unmissable." delay={0.15} />
            </h2>
            <p className="mt-6 max-w-[380px] text-[16px] leading-snug text-white/75">Tell us what you&apos;re building. We&apos;ll come back with a clear plan, a timeline and an honest estimate. The first call is free.</p>
            <div className="mt-10 space-y-2 text-[16px] text-white/90">
              <a href={`mailto:${contact.email}`} className={link}>{contact.email}</a>
              {contact.whatsapp && <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className={link}>WhatsApp us ↗</a>}
              {contact.phone && <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className={link}>{contact.phone}</a>}
              {contact.city && <p className="text-white/75">{contact.city}</p>}
              <a href={contact.site} className={link}>tecnofyre.com</a>
            </div>
            {socials.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-white/75">
                {socials.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="hover:text-blush">{label} ↗</a>)}
              </div>
            )}
          </div>
          <form onSubmit={submit} className="space-y-8">
            <div className="flex flex-wrap gap-2">
              {kinds.map((k) => {
                const on = pick.includes(k);
                return (
                  <button type="button" key={k} onClick={() => setPick((p) => (on ? p.filter((x) => x !== k) : [...p, k]))} aria-pressed={on}
                    className={`rounded-full border px-4 py-2.5 text-[14px] transition-all duration-300 ${on ? "border-blush bg-blush text-ink" : "border-white/30 hover:border-white/60"}`}>{k}</button>
                );
              })}
            </div>
            <input required name="name" placeholder="Your name" aria-label="Your name" className={field} autoComplete="name" />
            <input required type="email" name="email" placeholder="Email address" aria-label="Email address" className={field} autoComplete="email" />
            <input type="tel" name="phone" placeholder="Phone / WhatsApp (optional)" aria-label="Phone or WhatsApp" className={field} autoComplete="tel" />
            <select name="budget" defaultValue={budgets[0]} aria-label="Budget range" className={`${field} appearance-none`}>
              {budgets.map((b) => <option key={b} value={b} className="text-ink">{b}</option>)}
            </select>
            <textarea name="msg" rows={3} placeholder="Tell us about your project" aria-label="Tell us about your project" className={`${field} resize-none`} />
            <Magnetic strength={0.2}>
              <button type="submit" className="group inline-flex items-center gap-3 rounded-full bg-blush py-4 pl-8 pr-4 text-[15px] font-medium text-ink transition-colors duration-500 hover:bg-flame">
                Start my project <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:rotate-[-45deg]"><Arrow /></span>
              </button>
            </Magnetic>
            {sent && <p role="status" className="text-[14px] text-white/80">Opening your email app with your brief. Just press send there and we&apos;ll reply within one business day.</p>}
          </form>
        </div>
      </motion.div>
    </section>
  );
}