import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Mail, Phone, Plus, Quote } from "lucide-react";
import { useState } from "react";
import orbit from "@/assets/essl-orbit.png";
import { Eyebrow, Reveal } from "./Reveal";

export function ClientConfidence() {
  return (
    <section className="bg-[#050810] py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal className="text-center"><Eyebrow>Client Experience</Eyebrow></Reveal>
        <Reveal delay={0.1}>
          <div className="glass relative mt-8 overflow-hidden rounded-[28px] p-8 text-center sm:p-12">
            <Quote className="mx-auto text-cyan" size={36} strokeWidth={1.5} />
            <p className="mt-5 font-heading text-xl font-semibold leading-relaxed text-ice/90 sm:text-2xl">
              Client testimonial placeholder: genuine client feedback will be featured here once supplied by ESSL.
            </p>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.25em] text-ice/40">Design placeholder, not a real review</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[#050810] py-28 sm:py-36">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(8,127,229,.45),transparent_55%),radial-gradient(ellipse_at_75%_60%,rgba(129,59,234,.4),transparent_55%)]" />
      <motion.img src={orbit} alt="" aria-hidden animate={{ rotate: 360 }} transition={{ duration: 120, repeat: Infinity, ease: "linear" }} className="pointer-events-none absolute left-1/2 top-1/2 w-[900px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[.13]" />
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal>
          <div className="glass glass-shine rounded-[36px] bg-[#050810]/40 p-8 text-center sm:p-16">
            <h2 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">Your Security. <span className="orbit-text">Our Commitment.</span></h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-ice/70">Discover how ESSL can safeguard and streamline your business.</p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <a href="mailto:info@esslondon.co.uk?subject=Quote%20Request" className="btn-orbit group inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold text-white">Quote Now <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></a>
              <a href="tel:03333050012" className="glass inline-flex items-center rounded-full px-8 py-4 text-sm font-semibold hover:bg-white/10">Contact Our Team</a>
            </div>
            <div className="mt-9 flex flex-wrap justify-center gap-x-10 gap-y-3 text-sm text-ice/80">
              <a href="tel:03333050012" className="inline-flex items-center gap-2 hover:text-cyan"><Phone size={16} className="text-cyan" /> 0333 3050012</a>
              <a href="mailto:info@esslondon.co.uk" className="inline-flex items-center gap-2 hover:text-cyan"><Mail size={16} className="text-cyan" /> info@esslondon.co.uk</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const faqs = [
  ["What security services does ESSL provide?", "ESSL provides manned guarding, construction site and building security, event security, door supervisors, facilities maintenance, retail security and mobile patrols."],
  ["Where does ESSL operate?", "ESSL operates across London and beyond, including Leeds, Bradford, Darlington, Newcastle, Middlesbrough, Hull, York and more."],
  ["Are ESSL security officers SIA licensed?", "ESSL is part of the SIA Approved Contractor Scheme and provides SIA-approved officers, with fully insured and vetted staff."],
  ["Does ESSL provide 24/7 support?", "Yes. ESSL offers operational support around the clock and you can call directly 24/7 on 0333 3050977."],
  ["How can I request a quotation?", "Use the Quote Now button, email info@esslondon.co.uk or call 0333 3050012 and the team will discuss your requirements."],
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-[#050810] py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal className="text-center"><Eyebrow>FAQ</Eyebrow><h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Frequently Asked <span className="orbit-text">Questions</span></h2></Reveal>
        <div className="mt-10 grid gap-3">
          {faqs.map(([q, a], i) => (
            <Reveal key={q} delay={i * 0.06}>
              <div className="glass rounded-2xl">
                <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-heading font-semibold">
                  {q}
                  <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-cyan"><Plus size={18} /></motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <p className="px-6 pb-6 leading-relaxed text-ice/70">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
