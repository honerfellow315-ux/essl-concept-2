import { useState } from "react";
import { PiBroadcastFill, PiCalendarDotsFill, PiHouseFill, PiSquaresFourFill } from "react-icons/pi";
import type { Role } from "./data";
import Login from "./screens/Login";
import Home from "./screens/Home";
import { Calendar, Live, More } from "./screens/Tabs";

const tabs = [["Home", PiHouseFill], ["Shifts", PiBroadcastFill], ["Calendar", PiCalendarDotsFill], ["Menu", PiSquaresFourFill]] as const;

export default function App() {
  const [role, setRole] = useState<Role | null>(null);
  const [tab, setTab] = useState<(typeof tabs)[number][0]>("Home");
  const [msg, setMsg] = useState("");
  const toast = (m: string) => { setMsg(m); window.setTimeout(() => setMsg(""), 1800); };

  return (
    // Full screen on phones, centred app column on desktop
    <div className="aurora relative mx-auto h-full max-w-[480px] overflow-hidden">
      {!role ? <Login onLogin={(r) => { setTab("Home"); setRole(r); }} /> : (
        <>
          <main key={tab} className="scroller h-full px-4 pt-[calc(env(safe-area-inset-top)+1rem)] pb-[calc(env(safe-area-inset-bottom)+7rem)]">
            {tab === "Home" && <Home role={role} toast={toast} />}
            {tab === "Shifts" && <Live role={role} />}
            {tab === "Calendar" && <Calendar />}
            {tab === "Menu" && <More role={role} toast={toast} onLogout={() => setRole(null)} />}
          </main>
          <nav className="glass absolute inset-x-4 bottom-[calc(env(safe-area-inset-bottom)+.75rem)] grid grid-cols-4 rounded-[2rem] p-1.5">
            {tabs.map(([name, Icon]) => (
              <button key={name} onClick={() => setTab(name)} aria-current={tab === name ? "page" : undefined}
                className={`flex flex-col items-center gap-1 rounded-3xl py-2 text-[11px] font-medium ${tab === name ? "bg-linear-to-br from-blue to-violet shadow-lg shadow-blue/40" : "text-white/55"}`}>
                <Icon className="text-xl" />{name}</button>
            ))}
          </nav>
        </>
      )}
      {msg && <div role="status" className="glass absolute inset-x-8 bottom-28 rounded-2xl p-3 text-center text-sm">{msg}</div>}
    </div>
  );
}
