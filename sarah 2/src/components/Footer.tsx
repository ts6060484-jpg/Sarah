import { useState } from "react";
import { LuInstagram, LuMail, LuMessageCircle } from "react-icons/lu";
import { CONTACT, NAV, wa } from "../data/config";
import { LEGAL, type LegalKey } from "../data/content";
import { Modal } from "./ui";

const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function Footer() {
  const [legal, setLegal] = useState<LegalKey | null>(null);
  const hello = wa("Hello SARAH!");
  return (
    <footer className="border-t border-gold/40 bg-beige/70 pt-16 pb-8">
      <div className="wrap grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="font-serif text-4xl font-semibold tracking-[0.3em] text-deep">SARAH</p>
          <p className="mt-4 max-w-sm text-charcoal/70">SARAH transforms everyday jewellery photography into premium AI-powered catalog imagery.</p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow mb-4">Explore</p>
          <ul className="space-y-2">{NAV.map(([l, id]) => <li key={id}><a href={`#${id}`} className="hover:text-deep">{l}</a></li>)}</ul>
        </nav>
        <div>
          <p className="eyebrow mb-4">Connect</p>
          <ul className="space-y-2">
            <li><a href={CONTACT.instagram} {...ext} className="flex items-center gap-2 hover:text-deep"><LuInstagram aria-hidden /> Instagram</a></li>
            <li><a href={hello} {...ext} className="flex items-center gap-2 hover:text-deep"><LuMessageCircle aria-hidden /> WhatsApp</a></li>
            <li><a href={CONTACT.email ? `mailto:${CONTACT.email}` : hello} {...ext} className="flex items-center gap-2 hover:text-deep"><LuMail aria-hidden /> Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap mt-12 flex flex-col items-center justify-between gap-3 border-t border-gold/30 pt-6 text-sm text-charcoal/60 sm:flex-row">
        <p>© {new Date().getFullYear()} SARAH. All rights reserved.</p>
        <div className="flex gap-6">{(Object.keys(LEGAL) as LegalKey[]).map((k) => <button key={k} onClick={() => setLegal(k)} className="hover:text-deep">{k}</button>)}</div>
      </div>
      {legal && (
        <Modal label={legal} onClose={() => setLegal(null)}>
          <div className="mx-auto max-h-[75vh] max-w-xl overflow-y-auto rounded-2xl bg-ivory p-8">
            <h2 className="font-serif text-3xl">{legal}</h2>
            {LEGAL[legal].map((p) => <p key={p} className="mt-4 text-charcoal/75">{p}</p>)}
          </div>
        </Modal>
      )}
    </footer>
  );
}
