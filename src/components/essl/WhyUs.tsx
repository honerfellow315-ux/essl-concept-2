import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { CalendarCheck, Globe2, Headset, Smartphone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Eyebrow, Reveal } from "./Reveal";

function Counter({ to, suffix = "+" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 2, ease: "easeOut", onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return <span ref={ref}>{v}{suffix}</span>;
}

const feats = [
  { icon: CalendarCheck, t: "Founded in 2003", d: "Professional security experience and established operations.", c: "text-cyan", span: "lg:col-span-2", g: "from-electric/25" },
  { icon: Globe2, t: "Nationwide Coverage", d: "Serving London, Leeds and multiple locations across the UK.", c: "text-lime", span: "", g: "from-lime/20" },
  { icon: Headset, t: "24/7 Support", d: "Operational support around the clock.", c: "text-violet", span: "", g: "from-violet/25" },
  { icon: Smartphone, t: "Client Application", d: "Digital access to important site and staff information.", c: "text-magenta", span: "lg:col-span-2", g: "from-magenta/20" },
];

export function WhyUs() {
  return (
    <section id="people" className="relative overflow-hidden bg-[#050810] py-24 sm:py-32">
      <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan/50 to-transparent" />
      <div className="absolute left-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-violet/20 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal><Eyebrow>Why Choose ESSL</Eyebrow></Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">Why Choose <span className="orbit-text">Us?</span></h2>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-4">
          {feats.map((f, i) => (
            <motion.div
              key={f.t}
              initial={{ opacity: 0, y: 40, rotateX: 12 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`glass glass-shine group relative overflow-hidden rounded-3xl p-7 transition-transform duration-500 hover:-translate-y-2 ${f.span}`}
            >
              <div className={`absolute -right-10 -top-10 h-44 w-44 rounded-full bg-gradient-to-br ${f.g} to-transparent blur-2xl transition-transform duration-700 group-hover:scale-150`} />
              <span className={`relative grid h-14 w-14 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/25 transition group-hover:rotate-6 group-hover:scale-110 ${f.c}`}>
                <f.icon size={26} strokeWidth={1.75} />
              </span>
              <h3 className="relative mt-10 font-heading text-xl font-bold">{f.t}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-ice/65">{f.d}</p>
            </motion.div>
          ))}

          {[{ l: "Professional Team", c: "from-cyan to-electric" }, { l: "Project Complete", c: "from-lime to-cyan" }].map((k, i) => (
            <Reveal key={k.l} delay={0.2 + i * 0.12} className="lg:col-span-2">
              <div className="glass relative flex h-full min-h-[200px] flex-col justify-end overflow-hidden rounded-3xl p-8">
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${k.c}`} />
                <p className={`font-heading text-7xl font-extrabold tracking-tight bg-gradient-to-r ${k.c} bg-clip-text text-transparent sm:text-8xl`}>
                  <Counter to={250} />
                </p>
                <p className="mt-2 text-sm font-semibold uppercase tracking-[0.25em] text-ice/70">{k.l}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
