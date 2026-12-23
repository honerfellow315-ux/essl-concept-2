import type { ReactNode } from "react";
import type { Item } from "../data";
import { shifts } from "../data";

export function Tile({ item: [label, Icon, color], onClick }: { item: Item; onClick: () => void }) {
  return (
    <button onClick={onClick} className="glass flex flex-col items-center gap-2 rounded-3xl px-1 py-4 text-xs font-medium">
      <span className="grid size-11 place-items-center rounded-2xl text-2xl"
        style={{ color, background: `${color}26`, boxShadow: `0 6px 18px ${color}33` }}><Icon /></span>
      {label}
    </button>
  );
}

const tone: Record<string, string> = { "On site": "text-lime", Ended: "text-white/50", "No guard": "text-coral", "Missed call": "text-coral" };

export function ShiftCard({ s }: { s: (typeof shifts)[number] }) {
  return (
    <article className="glass rounded-3xl p-4">
      <div className="flex justify-between gap-2"><b>{s.name}</b><span className="text-sm text-white/70">{s.time}</span></div>
      <p className="mt-1 text-sm text-white/55">{s.site}</p>
      <p className={`mt-2 text-xs font-semibold ${tone[s.status]}`}>● {s.status}</p>
    </article>
  );
}

export const Title = ({ children }: { children: ReactNode }) => <h2 className="mt-6 mb-3 text-base font-semibold">{children}</h2>;
