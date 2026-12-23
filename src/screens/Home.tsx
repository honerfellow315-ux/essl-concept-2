import { useState } from "react";
import { PiBellFill, PiSirenFill } from "react-icons/pi";
import emblem from "../assets/essl-emblem.webp";
import { quick, shifts, type Role } from "../data";
import { ShiftCard, Tile, Title } from "../components/ui";

const stats = [["704", "Total shifts"], ["579", "Assigned"], ["403", "Accepted"], ["125", "Unassigned"]];

export default function Home({ role, toast }: { role: Role; toast: (m: string) => void }) {
  const [on, setOn] = useState(false);
  return (
    <>
      <header className="flex items-center gap-3">
        <img src={emblem} alt="" className="size-11 object-contain" />
        <div className="flex-1"><h1 className="font-bold">{role === "guard" ? "Good evening, Abbas" : "Office dashboard"}</h1>
          <p className="text-xs text-coral">● Threat level: severe</p></div>
        <button aria-label="Alerts" onClick={() => toast("No new alerts")} className="glass grid size-11 place-items-center rounded-full"><PiBellFill /></button>
      </header>
      {role === "guard" ? (
        <>
          <section className="glass mt-5 rounded-[2rem] p-5">
            <p className="text-sm text-cyan">Today, 19:30 – 07:30</p>
            <h2 className="mt-1 text-xl font-bold">Liverpool One Ground Cover</h2>
            <div className="my-4 h-2.5 rounded-full bg-white/10"><div className="h-full rounded-full bg-linear-to-r from-cyan to-lime transition-all" style={{ width: on ? "20%" : "0%" }} /></div>
            <button onClick={() => setOn(!on)} className={`w-full rounded-2xl py-3.5 font-semibold ${on ? "bg-coral" : "bg-linear-to-r from-blue to-cyan"}`}>{on ? "Book off" : "Book on"}</button>
          </section>
          <div className="mt-3 grid grid-cols-4 gap-2">{quick.map((q) => <Tile key={q[0]} item={q} onClick={() => toast(q[0])} />)}</div>
          <button onDoubleClick={() => toast("SOS alert sent (demo)")} className="mt-3 flex w-full items-center justify-center gap-2 rounded-3xl border border-coral/60 bg-coral/20 py-4 font-semibold text-coral">
            <PiSirenFill className="text-xl" /> Double tap for SOS</button>
        </>
      ) : (
        <>
          <div className="mt-5 grid grid-cols-2 gap-3">{stats.map(([n, l]) => (
            <div key={l} className="glass rounded-3xl p-4"><p className="font-display text-3xl font-bold">{n}</p><p className="text-xs text-white/60">{l}</p></div>
          ))}</div>
          <Title>Needs attention</Title>
          <div className="space-y-3">{shifts.slice(2).map((s) => <ShiftCard key={s.site} s={s} />)}</div>
        </>
      )}
    </>
  );
}
