import { motion } from "framer-motion";
import { BadgeCheck, HardHat, HeartHandshake, Lock, ShieldCheck } from "lucide-react";
import { Eyebrow, Reveal } from "./Reveal";

const items = [
  { icon: ShieldCheck, label: "SIA Approved Contractor Scheme", c: "text-lime" },
  { icon: BadgeCheck, label: "ISO 9001", c: "text-cyan" },
  { icon: HardHat, label: "SafeContractor", c: "text-electric" },
  { icon: Lock, label: "ICO Registration", c: "text-violet" },
  { icon: HeartHandshake, label: "Social Value Certificate", c: "text-magenta" },
];

export function Trust() {
  return (
    <section className="relative overflow-hidden bg-[#050810] py-24">
      <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan/60 to-transparent" />
      <div className="absolute left-1/2 top-1/2 -z-0 h-80 w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-navy/70 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="text-center">
          <Eyebrow>Accreditations</Eyebrow>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
            Trusted Standards. <span className="orbit-text">Professional Protection.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {items.map((it, i) => (
            <motion.div
              key={it.label}
              initial={{ opacity: 0, y: 36, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className={`glass group flex h-40 flex-col items-center justify-center gap-4 rounded-2xl px-4 text-center ${
                i === 4 ? "col-span-2 md:col-span-1" : ""
              }`}
            >
              <span className={`grid h-12 w-12 place-items-center rounded-xl bg-white/10 ring-1 ring-white/20 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 ${it.c}`}>
                <it.icon size={24} strokeWidth={1.75} />
              </span>
              <span className="font-heading text-sm font-semibold leading-snug text-ice/90">{it.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
