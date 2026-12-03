import { useEffect, useState } from "react";
import { LuArrowLeft, LuArrowRight, LuExpand } from "react-icons/lu";
import { GALLERY, img, type Category } from "../data/images";
import { Heading, Modal, Photo } from "./ui";

const FILTERS: ("All" | Category)[] = ["All", "Necklaces", "Rings", "Earrings", "Bracelets", "Bridal", "Models"];

export default function Gallery() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const items = GALLERY.filter((g) => filter === "All" || g.cat === filter);
  const move = (d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length));

  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => { if (e.key === "ArrowLeft") move(-1); if (e.key === "ArrowRight") move(1); };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  return (
    <section id="gallery" className="section bg-white">
      <div className="wrap">
        <Heading eyebrow="The Gallery" title="Professional Catalog Photos. Delivered in 12 Hours." />
        <div className="mb-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter gallery">
          {FILTERS.map((f) => (
            <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)} className={`rounded-full border px-5 py-2 text-sm transition duration-300 ${filter === f ? "border-deep bg-deep text-white" : "border-gold/35 hover:border-gold hover:text-deep"}`}>{f}</button>
          ))}
        </div>
        <div className="columns-2 gap-3 md:columns-3 md:gap-5 lg:columns-4">
          {items.map((g, i) => (
            <button key={g.id} onClick={() => setOpen(i)} aria-label={`View ${g.title}`} className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-xl animate-fade md:mb-5">
              <Photo src={img(g.id)} alt={g.title} style={{ aspectRatio: `1 / ${g.ratio}` }} className="w-full transition duration-[1200ms] group-hover:scale-110" />
              <span className="absolute inset-0 flex items-end justify-between bg-linear-to-t from-charcoal/75 via-transparent p-4 text-left text-white opacity-0 transition duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span><span className="block text-[10px] tracking-[0.25em] uppercase">{g.cat}</span><span className="font-serif text-lg italic">{g.title}</span></span>
                <LuExpand aria-hidden />
              </span>
            </button>
          ))}
        </div>
      </div>

      {open !== null && items[open] && (
        <Modal label={items[open].title} onClose={() => setOpen(null)}>
          <Photo key={items[open].id} src={img(items[open].id)} alt={items[open].title} className="mx-auto max-h-[70vh] min-h-40 max-w-full rounded-xl !object-contain !bg-transparent" />
          <div className="mt-4 flex items-center justify-between text-white">
            <button aria-label="Previous photo" className="round !text-white" onClick={() => move(-1)}><LuArrowLeft /></button>
            <p className="font-serif text-xl italic">{items[open].title}</p>
            <button aria-label="Next photo" className="round !text-white" onClick={() => move(1)}><LuArrowRight /></button>
          </div>
        </Modal>
      )}
    </section>
  );
}
