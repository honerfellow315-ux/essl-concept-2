import { motion } from "framer-motion";
import { BadgeCheck, Clock, FileText, Radar, ShieldCheck, Zap, type LucideIcon } from "lucide-react";
import { Eyebrow, Reveal } from "./Reveal";

const cities = [
  { n: "London", x: 238, y: 392 }, { n: "Leeds", x: 200, y: 262 }, { n: "Bradford", x: 188, y: 266 },
  { n: "Darlington", x: 206, y: 216 }, { n: "Newcastle", x: 213, y: 190 }, { n: "Middlesbrough", x: 224, y: 212 },
  { n: "Hull", x: 241, y: 266 }, { n: "York", x: 216, y: 254 },
];
const outline = "M120 40 L165 25 L190 55 L180 95 L200 125 L215 170 L230 205 L245 245 L250 275 L235 300 L245 330 L265 365 L270 395 L240 415 L195 420 L150 430 L120 415 L135 395 L165 380 L150 350 L160 320 L150 290 L160 265 L145 240 L155 205 L140 170 L120 130 L135 95 L110 70 Z";

export function Coverage() {
  const london = cities[0]!;
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#050810] to-[#101b3d]/60 py-24 sm:py-32">
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <Reveal><Eyebrow>UK Coverage</Eyebrow></Reveal>
          <Reveal delay={0.08}><h2 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">One Trusted Name <span className="orbit-text">in Security.</span></h2></Reveal>
          <Reveal delay={0.16}><p className="mt-5 text-lg text-ice/70">From London to Leeds, ESSL provides professional security solutions across a wide network of UK locations.</p></Reveal>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {cities.map((c, i) => (
              <Reveal key={c.n} delay={0.2 + i * 0.05}>
                <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium"><span className="h-2 w-2 rounded-full bg-lime shadow-[0_0_10px_#78d52c]" />{c.n}</span>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={0.2}>
          <div className="glass relative mx-auto max-w-md rounded-[32px] p-6">
            <svg viewBox="90 0 200 450" className="h-[520px] w-full">
              <defs>
                <linearGradient id="ukg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#087FE5" stopOpacity=".35" /><stop offset="1" stopColor="#813BEA" stopOpacity=".25" /></linearGradient>
              </defs>
              <path d={outline} fill="url(#ukg)" stroke="#21C7E9" strokeOpacity=".6" strokeWidth="1.2" strokeLinejoin="round" />
              {cities.slice(1).map((c, i) => (
                <motion.path key={c.n} d={`M${london.x} ${london.y} L${c.x} ${c.y}`} stroke="#21C7E9" strokeOpacity=".7" strokeWidth="1" 
                  initial={{ pathLength: 0 } as never} whileInView={{ pathLength: 1 } as never} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.4 + i * 0.12 }} />
              ))}
              {cities.map((c, i) => (
                <g key={c.n}>
                  <circle cx={c.x} cy={c.y} r="9" fill="#78D52C" opacity=".25"><animate attributeName="r" values="4;12;4" dur="2.8s" begin={`${i * 0.3}s`} repeatCount="indefinite" /></circle>
                  <circle cx={c.x} cy={c.y} r="3.2" fill={i === 0 ? "#D02FE5" : "#78D52C"} />
                </g>
              ))}
              {["London", "Leeds", "Newcastle"].map((n) => { const c = cities.find((x) => x.n === n)!; return <text key={n} x={c.x + 9} y={c.y + 4} fontSize="9" fill="#F4F7FF" fontWeight="600">{n}</text>; })}
            </svg>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const checks: { icon: LucideIcon; t: string }[] = [
  { icon: ShieldCheck, t: "Fully Insured & Vetted Staff" },
  { icon: BadgeCheck, t: "SIA-Approved Officers" },
  { icon: Zap, t: "Nationwide Rapid Response" },
  { icon: Radar, t: "Real-Time Reporting & GPS Tracking" },
  { icon: FileText, t: "Bespoke Service Agreements" },
  { icon: Clock, t: "Available 24 Hours" },
];

export function Dependable() {
  return (
    <section className="relative overflow-hidden bg-[#050810] py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal className="text-center"><h2 className="text-4xl font-bold tracking-tight sm:text-6xl">Dependable Solutions. <span className="orbit-text">Complete Confidence.</span></h2></Reveal>
        <div className="glass mt-12 grid gap-x-8 rounded-[28px] p-4 sm:grid-cols-2 sm:p-8">
          {checks.map((c, i) => (
            <motion.div key={c.t} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.09 }}
              className="flex items-center gap-4 border-b border-white/10 py-5 last:border-0 sm:[&:nth-last-child(2)]:border-0">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-electric/40 to-lime/30 ring-1 ring-white/25"><c.icon size={22} strokeWidth={1.75} /></span>
              <span className="font-heading text-base font-semibold">{c.t}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
