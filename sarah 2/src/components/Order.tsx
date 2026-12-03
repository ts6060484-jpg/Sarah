import { useEffect, useState, type FormEvent } from "react";
import { LuCheck, LuMessageCircle } from "react-icons/lu";
import { wa, whatsappNumber } from "../data/config";
import { PLANS } from "../data/content";
import { Heading, Reveal } from "./ui";

const TYPES = ["Necklace", "Earrings", "Ring", "Bracelet / Bangle", "Pendant", "Bridal Set", "Mixed Collection"];
const STYLES = ["Luxury Catalog", "Bridal", "Model Photoshoot", "Editorial", "Premium Product"];
const CUSTOM = "Custom Order";

export const choosePlan = (name: string) => window.dispatchEvent(new CustomEvent("sarah-plan", { detail: name }));

export default function Order() {
  const [plan, setPlan] = useState(PLANS[1].name);
  const [types, setTypes] = useState<string[]>([]);
  const [style, setStyle] = useState(STYLES[0]);
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState<{ id: string; url: string } | null>(null);

  useEffect(() => {
    const f = (e: Event) => { setPlan((e as CustomEvent<string>).detail); setSent(null); };
    window.addEventListener("sarah-plan", f);
    return () => window.removeEventListener("sarah-plan", f);
  }, []);

  // Any edit makes an already prepared message out of date.
  useEffect(() => setSent(null), [plan, types, style, name, business, phone, notes]);

  const price = PLANS.find((p) => p.name === plan)?.price;
  const toggle = (t: string) => setTypes((v) => (v.includes(t) ? v.filter((x) => x !== t) : [...v, t]));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (!name.trim()) return setError("Please enter your name.");
    if (digits.length < 10) return setError("Please enter a valid WhatsApp number (at least 10 digits).");
    if (!types.length) return setError("Please select at least one jewellery type.");
    setError("");
    const id = `SR-${Date.now().toString(36).slice(-6).toUpperCase()}`;
    const message = [
      "*New SARAH Order*",
      `Order ID: ${id}`,
      `Plan: ${plan}${price ? ` (₹${price})` : " (quote needed)"}`,
      `Name: ${name.trim()}`,
      business.trim() ? `Business: ${business.trim()}` : null,
      `WhatsApp: ${phone.trim()}`,
      `Jewellery: ${types.join(", ")}`,
      `Style: ${style}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
      "",
      "I will send my jewellery photos in this chat. Please share the payment details.",
    ].filter((l) => l !== null).join("\n");
    const url = wa(message);
    window.open(url, "_blank", "noopener,noreferrer");
    setSent({ id, url });
  };

  const chip = (on: boolean) => `flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${on ? "border-deep bg-deep text-white" : "border-gold/40 bg-white hover:border-gold"}`;

  return (
    <section id="order" className="section bg-beige/60">
      <div className="wrap !max-w-3xl">
        <Heading eyebrow="Place Your Order" title="Start Your Photoshoot" text="Fill in the details, send them on WhatsApp, and receive your photos within 12 hours." />
        <Reveal>
          <form noValidate onSubmit={submit} className="space-y-9 rounded-3xl border border-gold/40 bg-ivory p-6 shadow-xl shadow-deep/10 md:p-10">
            <fieldset>
              <legend className="step">1. Choose your plan</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {[...PLANS.map((p) => ({ n: p.name, d: `₹${p.price} · ${p.features[0]}` })), { n: CUSTOM, d: "Price on request" }].map((p) => (
                  <label key={p.n} className={`cursor-pointer rounded-xl border p-4 transition has-focus-visible:ring-2 has-focus-visible:ring-gold ${plan === p.n ? "border-deep bg-white shadow-md" : "border-gold/30 hover:border-gold"}`}>
                    <input type="radio" name="plan" className="sr-only" checked={plan === p.n} onChange={() => setPlan(p.n)} />
                    <span className="flex items-center justify-between font-serif text-2xl">{p.n}{plan === p.n && <LuCheck className="text-deep" aria-hidden />}</span>
                    <span className="text-sm text-charcoal/65">{p.d}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="step">2. Jewellery type (select one or more)</legend>
              <div className="flex flex-wrap gap-2">
                {TYPES.map((t) => <button type="button" key={t} aria-pressed={types.includes(t)} onClick={() => toggle(t)} className={chip(types.includes(t))}>{t}</button>)}
              </div>
            </fieldset>

            <fieldset>
              <legend className="step">3. Photoshoot style</legend>
              <div className="flex flex-wrap gap-2">
                {STYLES.map((s) => <button type="button" key={s} aria-pressed={style === s} onClick={() => setStyle(s)} className={chip(style === s)}>{s}</button>)}
              </div>
            </fieldset>

            <fieldset>
              <legend className="step">4. Your details</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="lbl">Your name *<input className="field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
                <label className="lbl">WhatsApp number *<input className="field" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" /></label>
                <label className="lbl sm:col-span-2">Shop or brand name<input className="field" value={business} onChange={(e) => setBusiness(e.target.value)} autoComplete="organization" /></label>
                <label className="lbl sm:col-span-2">Any special requirement<textarea className="field" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Background colour, model look, number of pieces..." /></label>
              </div>
            </fieldset>

            <div>
              {error && <p role="alert" className="mb-4 text-center text-sm text-red-700">{error}</p>}
              <button type="submit" className="btn btn-gold w-full"><LuMessageCircle size={18} aria-hidden /> Send Order on WhatsApp</button>
              <p className="mt-3 text-center text-sm text-charcoal/60">No payment on this website. Payment details are shared on WhatsApp.</p>
            </div>

            {sent && (
              <div role="status" className="rounded-2xl border border-gold bg-white p-6">
                <p className="font-serif text-2xl">Almost done. Order ID: {sent.id}</p>
                <ol className="mt-3 list-decimal space-y-1 pl-5 text-charcoal/75">
                  <li>In WhatsApp, press <b>Send</b> on your order message.</li>
                  <li>Attach your jewellery photos in the same chat.</li>
                  <li>Complete the payment using the details we send you.</li>
                  <li>Receive your photos on WhatsApp within 12 hours.</li>
                </ol>
                <a href={sent.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-deep underline">WhatsApp did not open? Tap here</a>
                {!whatsappNumber() && <p className="mt-3 text-sm text-red-700">Site owner: add your WhatsApp number, or orders will not reach you.</p>}
              </div>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
