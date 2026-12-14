import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Cpu, Headset, ShieldCheck } from "lucide-react";
import { useRef } from "react";
import hero from "@/assets/essl-hero.jpg";
import { VaultScene } from "./VaultScene";

const ease = [0.22, 1, 0.36, 1] as const;

function Orbits() {
  return (
    <svg
      viewBox="0 0 800 800"
      className="pointer-events-none absolute -right-40 top-1/2 h-[820px] w-[820px] -translate-y-1/2 opacity-70 mix-blend-screen max-lg:opacity-40"
      aria-hidden
    >
      <defs>
        <linearGradient id="o1" x1="0" x2="1">
          <stop offset="0" stopColor="#21C7E9" stopOpacity="0" />
          <stop offset=".5" stopColor="#087FE5" />
          <stop offset="1" stopColor="#813BEA" />
        </linearGradient>
        <linearGradient id="o2" x1="1" x2="0">
          <stop offset="0" stopColor="#78D52C" stopOpacity="0" />
          <stop offset=".5" stopColor="#21C7E9" />
          <stop offset="1" stopColor="#D02FE5" stopOpacity=".6" />
        </linearGradient>
        <filter id="blur"><feGaussianBlur stdDeviation="3" /></filter>
      </defs>
      <motion.g
        style={{ originX: "400px", originY: "400px" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <ellipse cx="400" cy="400" rx="330" ry="130" transform="rotate(-28 400 400)" fill="none" stroke="url(#o1)" strokeWidth="3" />
        <ellipse cx="400" cy="400" rx="330" ry="130" transform="rotate(-28 400 400)" fill="none" stroke="url(#o1)" strokeWidth="10" filter="url(#blur)" opacity=".5" />
      </motion.g>
      <motion.g
        style={{ originX: "400px", originY: "400px" }}
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
      >
        <ellipse cx="400" cy="400" rx="340" ry="150" transform="rotate(32 400 400)" fill="none" stroke="url(#o2)" strokeWidth="3" />
        <ellipse cx="400" cy="400" rx="340" ry="150" transform="rotate(32 400 400)" fill="none" stroke="url(#o2)" strokeWidth="10" filter="url(#blur)" opacity=".5" />
      </motion.g>
    </svg>
  );
}

const panels = [
  { icon: ShieldCheck, title: "SIA Approved", sub: "Contractor Scheme", cls: "right-[4%] top-[22%]", c: "text-lime", delay: 1.0 },
  { icon: Headset, title: "24/7 Operational", sub: "Support, always on", cls: "right-[22%] top-[52%]", c: "text-cyan", delay: 1.15 },
  { icon: Cpu, title: "Technology-Enabled", sub: "Modern operations", cls: "right-[3%] top-[72%]", c: "text-violet", delay: 1.3 },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "22%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-12%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const line = (t: string, i: number) => (
    <span className="block overflow-hidden pb-2">
      <motion.span
        className="block"
        initial={reduce ? false : { y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay: 0.35 + i * 0.15, ease }}
      >
        {t}
      </motion.span>
    </span>
  );

  return (
    <div id="home">
    <section ref={ref} className="relative isolate min-h-screen overflow-hidden bg-[#050810] pt-32 grain">
      <motion.img
        src={hero}
        alt="ESSL security officer outside a modern London commercial building"
        style={{ y: imgY }}
        initial={reduce ? false : { scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease }}
        className="absolute inset-0 -z-30 h-[120%] w-full object-cover"
      />
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-[#050810] via-[#050810]/85 to-[#101b3d]/40" />
      <div className="absolute inset-0 -z-20 bg-gradient-to-t from-[#050810] via-transparent to-[#050810]/60" />
      <div className="absolute -left-40 top-1/4 -z-10 h-[520px] w-[520px] rounded-full bg-electric/25 blur-[140px]" />
      <div className="absolute bottom-0 right-1/4 -z-10 h-[420px] w-[420px] rounded-full bg-violet/20 blur-[140px]" />
      <Orbits />

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative mx-auto flex min-h-[calc(100vh-8rem)] max-w-7xl flex-col justify-center px-4 pb-32 sm:px-6"
      >
        <motion.p
          initial={reduce ? false : { opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass inline-flex w-fit items-center gap-3 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-ice/90"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-lime shadow-[0_0_10px_#78d52c]" />
          European Security Services | Est. 2003
        </motion.p>

        <h1 className="mt-7 max-w-4xl text-[clamp(2.6rem,7.4vw,6.4rem)] font-extrabold leading-[0.98] tracking-tight">
          {line("Security Evolved.", 0)}
          <span className="orbit-text">{line("Protection Redefined.", 1)}</span>
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-6 font-heading text-lg font-semibold text-cyan sm:text-xl"
        >
          Advanced Security Solutions for Every Space.
        </motion.p>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.95 }}
          className="mt-4 max-w-xl text-base leading-relaxed text-ice/70 sm:text-lg"
        >
          Providing trusted professional security services from London to Leeds and across the United
          Kingdom, combining experienced personnel with modern operational technology.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-9 flex flex-wrap gap-4"
        >
          <a href="#services" className="btn-orbit group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition hover:brightness-110">
            Explore Our Services
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#contact" className="glass inline-flex items-center rounded-full px-7 py-3.5 text-sm font-semibold text-ice transition hover:bg-white/10">
            Request a Free Quote
          </a>
        </motion.div>

        {/* floating glass panels: desktop */}
        {panels.map((p) => (
          <motion.div
            key={p.title}
            initial={reduce ? false : { opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: p.delay, ease }}
            className={`absolute hidden xl:block ${p.cls}`}
          >
            <div className="glass glass-shine float-y flex items-center gap-4 rounded-2xl px-5 py-4" style={{ animationDelay: `${p.delay}s` }}>
              <span className={`grid h-11 w-11 place-items-center rounded-xl bg-white/10 ring-1 ring-white/20 ${p.c}`}>
                <p.icon size={22} strokeWidth={1.75} />
              </span>
              <span>
                <span className="block font-heading text-sm font-semibold">{p.title}</span>
                <span className="block text-xs text-ice/60">{p.sub}</span>
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* floating panels: mobile/tablet strip */}
      <div className="relative mx-auto -mt-20 grid max-w-7xl gap-3 px-4 pb-16 sm:grid-cols-3 sm:px-6 xl:hidden">
        {panels.map((p, i) => (
          <motion.div
            key={p.title}
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 + i * 0.12, duration: 0.8, ease }}
            className="glass flex items-center gap-3 rounded-2xl px-4 py-3.5"
          >
            <span className={`grid h-10 w-10 place-items-center rounded-xl bg-white/10 ring-1 ring-white/20 ${p.c}`}>
              <p.icon size={20} strokeWidth={1.75} />
            </span>
            <span>
              <span className="block font-heading text-sm font-semibold">{p.title}</span>
              <span className="block text-xs text-ice/60">{p.sub}</span>
            </span>
          </motion.div>
        ))}
      </div>

      <a
        href="#legacy"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-ice/60 transition hover:text-cyan lg:flex"
      >
        Scroll to unlock the legacy
        <span className="h-10 w-px bg-gradient-to-b from-cyan to-transparent" />
      </a>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050810] to-transparent" />
    </section>
    <VaultScene />
    </div>
  );
}
