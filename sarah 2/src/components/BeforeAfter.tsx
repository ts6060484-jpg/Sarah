import { useEffect, useRef, useState, type PointerEvent } from "react";
import { LuChevronLeft, LuChevronRight, LuChevronsLeftRight } from "react-icons/lu";
import { img } from "../data/images";
import { Heading, Photo, Reveal } from "./ui";

type Pair = { label: string; before: string; after: string; beforePos?: string; afterPos?: string };

declare global { interface Window { SARAH_BEFORE_AFTER?: Pair[] } }

/** Used only if index.html has no SARAH_BEFORE_AFTER list. */
const DEFAULT: Pair[] = [
  { label: "Drop Earrings", before: "earring-red", after: "model-earring", afterPos: "70% 40%" },
  { label: "Heart Studs", before: "heart-studs", after: "heart-ear", afterPos: "60% 40%" },
];

function Card({ pair }: { pair: Pair }) {
  const [x, setX] = useState(50);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    // Mouse: the line follows the cursor. Touch: it follows the finger while swiping.
    if (e.pointerType !== "mouse" && e.type !== "pointerdown" && e.buttons === 0) return;
    const r = e.currentTarget.getBoundingClientRect();
    setX(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)));
  };
  return (
    <figure className="w-[78vw] max-w-[19rem] shrink-0 snap-center">
      <div onPointerMove={move} onPointerDown={move} className="relative aspect-[4/5] cursor-ew-resize touch-pan-y overflow-hidden rounded-xl select-none focus-within:ring-2 focus-within:ring-gold">
        <Photo src={img(pair.after)} alt={`${pair.label}, SARAH result`} draggable={false} style={{ objectPosition: pair.afterPos }} className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}>
          <Photo src={img(pair.before)} alt={`${pair.label}, uploaded photo`} draggable={false} style={{ objectPosition: pair.beforePos }} className="h-full w-full" />
        </div>
        <span className={`chip left-4 ${x < 28 ? "opacity-0" : ""}`}>Uploaded</span>
        <span className={`chip right-4 ${x > 72 ? "opacity-0" : ""}`}>SARAH</span>
        <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: `${x}%` }}>
          <span className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-1/2 items-center justify-center rounded-full border border-white/70 bg-charcoal/45 text-white backdrop-blur-sm"><LuChevronsLeftRight aria-hidden /></span>
        </div>
        <input type="range" min={0} max={100} value={Math.round(x)} onChange={(e) => setX(+e.target.value)} aria-label={`Compare before and after: ${pair.label}`} className="pointer-events-none absolute bottom-0 left-0 w-full opacity-0" />
      </div>
      <figcaption className="mt-3 px-1 text-sm text-charcoal/70">{pair.label}</figcaption>
    </figure>
  );
}

export default function BeforeAfter() {
  const pairs = (window.SARAH_BEFORE_AFTER ?? DEFAULT).filter((p) => p.before && p.after);
  const row = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ left: false, right: false });
  const check = () => {
    const el = row.current;
    if (el) setEdge({ left: el.scrollLeft > 8, right: el.scrollLeft + el.clientWidth < el.scrollWidth - 8 });
  };
  useEffect(() => {
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  const go = (d: number) => row.current?.scrollBy({ left: d * 320, behavior: "smooth" });
  const arrow = "absolute top-[42%] z-10 flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-white text-charcoal shadow-lg";

  return (
    <section className="section bg-white">
      <div className="wrap">
        <Heading eyebrow="Before & After" title="From Simple Product Photos to Luxury Catalog Images." text="Slide the line on any photo: left is the uploaded photo, right is the finished image." />
        <Reveal className="relative">
          <div ref={row} onScroll={check} className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-1 [justify-content:safe_center]">
            {pairs.map((p, i) => <Card key={i} pair={p} />)}
          </div>
          {edge.left && <button aria-label="Previous" onClick={() => go(-1)} className={`${arrow} left-0`}><LuChevronLeft /></button>}
          {edge.right && <button aria-label="Next" onClick={() => go(1)} className={`${arrow} right-0`}><LuChevronRight /></button>}
        </Reveal>
        <p className="mt-8 text-center text-xs text-charcoal/50">Illustrative preview. Results vary with the photo supplied.</p>
      </div>
    </section>
  );
}
