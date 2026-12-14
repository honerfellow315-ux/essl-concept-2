import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CalendarCheck, Globe2, Headset, Smartphone, PhoneCall } from "lucide-react";
import { useRef } from "react";
import team from "@/assets/about-team.jpg";
import orbit from "@/assets/essl-orbit.png";
import { Eyebrow, Reveal } from "./Reveal";

const highlights = [
  { icon: CalendarCheck, t: "Founded in 2003", c: "text-cyan" },
  { icon: Globe2, t: "Nationwide Coverage", c: "text-lime" },
  { icon: Headset, t: "24/7 Support", c: "text-violet" },
  { icon: Smartphone, t: "Client Application", c: "text-magenta" },
];

export function About() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const orbitY = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 120, reduce ? 0 : -160]);
  const orbitR = useTransform(scrollYProgress, [0, 1], [-15, 25]);
  const imgY = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 40, reduce ? 0 : -40]);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-[#050810] py-24 sm:py-32">
      <motion.img
        src={orbit}
        alt=""
        aria-hidden
        style={{ y: orbitY, rotate: orbitR }}
        className="pointer-events-none absolute -left-24 top-10 w-[420px] opacity-20 blur-[1px]"
      />
      <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-violet/20 blur-[140px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
        <div className="relative">
          <motion.div
            initial={reduce ? false : { clipPath: "inset(0 100% 0 0 round 28px)" }}
            whileInView={{ clipPath: "inset(0 0% 0 0 round 28px)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.3, ease: [0.77, 0, 0.175, 1] }}
            className="relative aspect-[4/5] overflow-hidden rounded-[28px] ring-1 ring-white/15"
          >
            <motion.img src={team} alt="ESSL security professionals" style={{ y: imgY }} className="absolute inset-0 h-[115%] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050810]/80 via-transparent to-electric/15" />
          </motion.div>

          <Reveal delay={0.5} className="absolute -bottom-8 right-2 sm:-right-6">
            <div className="glass glass-shine float-y flex items-center gap-4 rounded-2xl bg-[#050810]/60 p-5">
              <span className="grid h-12 w-12 place-items-center rounded-xl btn-orbit"><PhoneCall size={22} /></span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan">Call Directly 24/7</p>
                <a href="tel:03333050977" className="font-heading text-xl font-bold hover:text-cyan">0333 3050977</a>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="pt-6 lg:pt-0">
          <Reveal><Eyebrow>About ESSL</Eyebrow></Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Protecting Homes, Businesses <span className="orbit-text">And Peace.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-lg leading-relaxed text-ice/70">
              ESSL is a trusted name in security across London and beyond. With over 30 years of industry
              expertise, we are committed to delivering tailored security solutions not only within London but
              also in surrounding regions including Leeds, Bradford, Darlington, Newcastle, Middlesbrough, Hull,
              York, and more.
            </p>
          </Reveal>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {highlights.map((h, i) => (
              <Reveal key={h.t} delay={0.22 + i * 0.07}>
                <div className="glass group flex items-center gap-3 rounded-2xl px-4 py-4 transition hover:-translate-y-1">
                  <span className={`grid h-10 w-10 place-items-center rounded-xl bg-white/10 ring-1 ring-white/20 transition group-hover:rotate-6 ${h.c}`}>
                    <h.icon size={20} strokeWidth={1.75} />
                  </span>
                  <span className="font-heading text-sm font-semibold">{h.t}</span>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.5}>
            <a href="#people" className="btn-orbit group mt-9 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white">
              More About <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
