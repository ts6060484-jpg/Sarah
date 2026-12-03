import { useEffect, useRef, useState, type ReactNode, type ImgHTMLAttributes } from "react";
import { LuX } from "react-icons/lu";

/** Image with soft fade-in and a graceful fallback, so a failed link never shows a broken icon. */
export function Photo({ className = "", alt, ...p }: ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(false);
  if (failed)
    return (
      <div role="img" aria-label={alt} style={p.style} className={`flex items-center justify-center bg-beige ${className}`}>
        <span className="font-serif text-xl tracking-[0.4em] text-deep/60">SARAH</span>
      </div>
    );
  return <img loading="lazy" decoding="async" alt={alt} onError={() => setFailed(true)} className={`bg-beige object-cover ${className}`} {...p} />;
}

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { rootMargin: "0px 0px -40px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`transition duration-1000 ease-out motion-reduce:transition-none ${shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"} ${className}`}>
      {children}
    </div>
  );
}

export function Heading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <Reveal className="mx-auto mb-14 max-w-3xl text-center">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 font-serif text-4xl leading-tight font-medium text-balance md:text-5xl">{title}</h2>
      <div className="mx-auto mt-6 h-px w-16 bg-gold" />
      {text && <p className="mx-auto mt-6 max-w-xl text-charcoal/70">{text}</p>}
    </Reveal>
  );
}

export function Modal({ label, onClose, children }: { label: string; onClose: () => void; children: ReactNode }) {
  const close = useRef<HTMLButtonElement>(null);
  const cb = useRef(onClose);
  cb.current = onClose;
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    const key = (e: KeyboardEvent) => e.key === "Escape" && cb.current();
    window.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    close.current?.focus();
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = ""; before?.focus(); };
  }, []);
  return (
    <div role="dialog" aria-modal="true" aria-label={label} onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/90 p-4 animate-fade">
      <button ref={close} onClick={onClose} aria-label="Close" className="absolute top-4 right-4 rounded-full border border-white/40 p-2 text-white hover:bg-white/10"><LuX size={20} /></button>
      <div onClick={(e) => e.stopPropagation()} className="max-h-[85vh] w-full max-w-3xl">{children}</div>
    </div>
  );
}
