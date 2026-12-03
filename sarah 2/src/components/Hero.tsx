import { useEffect, useRef } from "react";
import { LuArrowLeft, LuArrowRight, LuSparkles } from "react-icons/lu";
import { HERO, img } from "../data/images";
import { Photo } from "./ui";

export default function Hero() {
  const track = useRef<HTMLDivElement>(null);
  const paused = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, last = 0, pos = 0;
    const tick = (t: number) => {
      const el = track.current;
      if (el) {
        if (!paused.current && last) {
          if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft;
          pos += (t - last) * 0.035;
          const half = el.scrollWidth / 2;
          if (pos >= half) pos -= half;
          el.scrollLeft = pos;
        } else pos = el.scrollLeft;
      }
      last = t;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const step = (d: number) => track.current?.scrollBy({ left: d * 320, behavior: "smooth" });
  const hold = (v: boolean) => () => { paused.current = v; };
  const nudge = (d: number) => () => { paused.current = true; step(d); setTimeout(hold(false), 900); };

  return (
    <section id="home" className="overflow-hidden pt-36 pb-20">
      <div className="wrap text-center">
        <p className="eyebrow animate-rise inline-flex items-center gap-2"><LuSparkles aria-hidden /> AI-Powered Jewellery Photography</p>
        <h1 className="animate-rise mx-auto mt-6 max-w-4xl font-serif text-[2.6rem] leading-[1.05] font-medium text-balance md:text-7xl">
          Turn One Jewellery Photo Into a <em className="text-deep">Premium Catalog.</em>
        </h1>
        <p className="animate-rise mx-auto mt-6 max-w-xl text-lg text-charcoal/70">Transform ordinary jewellery product photos into stunning, professional catalog images with the power of AI.</p>
        <div className="animate-rise mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a href="#order" className="btn btn-gold">Start Your Photoshoot</a>
          <a href="#gallery" className="btn btn-line">View Our Gallery</a>
        </div>
      </div>

      <div className="mt-16" onMouseEnter={hold(true)} onMouseLeave={hold(false)} onTouchStart={hold(true)} onTouchEnd={hold(false)}>
        <div ref={track} className="no-scrollbar flex items-start overflow-x-auto" aria-label="Jewellery showcase">
          {[...HERO, ...HERO].map((s, i) => (
            <figure key={i} aria-hidden={i >= HERO.length} className={`group relative mr-5 w-60 shrink-0 overflow-hidden rounded-t-full rounded-b-2xl border border-gold/30 md:w-72 ${i % 2 ? "mt-8" : ""}`}>
              <Photo src={img(s.id)} style={{ objectPosition: s.pos }} alt={s.label} loading="eager" className="h-80 w-full transition duration-[1200ms] group-hover:scale-105 md:h-96" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-charcoal/70 to-transparent px-4 pt-10 pb-4 text-center font-serif text-lg text-white italic">{s.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="mt-8 flex justify-center gap-3">
        <button aria-label="Previous images" className="round" onClick={nudge(-1)}><LuArrowLeft /></button>
        <button aria-label="Next images" className="round" onClick={nudge(1)}><LuArrowRight /></button>
      </div>
    </section>
  );
}
