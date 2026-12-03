import { useEffect, useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import { NAV } from "../data/config";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-all duration-500 ${scrolled || open ? "border-gold/25 bg-ivory/95 backdrop-blur" : "border-transparent bg-ivory"}`}>
      <nav aria-label="Main" className="wrap flex h-20 items-center justify-between">
        <a href="#home" className="font-serif text-3xl font-semibold tracking-[0.3em] text-deep">SARAH</a>
        <div className="hidden items-center gap-9 md:flex">
          {NAV.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="nav-link">{label}</a>
          ))}
          <a href="#order" className="btn btn-gold !px-5 !py-3">Get Started</a>
        </div>
        <button className="p-2 md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <LuX size={24} /> : <LuMenu size={24} />}</button>
      </nav>
      {open && (
        <div className="wrap flex flex-col gap-5 border-t border-gold/20 py-6 md:hidden animate-fade">
          {NAV.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="nav-link">{label}</a>
          ))}
          <a href="#order" onClick={() => setOpen(false)} className="btn btn-gold">Get Started</a>
        </div>
      )}
    </header>
  );
}
