import { Facebook, Instagram, Linkedin, MapPin, Smartphone, Twitter } from "lucide-react";
import { Logo } from "./Navbar";

const col = "text-sm text-ice/60 transition hover:text-cyan";
export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#03050c] pt-16">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent" />
      <div className="absolute -bottom-40 left-1/3 h-80 w-[600px] rounded-full bg-violet/15 blur-[140px]" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ice/60">ESSL is a trusted name in security across London and beyond, delivering tailored security solutions from London to Leeds and across the UK.</p>
          <div className="mt-5 flex gap-2">
            {[Facebook, Twitter, Instagram, Linkedin].map((I, i) => (
              <a key={i} href="#home" aria-label="Social" className="glass grid h-10 w-10 place-items-center rounded-xl text-ice/80 transition hover:-translate-y-1 hover:text-cyan"><I size={18} strokeWidth={1.75} /></a>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {["Official Staff App", "Official Client App"].map((t) => (
              <a key={t} href="#innovation" className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"><Smartphone size={14} className="text-cyan" />{t}</a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-heading text-sm font-bold uppercase tracking-widest">Company</h4>
          <ul className="mt-4 grid gap-2.5">{[["Home", "#home"], ["About", "#about"], ["People", "#people"], ["Innovation", "#innovation"], ["Contact Us", "#contact"]].map(([t, h]) => <li key={t}><a className={col} href={h}>{t}</a></li>)}</ul>
        </div>
        <div>
          <h4 className="font-heading text-sm font-bold uppercase tracking-widest">Services</h4>
          <ul className="mt-4 grid gap-2.5">{["Manned Guarding", "Construction Sites", "Event Security", "Door Supervisor", "Facilities Maintenance", "Retail Security", "Mobile Patrols"].map((t) => <li key={t}><a className={col} href="#services">{t}</a></li>)}</ul>
        </div>
        <div>
          <h4 className="font-heading text-sm font-bold uppercase tracking-widest">Contact</h4>
          <ul className="mt-4 grid gap-3 text-sm text-ice/60">
            <li><a className={col} href="tel:03333050977">0333 3050977 (24/7)</a></li>
            <li><a className={col} href="tel:03333050012">0333 3050012</a></li>
            <li><a className={col} href="mailto:info@esslondon.co.uk">info@esslondon.co.uk</a></li>
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-cyan" /><span><b className="text-ice/80">Head Office:</b> 240 York Road, Leeds, England LS9 9BP</span></li>
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-violet" /><span><b className="text-ice/80">Operational Office:</b> 2A Rostrevor Road, Fulham, London, SW6 5AD</span></li>
          </ul>
        </div>
      </div>

      <div className="relative mx-auto mt-12 max-w-7xl px-4 sm:px-6">
        <div className="glass flex items-center justify-center gap-3 rounded-full px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-ice/70">
          <span className="h-2 w-2 animate-pulse rounded-full bg-magenta" /> Current UK Threat Level: Severe
        </div>
      </div>
      <div className="relative mx-auto mt-8 max-w-7xl border-t border-white/10 px-4 py-6 text-center text-xs text-ice/45 sm:px-6">
        <p>EUROPEAN SECURITY SERVICES (LONDON) LIMITED · Company Registration: 04817379 · VAT Number: 815 4532 40</p>
        <p className="mt-2">© European Security Services.</p>
      </div>
    </footer>
  );
}
