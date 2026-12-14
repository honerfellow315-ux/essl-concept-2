import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import orbit from "@/assets/essl-orbit.png";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "people", label: "People" },
  { id: "innovation", label: "Innovation" },
  { id: "contact", label: "Contact Us" },
];

export function Logo({ stacked = false }: { stacked?: boolean }) {
  return (
    <a
      href="#home"
      aria-label="ESSL home"
      className={`flex items-center gap-2.5 ${stacked ? "flex-col" : ""}`}
    >
      <img
        src={orbit}
        alt=""
        className={stacked ? "h-16 w-auto" : "h-8 w-auto drop-shadow-[0_0_12px_rgba(33,199,233,.6)]"}
      />
      <span className="font-heading text-lg font-bold tracking-[0.32em] text-ice">ESSL</span>
    </a>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`overflow-hidden border-b border-white/5 bg-[#050810]/80 backdrop-blur transition-all duration-500 ${
          scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
        }`}
      >
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-ice/70 sm:px-6">
          <span className="truncate">Professional Security Solutions | London to Leeds and Beyond</span>
          <span className="ml-3 hidden shrink-0 items-center gap-2 sm:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-lime [animation:ping-dot_1.8s_ease-out_infinite]" />
              <span className="relative h-2 w-2 rounded-full bg-lime" />
            </span>
            24/7 Support
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-3 pt-3 sm:px-6">
        <nav
          className={`glass flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 sm:px-5 ${
            scrolled ? "bg-[#050810]/70 shadow-2xl" : ""
          }`}
          aria-label="Primary"
        >
          <Logo />

          <ul className="relative hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l.id} className="relative">
                <a
                  href={`#${l.id}`}
                  className={`relative z-10 block rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active === l.id ? "text-white" : "text-ice/65 hover:text-white"
                  }`}
                >
                  {active === l.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-white/10 ring-1 ring-white/20"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2 lg:flex">
            <a
              href="#contact"
              className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-ice/90 transition hover:border-cyan/60 hover:bg-white/5"
            >
              Register As Staff
            </a>
            <a
              href="#contact"
              className="btn-orbit rounded-full px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110"
            >
              Get a Quote
            </a>
          </div>

          <button
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              className="glass mt-2 rounded-2xl bg-[#050810]/85 p-4 lg:hidden"
            >
              <ul className="grid gap-1">
                {links.map((l, i) => (
                  <motion.li
                    key={l.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <a
                      href={`#${l.id}`}
                      onClick={() => setOpen(false)}
                      className={`block rounded-xl px-4 py-3 text-base font-medium ${
                        active === l.id ? "bg-white/10 text-white" : "text-ice/75"
                      }`}
                    >
                      {l.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-3 grid gap-2">
                <a href="#contact" onClick={() => setOpen(false)} className="rounded-xl border border-white/15 py-3 text-center text-sm font-medium">
                  Register As Staff
                </a>
                <a href="#contact" onClick={() => setOpen(false)} className="btn-orbit rounded-xl py-3 text-center text-sm font-semibold">
                  Get a Quote
                </a>
                <a href="tel:03333050977" className="flex items-center justify-center gap-2 py-2 text-sm text-cyan">
                  <Phone size={14} /> 0333 3050977
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
