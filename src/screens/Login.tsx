import { useState } from "react";
import { PiEyeBold, PiEyeSlashBold, PiLockKeyFill, PiUserFill } from "react-icons/pi";
import hero from "../assets/hero-security.webp";
import logo from "../assets/essl-logo-white.webp";
import type { Role } from "../data";

const field = "flex items-center gap-3 rounded-2xl border border-white/15 bg-white/8 px-4 py-3.5 focus-within:border-cyan";

export default function Login({ onLogin }: { onLogin: (r: Role) => void }) {
  const [role, setRole] = useState<Role>("guard");
  const [show, setShow] = useState(false);
  return (
    <div className="relative h-full">
      <img src={hero} alt="" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-linear-to-b from-obsidian/30 via-obsidian/60 to-obsidian" />
      <div className="scroller relative flex h-full flex-col p-5 pt-[calc(env(safe-area-inset-top)+2rem)] pb-[calc(env(safe-area-inset-bottom)+1.25rem)]">
        <img src={logo} alt="ESSL" className="w-44 self-center" />
        <form className="glass mt-auto space-y-3 rounded-[2rem] p-5" onSubmit={(e) => { e.preventDefault(); onLogin(role); }}>
          <h1 className="text-2xl font-bold">Sign in to your shift</h1>
          <div className="grid grid-cols-2 gap-1 rounded-2xl bg-black/30 p-1">
            {(["guard", "office"] as const).map((r) => (
              <button type="button" key={r} onClick={() => setRole(r)} aria-pressed={role === r}
                className={`rounded-xl py-2.5 text-sm font-semibold capitalize ${role === r ? "bg-linear-to-r from-blue to-violet" : "text-white/60"}`}>{r}</button>
            ))}
          </div>
          <label className={field}><PiUserFill className="text-cyan" />
            <input required aria-label="Username" placeholder="Username" autoComplete="username" className="w-full bg-transparent outline-none" /></label>
          <label className={field}><PiLockKeyFill className="text-cyan" />
            <input required aria-label="Password" placeholder="Password" autoComplete="current-password" type={show ? "text" : "password"} className="w-full bg-transparent outline-none" />
            <button type="button" aria-label="Show password" onClick={() => setShow(!show)}>{show ? <PiEyeSlashBold /> : <PiEyeBold />}</button></label>
          <button className="w-full rounded-2xl bg-linear-to-r from-blue to-cyan py-4 font-semibold shadow-lg shadow-blue/40">Sign in</button>
        </form>
      </div>
    </div>
  );
}
