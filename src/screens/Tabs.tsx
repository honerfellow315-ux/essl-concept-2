import { useState } from "react";
import { PiSignOutBold } from "react-icons/pi";
import { menu, shifts, type Role } from "../data";
import { ShiftCard, Tile, Title } from "../components/ui";

export function Live({ role }: { role: Role }) {
  const [f, setF] = useState("All");
  return (
    <>
      <h1 className="text-2xl font-bold">{role === "guard" ? "My shifts" : "Live operations"}</h1>
      <div className="scroller my-4 flex gap-2 overflow-x-auto">{["All", "On site", "Ended", "No guard", "Missed call"].map((x) => (
        <button key={x} onClick={() => setF(x)} className={`shrink-0 rounded-full px-4 py-2 text-sm ${f === x ? "bg-white text-navy" : "glass"}`}>{x}</button>
      ))}</div>
      <div className="space-y-3">{shifts.filter((s) => f === "All" || s.status === f).map((s) => <ShiftCard key={s.site} s={s} />)}</div>
    </>
  );
}

export function Calendar() {
  const [day, setDay] = useState(23);
  return (
    <>
      <h1 className="text-2xl font-bold">December 2026</h1>
      <div className="glass mt-4 grid grid-cols-7 gap-1 rounded-[2rem] p-3 text-center text-sm">
        {[..."MTWTFSS"].map((d, i) => <span key={i} className="py-1 text-white/45">{d}</span>)}
        <span /> 
        {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
          <button key={d} onClick={() => setDay(d)} className={`aspect-square rounded-xl ${d === day ? "bg-linear-to-br from-blue to-violet font-bold" : ""}`}>{d}</button>
        ))}
      </div>
      <Title>{day} December</Title>
      <ShiftCard s={shifts[0]} />
    </>
  );
}

export function More({ role, toast, onLogout }: { role: Role; toast: (m: string) => void; onLogout: () => void }) {
  return (
    <>
      <h1 className="text-2xl font-bold">Menu</h1>
      {menu[role].map(([title, items]) => (
        <section key={title}><Title>{title}</Title>
          <div className="grid grid-cols-3 gap-3">{items.map((m) => <Tile key={m[0]} item={m} onClick={() => toast(`${m[0]}: coming soon`)} />)}</div></section>
      ))}
      <button onClick={onLogout} className="glass mt-6 flex w-full items-center justify-center gap-2 rounded-3xl py-4 text-coral"><PiSignOutBold /> Log out</button>
    </>
  );
}
