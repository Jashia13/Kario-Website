export interface Product {
  id: string;
  name: string;
  price: number;
  salePrice?: number;
  category: string;
  description: string;
  image: string;
  badge?: string;
}

export const products: Product[] = [
  {
    id: "muscle-fit-navy-shirt",
    name: "Muscle Fit Navy Blue Shirt",
    price: 38,
    category: "Shirts",
    description:
      "Clean navy premium cotton that fits close without restricting. Tailored for a sharp, confident shape that moves with you throughout the day.",
    image: "/images/products/navy-shirt.webp",
  },
  {
    id: "dark-green-blazer",
    name: "Dark Green Tailored Blazer",
    price: 89,
    category: "Jackets",
    description:
      "Deep forest green with structured shoulders and a slim, modern cut. Italian wool blend that sits sharp and holds its shape from morning to evening.",
    image: "/images/products/green-blazer.webp",
  },
  {
    id: "off-white-slim-chino",
    name: "Off-White Slim Fit Chino",
    price: 55,
    salePrice: 42,
    category: "Trousers",
    description:
      "A clean off-white chino with a slim, tapered leg. Versatile enough to dress up or keep casual — made to earn its place in your regular rotation.",
    image: "/images/products/off-white-chino.webp",
    badge: "Sale",
  },
  {
    id: "cable-knit-quarter-zip",
    name: "Cable-Knit Quarter Zip Beige",
    price: 62,
    category: "Knitwear",
    description:
      "A textured cable-knit quarter-zip in warm beige. Comfortable layering piece that looks considered without overthinking it.",
    image: "/images/products/beige-quarter-zip.webp",
  },
  {
    id: "blue-straight-jeans",
    name: "Blue Straight Fit Jeans",
    price: 48,
    category: "Jeans",
    description:
      "Medium blue wash Japanese stretch denim that breaks in fast and stays comfortable all day. Straight leg cut sits clean from hip to ankle.",
    image: "/images/products/blue-jeans.webp",
  },
  {
    id: "jacquard-knit-sweater",
    name: "Jacquard Knit Sweater Dark Grey",
    price: 57,
    category: "Knitwear",
    description:
      "A tonal jacquard knit in deep grey with subtle texture. Understated and clean — the kind of piece that works harder than it looks.",
    image: "/images/products/grey-sweater.webp",
  },
  {
    id: "white-oxford-shirt",
    name: "White Oxford Slim Fit Shirt",
    price: 42,
    category: "Shirts",
    description:
      "A crisp white Oxford in 100% cotton with a button-down collar and clean finish. The kind of shirt that anchors an outfit without demanding attention.",
    image: "/images/products/white-oxford-shirt.webp",
    badge: "New",
  },
  {
    id: "camel-wool-overcoat",
    name: "Camel Wool Overcoat",
    price: 135,
    category: "Jackets",
    description:
      "Long-line single-breasted overcoat in warm camel wool. Structured shoulders, clean lapels, and a slim silhouette that looks right over everything.",
    image: "/images/products/camel-overcoat.webp",
    badge: "New",
  },
  {
    id: "charcoal-slim-chino",
    name: "Charcoal Slim Fit Chino",
    price: 52,
    category: "Trousers",
    description:
      "Dark charcoal cotton twill in a slim, tapered cut. Smart enough for the office, relaxed enough for the weekend — a dependable second pair.",
    image: "/images/products/charcoal-chino.webp",
    badge: "New",
  },
  {
    id: "white-leather-sneakers",
    name: "White Leather Low-Top Sneakers",
    price: 85,
    category: "Shoes",
    description:
      "Clean white leather upper with a minimal sole profile. The kind of sneaker that works as hard as your wardrobe needs it to — with jeans, chinos, or trousers.",
    image: "/images/products/white-sneakers.webp",
    badge: "New",
  },
  {
    id: "black-suede-derby",
    name: "Black Suede Derby Shoes",
    price: 115,
    category: "Shoes",
    description:
      "A classic derby in black suede with open lacing and a leather sole. Versatile enough for smart casual, sharp enough for formal. Built to last and improve with age.",
    image: "/images/products/black-derby-shoes.webp",
    badge: "New",
  },
  {
    id: "tan-leather-loafers",
    name: "Tan Leather Penny Loafers",
    price: 98,
    category: "Shoes",
    description:
      "Warm tan leather with a clean penny slot and leather sole. Slip them on with slim chinos or jeans and the outfit is done. No effort required.",
    image: "/images/products/tan-loafers.webp",
    badge: "New",
  },
  {
    id: "black-leather-belt",
    name: "Black Full-Grain Leather Belt",
    price: 42,
    category: "Belts",
    description:
      "Full-grain black leather with a classic silver pin buckle. Clean stitching, solid construction, and the kind of finish that doesn't scratch or fade.",
    image: "/images/products/black-leather-belt.webp",
  },
  {
    id: "tan-leather-belt",
    name: "Tan Leather Belt",
    price: 38,
    category: "Belts",
    description:
      "Warm tan leather with a gold buckle and clean finish. Works equally well with chinos and jeans. A straightforward belt done properly.",
    image: "/images/products/tan-leather-belt.webp",
  },
  {
    id: "cotton-boxer-briefs",
    name: "Cotton Boxer Briefs — 3 Pack",
    price: 32,
    category: "Underwear",
    description:
      "Three pairs in navy, grey, and black. Soft cotton blend with a supportive fit and flat waistband. The kind of underwear you stop thinking about after the first wear.",
    image: "/images/products/boxer-briefs.webp",
  },
  {
    id: "stretch-cotton-trunks",
    name: "Stretch Cotton Trunks",
    price: 18,
    category: "Underwear",
    description:
      "A single pair in charcoal grey. Four-way stretch cotton that moves with you all day. Low-profile waistband, clean cut, nothing unnecessary.",
    image: "/images/products/stretch-trunks.webp",
  },
];

export const categories = ["All", ...new Set(products.map((p) => p.category))];
