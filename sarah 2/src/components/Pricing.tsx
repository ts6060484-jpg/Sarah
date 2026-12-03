import { LuCheck, LuMessageCircle } from "react-icons/lu";
import { wa } from "../data/config";
import { PLANS } from "../data/content";
import { CUSTOM, img } from "../data/images";
import { choosePlan } from "./Order";
import { Heading, Photo, Reveal } from "./ui";

export default function Pricing() {
  return (
    <>
      <section id="pricing" className="section">
        <div className="wrap">
          <Heading eyebrow="Plans" title="Simple Pricing" text="Choose the collection size that suits you." />
          <div className="mx-auto grid max-w-md items-stretch gap-8 lg:max-w-none lg:grid-cols-3">
            {PLANS.map((p, i) => (
              <Reveal key={p.name} delay={i * 150} className="h-full">
                <article className={`relative flex h-full flex-col rounded-2xl border p-8 transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-deep/15 ${p.popular ? "border-gold bg-charcoal text-ivory lg:scale-[1.03]" : "border-gold/30 bg-white hover:border-gold"}`}>
                  {p.popular && <p className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-5 py-1 text-[11px] font-medium tracking-[0.2em] whitespace-nowrap text-charcoal uppercase">Most Popular</p>}
                  <h3 className="font-serif text-3xl">{p.name}</h3>
                  <p className="mt-1 text-sm opacity-65">{p.note}</p>
                  <p className={`mt-6 border-b border-gold/30 pb-6 font-serif text-5xl ${p.popular ? "text-[#d9c187]" : "text-deep"}`}><span className="mr-1 font-sans text-3xl font-light">₹</span>{p.price}</p>
                  <ul className="mt-6 mb-8 flex-1 space-y-3">
                    {p.features.map((f) => <li key={f} className="flex gap-3"><LuCheck className="mt-1 shrink-0 text-gold" aria-hidden />{f}</li>)}
                  </ul>
                  <a href="#order" onClick={() => choosePlan(p.name)} className={`btn ${p.popular ? "btn-light" : "btn-line"}`}>Choose {p.name.replace(" Plan", "")}</a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="custom" className="pb-24">
        <Reveal className="wrap">
          <div className="rounded-3xl border border-gold p-2">
            <div className="grid overflow-hidden rounded-2xl border border-gold/30 bg-beige/60 md:grid-cols-2">
              <Photo src={img(CUSTOM)} alt="Diamond pendant on ivory satin" className="h-72 w-full object-[50%_60%] md:h-[30rem]" />
              <div className="flex flex-col items-start justify-center p-8 md:p-14">
                <p className="eyebrow">Made For Your Brand</p>
                <h2 className="mt-4 font-serif text-4xl md:text-5xl">Custom Order</h2>
                <p className="mt-5 text-charcoal/75">Have a unique jewellery photography requirement? Let SARAH create a personalized AI photoshoot experience for your brand.</p>
                <div className="mt-8 flex flex-col gap-4 self-stretch sm:flex-row">
                  <a href="#order" onClick={() => choosePlan("Custom Order")} className="btn btn-gold">Get a Custom Quote</a>
                  <a href={wa("Hello SARAH, I have a question about a photoshoot.")} target="_blank" rel="noopener noreferrer" className="btn btn-line"><LuMessageCircle aria-hidden /> WhatsApp Us</a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
