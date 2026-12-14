import {
  cubicBezier,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, BadgeCheck, CalendarCheck, MapPin } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import hero from "@/assets/essl-hero.jpg";
import orbit from "@/assets/essl-orbit.png";

/** Confirmed founding year. Elapsed years are always derived from this value. */
export const FOUNDED_YEAR = 2003;

const ease = [0.22, 1, 0.36, 1] as const;
const dialEase = cubicBezier(0.5, 0, 0.2, 1);

const chips = [
  { icon: CalendarCheck, title: "Established 2003", text: "A company identity rooted in an established history.", c: "text-cyan" },
  { icon: BadgeCheck, title: "Professional Standards", text: "SIA Approved Contractor Scheme.", c: "text-lime" },
  { icon: MapPin, title: "UK-Wide Presence", text: "From London to Leeds, Bradford, Darlington, Newcastle, Middlesbrough, Hull and York.", c: "text-violet" },
];

function useDesktop() {
  const [desktop, setDesktop] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return desktop;
}

export function VaultScene() {
  const reduce = useReducedMotion();
  const desktop = useDesktop();
  const trackRef = useRef<HTMLDivElement>(null);

  const currentYear = Math.max(new Date().getFullYear(), FOUNDED_YEAR + 1);
  const span = currentYear - FOUNDED_YEAR;
  const step = 360 / (span + 1);
  const thetaNow = span * step;

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const still = useMotionValue(1);
  const p = reduce ? still : scrollYProgress;

  // Dial turns back in time: pointer starts on the current year and stops on 2003.
  const rotate = useTransform(p, [0.04, 0.58], [-thetaNow, 0], { ease: dialEase });
  const orbitSpin = useTransform(p, [0, 1], [0, 220]);
  const bgScale = useTransform(p, [0, 1], [1.08, 1.22]);
  const bgY = useTransform(p, [0, 1], ["0%", "-6%"]);
  const lockGlow = useTransform(p, [0.54, 0.6, 0.78], [0, 1, 0.55]);
  const dialScale = useTransform(p, [0.62, 0.86], [1, desktop ? 0.66 : 0.5]);
  const dialX = useTransform(p, [0.62, 0.86], ["0vw", desktop ? "25vw" : "0vw"]);
  const dialY = useTransform(p, [0.62, 0.86], ["0svh", desktop ? "0svh" : "-21svh"]);
  const copyOpacity = useTransform(p, [0.66, 0.84], [0, 1]);
  const copyY = useTransform(p, [0.66, 0.84], [48, 0]);
  const cueOpacity = useTransform(p, [0, 0.08], [1, 0]);

  const [year, setYear] = useState(reduce ? FOUNDED_YEAR : currentYear);
  useMotionValueEvent(rotate, "change", (r) => {
    const idx = Math.min(span, Math.max(0, Math.round(-r / step)));
    setYear(FOUNDED_YEAR + idx);
  });
  useEffect(() => {
    const idx = Math.min(span, Math.max(0, Math.round(-rotate.get() / step)));
    setYear(FOUNDED_YEAR + idx);
  }, [rotate, span, step]);

  const unlocked = year === FOUNDED_YEAR;

  const ticks = useMemo(
    () =>
      Array.from({ length: (span + 1) * 5 }, (_, i) => ({
        a: (i * step) / 5,
        major: i % 5 === 0,
      })),
    [span, step],
  );
  const labels = useMemo(
    () => Array.from({ length: span + 1 }, (_, i) => ({ y: FOUNDED_YEAR + i, a: i * step })),
    [span, step],
  );

  return (
    <div ref={trackRef} id="legacy" className={`relative ${reduce ? "" : "h-[380vh]"}`}>
      <div
        className={`${reduce ? "relative min-h-screen" : "sticky top-0 h-[100svh]"} overflow-hidden bg-[#050810]`}
      >
        {/* continuous hero imagery, deepened */}
        <motion.img
          src={hero}
          alt=""
          aria-hidden
          style={{ scale: bgScale, y: bgY }}
          className="absolute inset-0 -z-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_50%,rgba(16,27,61,.35),#050810_85%)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#050810] to-transparent" />
        <div className="absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-electric/20 blur-[140px]" />
        <div className="absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-violet/20 blur-[140px]" />

        {/* THE VAULT DIAL */}
        <motion.div
          style={
            {
              ["--d" as string]: "min(88svh, 94vw)",
              width: "var(--d)",
              height: "var(--d)",
              marginLeft: "calc(var(--d) / -2)",
              marginTop: "calc(var(--d) / -2)",
              scale: dialScale,
              x: dialX,
              y: dialY,
            } as CSSProperties
          }
          className="absolute left-1/2 top-1/2"
        >
          <div className="relative h-full w-full">
            {/* static disc + rings */}
            <svg viewBox="-470 -470 940 940" className="absolute inset-0 h-full w-full" aria-hidden>
              <defs>
                <linearGradient id="vRing" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#21C7E9" />
                  <stop offset=".5" stopColor="#087FE5" stopOpacity=".6" />
                  <stop offset="1" stopColor="#813BEA" />
                </linearGradient>
                <radialGradient id="vDisc" cx=".5" cy=".5" r=".5">
                  <stop offset="0" stopColor="#101b3d" stopOpacity=".95" />
                  <stop offset="1" stopColor="#050810" stopOpacity=".9" />
                </radialGradient>
              </defs>
              <circle r="452" fill="url(#vDisc)" stroke="url(#vRing)" strokeWidth="2.5" />
              <circle r="300" fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="1" />
              <circle r="296" fill="rgba(255,255,255,.025)" />
            </svg>

            {/* rotating year ring */}
            <motion.div style={{ rotate }} className="absolute inset-0">
              <svg viewBox="-470 -470 940 940" className="h-full w-full" aria-hidden>
                {ticks.map((t, i) => (
                  <line
                    key={i}
                    x1="0"
                    x2="0"
                    y1={-446}
                    y2={t.major ? -420 : -434}
                    stroke={t.major ? "rgba(244,247,255,.75)" : "rgba(244,247,255,.28)"}
                    strokeWidth={t.major ? 2.4 : 1.2}
                    transform={`rotate(${t.a})`}
                  />
                ))}
                {labels.map((l) => (
                  <g key={l.y} transform={`rotate(${l.a})`}>
                    <text
                      y="-382"
                      textAnchor="middle"
                      className="font-heading"
                      fontSize={l.y === year ? 25 : 19}
                      fontWeight={l.y === year ? 800 : 500}
                      fill={l.y === year ? "#21C7E9" : "rgba(244,247,255,.5)"}
                      style={{ transition: "fill .3s" }}
                    >
                      {l.y}
                    </text>
                  </g>
                ))}
              </svg>
            </motion.div>

            {/* orbit rings inside the dial */}
            <motion.div style={{ rotate: orbitSpin }} className="absolute inset-[17%] opacity-70 mix-blend-screen" aria-hidden>
              <svg viewBox="0 0 400 400" className="h-full w-full">
                <defs>
                  <linearGradient id="vo1" x1="0" x2="1">
                    <stop offset="0" stopColor="#21C7E9" stopOpacity="0" />
                    <stop offset=".5" stopColor="#087FE5" />
                    <stop offset="1" stopColor="#813BEA" />
                  </linearGradient>
                  <linearGradient id="vo2" x1="1" x2="0">
                    <stop offset="0" stopColor="#78D52C" stopOpacity="0" />
                    <stop offset=".5" stopColor="#21C7E9" />
                    <stop offset="1" stopColor="#D02FE5" stopOpacity=".6" />
                  </linearGradient>
                </defs>
                <ellipse cx="200" cy="200" rx="180" ry="68" transform="rotate(-28 200 200)" fill="none" stroke="url(#vo1)" strokeWidth="2" />
                <ellipse cx="200" cy="200" rx="184" ry="78" transform="rotate(32 200 200)" fill="none" stroke="url(#vo2)" strokeWidth="2" />
              </svg>
            </motion.div>

            {/* pointer + lock glow */}
            <svg viewBox="-470 -470 940 940" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
              <path d="M0 -408 L-15 -440 L15 -440 Z" fill="#21C7E9" style={{ filter: "drop-shadow(0 0 10px #21C7E9)" }} />
            </svg>
            <motion.span
              style={{ opacity: lockGlow }}
              className="pointer-events-none absolute inset-[-1.5%] rounded-full ring-2 ring-lime/70 shadow-[0_0_60px_8px_rgba(120,213,44,.35),inset_0_0_60px_rgba(120,213,44,.12)]"
              aria-hidden
            />

            {/* center readout */}
            <div className="absolute inset-[24%] flex flex-col items-center justify-center text-center">
              <img src={orbit} alt="" className="mb-2 h-[9%] w-auto opacity-80 drop-shadow-[0_0_14px_rgba(33,199,233,.6)]" />
              <span
                className="font-heading font-extrabold leading-none tracking-tight tabular-nums"
                style={{ fontSize: "calc(var(--d) * 0.19)" }}
                aria-live="off"
              >
                <span className={unlocked ? "orbit-text" : "text-ice"}>{year}</span>
              </span>
              <span className="mt-2 text-[clamp(.6rem,1.1vw,.8rem)] font-semibold uppercase tracking-[0.26em] text-ice/60">
                {unlocked ? `${span} years since establishment` : "Rewinding the record"}
              </span>
            </div>
          </div>
        </motion.div>

        {/* scroll cue before the dial starts turning */}
        <motion.p
          style={{ opacity: cueOpacity }}
          className="absolute inset-x-0 top-24 text-center text-[11px] font-semibold uppercase tracking-[0.3em] text-cyan"
        >
          Keep scrolling · unlock the ESSL legacy
        </motion.p>

        {/* LEGACY COPY */}
        <motion.div
          style={{ opacity: copyOpacity, y: copyY }}
          className="absolute inset-x-0 bottom-0 z-10 px-5 pb-6 sm:px-8 lg:inset-y-0 lg:right-auto lg:flex lg:w-[min(52%,680px)] lg:flex-col lg:justify-center lg:pb-0 lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] lg:pr-6"
        >
          <p className="inline-flex w-fit items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-cyan">
            <span className="h-px w-10 bg-gradient-to-r from-cyan to-violet" />
            Established {FOUNDED_YEAR}
          </p>
          <h2 className="mt-3 text-[clamp(1.9rem,4.6vw,4rem)] font-extrabold leading-[1.02] tracking-tight">
            A Legacy of Protection. <span className="orbit-text">Built on Experience.</span>
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-ice/70 sm:text-base">
            Over two decades of commitment to professional security, protecting businesses, properties and
            people across the United Kingdom.
          </p>

          <div className="mt-5 grid grid-cols-3 gap-2.5 lg:gap-3">
            {chips.map((c) => (
              <div key={c.title} className="glass glass-shine rounded-2xl p-3 lg:p-4">
                <c.icon size={20} strokeWidth={1.75} className={c.c} />
                <p className="mt-2 font-heading text-[11px] font-semibold leading-tight sm:text-sm">{c.title}</p>
                <p className="mt-1 hidden text-xs leading-snug text-ice/60 lg:block">{c.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href="#about"
              className="btn-orbit group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110"
            >
              Discover the ESSL Difference
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <p className="max-w-[26ch] text-xs leading-snug text-ice/60 max-sm:hidden">
              Professional security shaped by experience, standards and commitment.
            </p>
          </div>
          <p className="mt-4 font-heading text-xs tracking-wide text-ice/50 max-lg:hidden">
            Experience. Trust. Professional Protection.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
