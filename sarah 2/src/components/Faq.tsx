import { useState } from "react";
import { LuPlus } from "react-icons/lu";
import { FAQS } from "../data/content";
import { Heading } from "./ui";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section bg-white">
      <div className="wrap !max-w-3xl">
        <Heading eyebrow="Good To Know" title="Frequently Asked Questions" />
        <div className="border-t border-gold/30">
          {FAQS.map(([q, a], i) => (
            <div key={q} className="border-b border-gold/30">
              <h3>
                <button id={`q${i}`} aria-expanded={open === i} aria-controls={`a${i}`} onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 py-5 text-left font-serif text-2xl transition hover:text-deep">
                  {q}
                  <LuPlus className={`shrink-0 text-gold transition duration-500 ${open === i ? "rotate-45" : ""}`} aria-hidden />
                </button>
              </h3>
              <div id={`a${i}`} role="region" aria-labelledby={`q${i}`} className={`grid transition-all duration-500 ${open === i ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}>
                <p className="overflow-hidden text-charcoal/70"><span className="block pb-6">{a}</span></p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
