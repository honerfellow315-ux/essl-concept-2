import { motion } from "framer-motion";
import { ArrowRight, Building2, CalendarDays, HardHat, Home, ShoppingBag, UtensilsCrossed, type LucideIcon } from "lucide-react";
import news from "@/assets/news-patrol.jpg";
import commercial from "@/assets/industry-commercial.jpg";
import construction from "@/assets/industry-construction.jpg";
import events from "@/assets/industry-events.jpg";
import retail from "@/assets/industry-retail.jpg";
import residential from "@/assets/industry-residential.jpg";
import hospitality from "@/assets/service-door-supervisor.jpg";
import { Eyebrow, Reveal } from "./Reveal";

export function News() {
  return (
    <section className="relative overflow-hidden bg-[#050810] py-24 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal><Eyebrow>Latest</Eyebrow></Reveal>
        <Reveal delay={0.08}><h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">News &amp; <span className="orbit-text">Insights.</span></h2></Reveal>
        <Reveal delay={0.16} className="mt-10">
          <article className="glass group grid overflow-hidden rounded-[28px] md:grid-cols-2">
            <div className="relative min-h-[300px] overflow-hidden">
              <img src={news} alt="Security patrol" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#050810]/60 to-electric/20" />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan">August 18, 2025</p>
              <h3 className="mt-4 font-heading text-2xl font-bold leading-tight sm:text-3xl">Choosing the right security approach: Mobile Patrols VS Static Approach</h3>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ice">Read More <ArrowRight size={16} className="transition-transform group-hover:translate-x-2" /></span>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

const inds: { t: string; icon: LucideIcon; img: string; cls: string }[] = [
  { t: "Commercial Properties", icon: Building2, img: commercial, cls: "md:col-span-2" },
  { t: "Construction Sites", icon: HardHat, img: construction, cls: "" },
  { t: "Events & Venues", icon: CalendarDays, img: events, cls: "" },
  { t: "Retail", icon: ShoppingBag, img: retail, cls: "" },
  { t: "Residential", icon: Home, img: residential, cls: "" },
  { t: "Hospitality", icon: UtensilsCrossed, img: hospitality, cls: "md:col-span-2" },
];

export function Industries() {
  return (
    <section className="relative overflow-hidden bg-[#050810] py-24 sm:py-28">
      <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-magenta/15 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal><Eyebrow>Industries We Protect</Eyebrow></Reveal>
        <Reveal delay={0.08}><h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">Every Sector. <span className="orbit-text">One Standard.</span></h2></Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {inds.map((x, i) => (
            <motion.a
              key={x.t}
              href="#contact"
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: (i % 4) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative block h-72 overflow-hidden rounded-3xl ${x.cls}`}
            >
              <img src={x.img} alt={x.t} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050810] via-[#050810]/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-br from-electric/25 to-violet/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="glass absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl bg-[#050810]/45 p-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-cyan ring-1 ring-white/25"><x.icon size={20} strokeWidth={1.75} /></span>
                  <div>
                    <h3 className="font-heading text-base font-bold">{x.t}</h3>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan/80">Learn More</span>
                  </div>
                </div>
                <ArrowRight size={18} className="text-cyan transition-transform duration-500 group-hover:translate-x-2" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
