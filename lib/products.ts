export type ProductCategory =
  | "everyday"
  | "extended"
  | "bridal"
  | "loungewear"
  | "mens"
  | "wellness";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  priceMin: number;
  priceMax: number;
  description: string;
  tags: string[];
}

export const categoryLabels: Record<ProductCategory, string> = {
  everyday: "Everyday Bras",
  extended: "Extended Sizes",
  bridal: "Bridal",
  loungewear: "Loungewear & Sleepwear",
  mens: "Men's",
  wellness: "Wellness & Accessories",
};

export const products: Product[] = [
  {
    id: "eb-tshirt",
    name: "T-Shirt Bra",
    category: "everyday",
    priceMin: 48,
    priceMax: 72,
    description: "Seamless, smooth — disappears under any top.",
    tags: ["T-Shirt", "Everyday"],
  },
  {
    id: "eb-lace",
    name: "Lace Underwire",
    category: "everyday",
    priceMin: 55,
    priceMax: 85,
    description: "Beautiful lace with lift and support for all-day wear.",
    tags: ["Lace", "Underwire", "Everyday"],
  },
  {
    id: "eb-wireless",
    name: "Wireless Comfort Bra",
    category: "everyday",
    priceMin: 48,
    priceMax: 68,
    description: "Cloud-soft support without an underwire.",
    tags: ["Wireless", "Comfort"],
  },
  {
    id: "ex-full-figure",
    name: "Full-Figure Underwire",
    category: "extended",
    priceMin: 52,
    priceMax: 95,
    description: "Bands 28–54, cups A–O. Expert support in your true size.",
    tags: ["Full Figure", "Extended", "Underwire"],
  },
  {
    id: "ex-minimizer",
    name: "Full-Bust Minimizer",
    category: "extended",
    priceMin: 65,
    priceMax: 110,
    description: "Redistribute volume without compression — comfortable all day.",
    tags: ["Minimizer", "Extended", "Full Bust"],
  },
  {
    id: "ex-nursing",
    name: "Nursing Bra — Extended Sizes",
    category: "extended",
    priceMin: 58,
    priceMax: 90,
    description: "One-hand clip, full support, extended sizes for every body.",
    tags: ["Nursing", "Extended", "Maternity"],
  },
  {
    id: "br-set",
    name: "Bridal Lingerie Set",
    category: "bridal",
    priceMin: 85,
    priceMax: 180,
    description: "White and ivory sets — balconette, demi, strapless options.",
    tags: ["Bridal", "Set", "White"],
  },
  {
    id: "br-robe",
    name: "Bridal Robe",
    category: "bridal",
    priceMin: 65,
    priceMax: 120,
    description: "Satin and lace robes for getting-ready photos.",
    tags: ["Bridal", "Robe", "Satin"],
  },
  {
    id: "br-shapewear",
    name: "Bridal Shapewear",
    category: "bridal",
    priceMin: 68,
    priceMax: 145,
    description: "Smooth and support under your gown without compromising comfort.",
    tags: ["Bridal", "Shapewear", "Smooth"],
  },
  {
    id: "ls-pajama",
    name: "Satin Pajama Set",
    category: "loungewear",
    priceMin: 48,
    priceMax: 90,
    description: "Luxurious satin — cool, soft, elegant for evenings in.",
    tags: ["Pajama", "Satin", "Sleep"],
  },
  {
    id: "ls-chemise",
    name: "Lace-Trim Chemise",
    category: "loungewear",
    priceMin: 38,
    priceMax: 72,
    description: "Effortlessly elegant sleepwear in extended sizes.",
    tags: ["Chemise", "Lace", "Sleep"],
  },
  {
    id: "mn-boxer",
    name: "Men's Boxer Briefs",
    category: "mens",
    priceMin: 22,
    priceMax: 48,
    description: "Premium comfort and support — S through 4XL.",
    tags: ["Boxer", "Men's", "Basics"],
  },
  {
    id: "mn-robe",
    name: "Men's Terry Robe",
    category: "mens",
    priceMin: 45,
    priceMax: 65,
    description: "Plush terry cloth — the gift they'll actually use.",
    tags: ["Robe", "Men's", "Gift"],
  },
  {
    id: "wl-massage",
    name: "Massage & Wellness",
    category: "wellness",
    priceMin: 25,
    priceMax: 125,
    description: "Trusted wellness and massage tools.",
    tags: ["Wellness", "Massage", "Self-care"],
  },
];
