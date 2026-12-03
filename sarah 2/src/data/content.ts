/** Prices and plan features: edit freely. */
export const PLANS = [
  { name: "Solo Plan", price: "1,499", note: "For trying SARAH on a first collection", popular: false,
    features: ["10 AI jewellery photos", "Premium product backgrounds", "High-resolution images", "Commercial usage", "Basic AI retouching"] },
  { name: "Signature Plan", price: "3,999", note: "For growing jewellery brands", popular: true,
    features: ["30 AI jewellery photos", "AI model photoshoots", "Premium catalog styles", "High-resolution images", "Commercial usage", "Priority processing"] },
  { name: "Studio Plan", price: "9,999", note: "For full catalogs and seasonal launches", popular: false,
    features: ["100 AI jewellery photos", "Advanced AI model photoshoots", "Multiple luxury styles", "Premium catalog generation", "High-resolution images", "Priority support", "Commercial usage"] },
];

export const FAQS = [
  ["What types of jewellery can I upload?", "Necklaces, earrings, rings, bracelets, bangles, pendants, bridal sets and more, in gold, silver, diamond, gemstone, pearl or fashion jewellery."],
  ["What photos should I upload?", "A clear, in-focus photo in soft daylight on a plain background. A phone camera is enough. Show the whole piece, avoid glare, and add a second angle for intricate designs."],
  ["How does SARAH AI work?", "You send us your order from this website, then share your jewellery photos on WhatsApp. Our team creates your images using AI and sends them back to you on WhatsApp."],
  ["How long does it take to receive my photos?", "Within 12 hours of receiving your photos and payment. For custom orders we confirm the timeline with you first."],
  ["Are the generated images high-resolution?", "Yes. Every plan includes high-resolution images. Ask us to send them as documents on WhatsApp so the quality is not reduced."],
  ["Can I use the images for commercial purposes?", "Yes. All plans include commercial usage for your own store, advertising and social channels."],
  ["What if I need a custom photoshoot?", "Select Custom Order in the order form, describe your requirement, and we will send you a quote on WhatsApp."],
  ["How can I place an order?", "Fill in the order form and tap Send Order on WhatsApp. Then attach your photos in the chat. Payment is also handled on WhatsApp."],
];

export const LEGAL = {
  "Privacy Policy": [
    "We collect the contact details and product photos you choose to send us, and use them only to deliver your order and reply to you.",
    "We do not sell your information. Photos may be processed by third-party AI and hosting providers in order to create your images.",
    "You can ask us to delete your photos and details at any time by contacting us.",
  ],
  "Terms & Conditions": [
    "You confirm that you own, or have permission to use, every photo you upload.",
    "Plans cover the number of photos listed. Commercial usage of delivered images is included.",
    "AI imagery can differ slightly from the physical piece. Please check each image before using it to sell, so that it represents your product accurately.",
    "Timelines, revisions and refunds are confirmed with you at the time of order.",
  ],
};
export type LegalKey = keyof typeof LEGAL;
