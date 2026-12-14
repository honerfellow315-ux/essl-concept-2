import { motion } from "framer-motion";
import { CalendarClock, FileClock, MessageSquare, Nfc, PhoneCall, UserCheck, type LucideIcon } from "lucide-react";
import orbit from "@/assets/essl-orbit.png";
import { Eyebrow, Reveal } from "./Reveal";

const feats: { icon: LucideIcon; t: string; d: string; c: string }[] = [
  { icon: CalendarClock, t: "Staff Schedule", d: "Quickly check which security personnel are assigned to your site at any time.", c: "text-cyan" },
  { icon: PhoneCall, t: "Access Call Records", d: "Review all staff check calls to ensure proper monitoring and accountability across your site.", c: "text-lime" },
  { icon: MessageSquare, t: "Direct Messaging", d: "Stay connected with on-site staff, managers, or admin for instant communication.", c: "text-violet" },
  { icon: UserCheck, t: "Monitor Staff Book-On/Off", d: "Verify staff attendance with accurate timestamps and selfie confirmation.", c: "text-magenta" },
  { icon: Nfc, t: "NFC Patrol Logs", d: "Track patrols with detailed NFC scans showing time, date, and location.", c: "text-electric" },
  { icon: FileClock, t: "View Timesheets", d: "Access staff timesheets anytime, including hours worked and completed shifts.", c: "text-cyan" },
];

function Phone({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      <div className="float-y rounded-[2.4rem] border border-white/25 bg-[#0a1230] p-2 shadow-[0_30px_80px_-20px_rgba(8,127,229,.7)]" style={{ animationDelay: `${delay * 4}s` }}>
        <div className="relative h-[430px] w-[210px] overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#101b3d] to-[#050810] p-4">
          <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-white/20" />
          {children}
        </div>
      </div>
    </motion.div>
  );
}

const Row = ({ a, b, c }: { a: string; b: string; c: string }) => (
  <div className="mb-2 flex items-center justify-between rounded-xl bg-white/[.06] px-3 py-2.5 text-[11px]">
    <span><b className="block text-ice">{a}</b><span className="text-ice/50">{b}</span></span>
    <span className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${c}`}>{a.length % 2 ? "On site" : "Booked on"}</span>
  </div>
);

export function ClientApp() {
  return (
    <section id="innovation" className="relative overflow-hidden bg-gradient-to-b from-[#050810] via-[#101b3d] to-[#050810] py-24 sm:py-32">
      <div className="absolute left-1/2 top-40 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-electric/25 blur-[160px]" />
      <img src={orbit} alt="" aria-hidden className="pointer-events-none absolute -right-40 top-20 w-[620px] opacity-[.12]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal><Eyebrow>Technology</Eyebrow></Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
              Complete Site Control with the <span className="orbit-text">ESSL Client App.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 text-lg text-ice/70">
              Stay informed, connected, and in control of your security operations anytime, anywhere. The ESSL Client
              App is built to provide transparency, efficiency, and real-time access to essential site activities, all
              from your fingertips.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid items-center gap-8 lg:grid-cols-[1fr_auto_1fr]">
          <div className="grid gap-4">{feats.slice(0, 3).map((f, i) => <Feat key={f.t} f={f} i={i} side="l" />)}</div>

          <div className="relative flex items-center justify-center py-6">
            <div className="absolute inset-0 m-auto h-80 w-80 rounded-full bg-violet/30 blur-[90px]" />
            <Phone className="relative -mr-10 hidden -rotate-6 scale-90 sm:block" delay={0.2}>
              <p className="text-xs font-semibold text-cyan">Call Records</p>
              <Row a="Check call 22:00" b="Gate A" c="bg-lime/20 text-lime" />
              <Row a="Check call 00:00" b="Reception" c="bg-lime/20 text-lime" />
              <Row a="Check call 02:00" b="Car park" c="bg-lime/20 text-lime" />
            </Phone>
            <Phone className="relative z-10" delay={0}>
              <div className="flex items-center justify-between"><p className="font-heading text-sm font-bold">Site Overview</p><span className="h-2 w-2 rounded-full bg-lime" /></div>
              <p className="mb-3 text-[10px] text-ice/50">Demo data, illustrative only</p>
              <div className="mb-3 grid grid-cols-2 gap-2 text-center">
                <div className="rounded-xl bg-gradient-to-br from-electric/40 to-violet/30 p-3"><b className="font-heading text-xl">4</b><span className="block text-[9px] text-ice/70">Officers on site</span></div>
                <div className="rounded-xl bg-gradient-to-br from-lime/30 to-cyan/20 p-3"><b className="font-heading text-xl">12</b><span className="block text-[9px] text-ice/70">NFC scans</span></div>
              </div>
              <Row a="Demo Officer A" b="06:00 – 18:00" c="bg-cyan/20 text-cyan" />
              <Row a="Demo Officer B" b="18:00 – 06:00" c="bg-violet/25 text-violet" />
              <Row a="Demo Officer C" b="Mobile patrol" c="bg-lime/20 text-lime" />
            </Phone>
            <Phone className="relative -ml-10 hidden rotate-6 scale-90 sm:block" delay={0.4}>
              <p className="text-xs font-semibold text-magenta">Patrol Log</p>
              <Row a="Tag 01" b="Main entrance" c="bg-cyan/20 text-cyan" />
              <Row a="Tag 02" b="Loading bay" c="bg-cyan/20 text-cyan" />
              <Row a="Tag 03" b="Roof access" c="bg-cyan/20 text-cyan" />
            </Phone>
          </div>

          <div className="grid gap-4">{feats.slice(3).map((f, i) => <Feat key={f.t} f={f} i={i} side="r" />)}</div>
        </div>
        <p className="mt-10 text-center text-xs text-ice/40">Mockups use illustrative demo data. Not a working application.</p>
      </div>
    </section>
  );
}

function Feat({ f, i, side }: { f: (typeof feats)[number]; i: number; side: "l" | "r" }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: side === "l" ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="glass group flex gap-4 rounded-2xl p-5 transition-transform duration-500 hover:-translate-y-1"
    >
      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 ring-1 ring-white/25 transition group-hover:rotate-6 ${f.c}`}><f.icon size={22} strokeWidth={1.75} /></span>
      <div><h3 className="font-heading text-base font-bold">{f.t}</h3><p className="mt-1 text-sm leading-relaxed text-ice/65">{f.d}</p></div>
    </motion.div>
  );
}
