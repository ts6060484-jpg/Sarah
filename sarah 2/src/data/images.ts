import earringRed from "../assets/earring-red.jpg";
import modelEarring from "../assets/model-earring.jpg";
import ring from "../assets/ring.jpg";
import bride from "../assets/bride.jpg";
import bracelet from "../assets/bracelet.jpg";
import necklaceSet from "../assets/necklace-set.jpg";
import pendant from "../assets/pendant.jpg";
import hoopEar from "../assets/hoop-ear.jpg";
import heartEar from "../assets/heart-ear.jpg";
import heartStuds from "../assets/heart-studs.jpg";

declare global { interface Window { SARAH_PHOTOS?: Record<string, string> } }

const PHOTOS: Record<string, string> = {
  "earring-red": earringRed,
  "model-earring": modelEarring,
  "ring": ring,
  "bride": bride,
  "bracelet": bracelet,
  "necklace-set": necklaceSet,
  "pendant": pendant,
  "hoop-ear": hoopEar,
  "heart-ear": heartEar,
  "heart-studs": heartStuds,
};

/** A photo by name. The SARAH_PHOTOS list in index.html can override any of them. */
export const img = (name: string): string => window.SARAH_PHOTOS?.[name]?.trim() || PHOTOS[name] || name;

export const HERO = [
  { id: "earring-red", label: "Gold Earrings", pos: "50% 55%" },
  { id: "model-earring", label: "Model Portrait", pos: "50% 20%" },
  { id: "ring", label: "Diamond Ring", pos: "50% 55%" },
  { id: "bride", label: "Bridal", pos: "50% 20%" },
  { id: "bracelet", label: "Gold Bracelet", pos: "50% 55%" },
  { id: "necklace-set", label: "Necklace Set", pos: "50% 50%" },
  { id: "pendant", label: "Diamond Pendant", pos: "50% 60%" },
  { id: "hoop-ear", label: "Diamond Hoops", pos: "50% 45%" },
];

export const CUSTOM = "pendant";
export const STEPS = { upload: "heart-studs", style: "bride", sell: "necklace-set" };

export type Category = "Necklaces" | "Rings" | "Earrings" | "Bracelets" | "Bridal" | "Models";

export const GALLERY: { id: string; title: string; cat: Category; ratio: number }[] = [
  { id: "bride", title: "Heirloom bridal portrait", cat: "Bridal", ratio: 1.777 },
  { id: "necklace-set", title: "Necklace and earring set", cat: "Necklaces", ratio: 1.5 },
  { id: "ring", title: "Solitaire diamond ring", cat: "Rings", ratio: 1.784 },
  { id: "model-earring", title: "Leaf drop, worn", cat: "Models", ratio: 1.788 },
  { id: "bracelet", title: "Rope chain bracelet", cat: "Bracelets", ratio: 1.5 },
  { id: "pendant", title: "Solitaire pendant on satin", cat: "Necklaces", ratio: 1.333 },
  { id: "earring-red", title: "Leaf drops on velvet", cat: "Earrings", ratio: 1.562 },
  { id: "hoop-ear", title: "Diamond hoop, worn", cat: "Models", ratio: 1.5 },
  { id: "heart-studs", title: "Heart studs", cat: "Earrings", ratio: 1.079 },
  { id: "heart-ear", title: "Heart stud, worn", cat: "Models", ratio: 1.501 },
];
