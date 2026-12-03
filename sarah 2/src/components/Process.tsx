import { LuClipboardList, LuDownload, LuSend } from "react-icons/lu";
import { STEPS, img } from "../data/images";
import { Heading, Photo, Reveal } from "./ui";

const items = [
  { icon: LuClipboardList, image: STEPS.upload, title: "Choose Your Plan", text: "Pick a plan and style, fill in a short form and send your order to us on WhatsApp." },
  { icon: LuSend, image: STEPS.style, title: "Send Photos & Pay", text: "Share your jewellery photos in the WhatsApp chat and complete payment there. A phone photo is enough." },
  { icon: LuDownload, image: STEPS.sell, title: "Receive & Sell", text: "Get your finished jewellery photos on WhatsApp within 12 hours, ready for your website and Instagram." },
];

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="wrap">
        <Heading eyebrow="Three Simple Steps" title="How It Works" />
        <ol className="grid gap-8 md:grid-cols-3">
          {items.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 150} className="h-full">
                <article className="group h-full rounded-2xl border border-gold/25 bg-white p-4 transition duration-500 hover:border-gold hover:shadow-xl hover:shadow-deep/10">
                  <div className="overflow-hidden rounded-xl">
                    <Photo src={img(s.image)} alt={s.title} className="aspect-[7/6] w-full transition duration-1000 group-hover:scale-105" />
                  </div>
                  <div className="px-3 pt-6 pb-4">
                    <p className="eyebrow flex items-center justify-between">Step 0{i + 1} <s.icon size={20} aria-hidden /></p>
                    <h3 className="mt-3 font-serif text-3xl">{s.title}</h3>
                    <p className="mt-3 text-charcoal/70">{s.text}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
