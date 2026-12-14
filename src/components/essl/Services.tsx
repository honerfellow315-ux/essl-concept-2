import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, Car, DoorOpen, HardHat, ShieldCheck, ShoppingBag, Wrench, type LucideIcon } from "lucide-react";
import guarding from "@/assets/service-guarding.jpg";
import construction from "@/assets/service-construction.jpg";
import events from "@/assets/service-events.jpg";
import door from "@/assets/service-door-supervisor.jpg";
import facilities from "@/assets/service-facilities.jpg";
import retail from "@/assets/service-retail.jpg";
import patrols from "@/assets/service-patrols.jpg";
import { Eyebrow, Reveal } from "./Reveal";

type S = { n: string; icon: LucideIcon; title: string; desc: string; img: string; span: string; h: string; glow: string };

const services: S[] = [
  { n: "01", icon: ShieldCheck, title: "Manned Guarding", desc: "Trained security officers providing protection for your premises. Ideal for commercial and residential needs.", img: guarding, span: "lg:col-span-7", h: "lg:h-[460px]", glow: "from-electric/40" },
  { n: "02", icon: HardHat, title: "Construction Sites & Buildings", desc: "Protecting valuable equipment, materials, and people across active sites.", img: construction, span: "lg:col-span-5", h: "lg:h-[460px]", glow: "from-lime/30" },
  { n: "03", icon: CalendarDays, title: "Event Security", desc: "Ensuring Safety & Control for Events of All Sizes.", img: events, span: "lg:col-span-4", h: "lg:h-[400px]", glow: "from-violet/40" },
  { n: "04", icon: DoorOpen, title: "Door Supervisor", desc: "Professional door supervisors ensuring safety, access control, and a welcoming environment for your venue.", img: door, span: "lg:col-span-4", h: "lg:h-[400px]", glow: "from-magenta/30" },
  { n: "05", icon: Wrench, title: "Facilities Maintenance", desc: "Reactive and planned maintenance services from certified professionals.", img: facilities, span: "lg:col-span-4", h: "lg:h-[400px]", glow: "from-cyan/35" },
  { n: "06", icon: ShoppingBag, title: "Retail Security", desc: "At ESSL, we understand the fast-paced, high-risk nature of the retail sector.", img: retail, span: "lg:col-span-6", h: "lg:h-[380px]", glow: "from-violet/35" },
  { n: "07", icon: Car, title: "Mobile Patrols", desc: "Consistent patrols—both scheduled and random—ensuring full incident reporting.", img: patrols, span: "lg:col-span-6", h: "lg:h-[380px]", glow: "from-electric/40" },
];

function Card({ s, i }: { s: S; i: number }) {
  const dir = i % 3 === 0 ? { x: -40, y: 30 } : i % 3 === 1 ? { x: 0, y: 50 } : { x: 40, y: 30 };
  return (
    <motion.a
      href="#contact"
      initial={{ opacity: 0, ...dir, scale: 0.96 }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative block min-h-[360px] overflow-hidden rounded-[26px] ${s.span} ${s.h} transition-transform duration-500 hover:-translate-y-2`}
    >
      <img src={s.img} alt={s.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050810] via-[#050810]/55 to-[#050810]/10" />
      <div className={`absolute inset-0 bg-gradient-to-br ${s.glow} to-transparent opacity-40 transition-opacity duration-500 group-hover:opacity-90`} />
      <div className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-[1100ms] group-hover:translate-x-full" />
      <div className="glass pointer-events-none absolute inset-0 rounded-[26px] !bg-none !shadow-none !backdrop-blur-none transition-opacity group-hover:opacity-100" />
      <span className="absolute right-5 top-5 font-heading text-sm font-semibold text-white/50">{s.n}</span>

      <div className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
        <div className="glass rounded-2xl bg-[#050810]/45 p-5">
          <div className="flex items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/10 text-cyan ring-1 ring-white/25 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
              <s.icon size={24} strokeWidth={1.75} />
            </span>
            <div>
              <h3 className="font-heading text-lg font-bold leading-tight sm:text-xl">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ice/70">{s.desc}</p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan opacity-100 transition-all duration-500 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
            Learn More <ArrowRight size={14} className="transition-transform duration-500 group-hover:translate-x-2" />
          </div>
        </div>
      </div>
    </motion.a>
  );
}

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-[#050810] py-24 sm:py-32">
      <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-violet/60 to-transparent" />
      <div className="absolute -right-32 top-40 h-[500px] w-[500px] rounded-full bg-electric/15 blur-[150px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal><Eyebrow>Services We Offer</Eyebrow></Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
              Complete Protection. <span className="orbit-text">Designed Around You.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 text-lg text-ice/65">Professional security and support solutions for businesses, properties and people.</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          {services.map((s, i) => <Card key={s.n} s={s} i={i} />)}
        </div>

        <Reveal className="mt-12 text-center">
          <a href="#contact" className="glass group inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold hover:bg-white/10">
            Explore More <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
