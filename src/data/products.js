// src/data/products.js

export const CATEGORIES = [
  {
    id: "furniture",
    name: "Furniture",
    count: 24,
    description:
      "Statement sofas, dining tables, and bedroom pieces that redefine the architecture of your space.",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80&auto=format",
  },
  {
    id: "chandeliers",
    name: "Chandeliers",
    count: 18,
    description:
      "Cascading crystal and sculpted metal light fixtures that become the centrepiece of every room.",
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=1200&q=80&auto=format",
  },
  {
    id: "decor",
    name: "Decor Pieces",
    count: 36,
    description:
      "Sculptural vases, art objects and curated accessories that complete the narrative of a considered interior.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80&auto=format",
  },
  {
    id: "appliances",
    name: "Appliances",
    count: 42,
    description:
      "Premium kitchen and home appliances where function is elevated to an art form.",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80&auto=format",
  },
];

export const PRODUCTS = [
  // FURNITURE
  {
    id: 0,
    name: "Sorrento Sectional Sofa",
    category: "Furniture",
    categoryId: "furniture",
    price: 2850000,
    featured: true,
    span: "wide",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1400&q=80&auto=format",
    description:
      "A statement of Italian craftsmanship. The Sorrento sectional is upholstered in hand-selected velvet with solid walnut legs. Each curve is considered, each seam deliberate.",
    specs: [
      ["Material", "Italian velvet, solid walnut"],
      ["Dimensions", "320 × 200 × 85 cm"],
      ["Colours", "Ivory, Slate, Cognac"],
      ["Lead time", "4–6 weeks"],
      ["Origin", "Curated, Italy"],
    ],
  },
  {
    id: 1,
    name: "Veneto 8-Seater Dining Set",
    category: "Furniture",
    categoryId: "furniture",
    price: 5400000,
    featured: true,
    span: "wide",
    image:
      "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?w=1400&q=80&auto=format",
    description:
      "The Veneto dining table in solid walnut seats eight with authority. Paired with hand-stitched leather chairs, this is the room's first and final statement.",
    specs: [
      ["Table", "Solid American walnut"],
      ["Chairs", "Full-grain leather, steel"],
      ["Table size", "300 × 120 × 76 cm"],
      ["Chairs included", "8 × dining chairs"],
      ["Lead time", "6–8 weeks"],
    ],
  },
  {
    id: 2,
    name: "Osaka Platform Bed",
    category: "Furniture",
    categoryId: "furniture",
    price: 1980000,
    span: "normal",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1000&q=80&auto=format",
    description:
      "Low-profile platform bed in smoked oak with integrated bedside shelves. Minimalism at its most considered — every detail earns its place.",
    specs: [
      ["Material", "Smoked oak, brushed steel"],
      ["Size", "King / Super King"],
      ["Height", "28 cm floor clearance"],
      ["Lead time", "5–7 weeks"],
    ],
  },
  {
    id: 3,
    name: "Arco Lounge Chair",
    category: "Furniture",
    categoryId: "furniture",
    price: 920000,
    span: "normal",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1000&q=80&auto=format",
    description:
      "A sculptural lounge chair with organically curved shell in moulded fibreglass and premium boucle upholstery. The chair that anchors every reading corner.",
    specs: [
      ["Material", "Fibreglass shell, boucle fabric"],
      ["Dimensions", "82 × 76 × 88 cm"],
      ["Colours", "Cream, Charcoal, Terracotta"],
      ["Lead time", "3–4 weeks"],
    ],
  },
  {
    id: 4,
    name: "Meridian Bookshelf",
    category: "Furniture",
    categoryId: "furniture",
    price: 740000,
    span: "normal",
    image:
      "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=1000&q=80&auto=format",
    description:
      "An open bookshelf in blackened steel with solid brass shelf pins. Industrial restraint meets domestic warmth.",
    specs: [
      ["Material", "Blackened steel, brass"],
      ["Dimensions", "200 × 40 × 220 cm"],
      ["Shelves", "5 adjustable"],
      ["Lead time", "2–3 weeks"],
    ],
  },
  {
    id: 5,
    name: "Como Coffee Table",
    category: "Furniture",
    categoryId: "furniture",
    price: 680000,
    span: "normal",
    image:
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=1000&q=80&auto=format",
    description:
      "A travertine-topped coffee table on a hand-welded iron base. The natural veining of each slab is unique — no two tables are identical.",
    specs: [
      ["Top", "Italian travertine"],
      ["Base", "Hand-welded iron, matte black"],
      ["Dimensions", "120 × 60 × 38 cm"],
      ["Lead time", "4–5 weeks"],
    ],
  },

  // CHANDELIERS
  {
    id: 6,
    name: "Murano Crystal Cascade",
    category: "Chandeliers",
    categoryId: "chandeliers",
    price: 4200000,
    featured: true,
    span: "tall",
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=900&q=80&auto=format",
    description:
      "Hand-blown Murano glass spheres suspended in cascading formation. Each piece is unique — no two are identical.",
    specs: [
      ["Material", "Murano glass, brass"],
      ["Diameter", "120 cm"],
      ["Bulbs", "12 × G9 LED included"],
      ["Installation", "Included"],
      ["Origin", "Murano, Italy"],
    ],
  },
  {
    id: 7,
    name: "Noir Geometric Pendant",
    category: "Chandeliers",
    categoryId: "chandeliers",
    price: 1850000,
    span: "normal",
    image:
      "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=900&q=80&auto=format",
    description:
      "A bold geometric chandelier in matte black powder-coated steel. Angular, architectural, and entirely commanding.",
    specs: [
      ["Material", "Powder-coated steel"],
      ["Finish", "Matte black"],
      ["Diameter", "90 cm"],
      ["Bulbs", "8 × E27 LED included"],
    ],
  },
  {
    id: 8,
    name: "Celeste Brass Ring Light",
    category: "Chandeliers",
    categoryId: "chandeliers",
    price: 2100000,
    span: "normal",
    image:
      "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=900&q=80&auto=format",
    description:
      "Concentric brass rings suspending warm Edison bulbs. A piece that references both modernist architecture and the grandeur of classical ballrooms.",
    specs: [
      ["Material", "Solid brass, polished"],
      ["Diameter", "100 cm"],
      ["Rings", "3 concentric"],
      ["Bulbs", "16 × ST64 Edison"],
    ],
  },
  {
    id: 9,
    name: "Aurora Crystal Drop",
    category: "Chandeliers",
    categoryId: "chandeliers",
    price: 3600000,
    span: "normal",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80&auto=format",
    description:
      "Thousands of hand-cut crystal drops cascading from a polished chrome frame. The Aurora scatters light across the room like a private galaxy.",
    specs: [
      ["Material", "Lead crystal, chrome"],
      ["Diameter", "110 cm"],
      ["Drop length", "140 cm"],
      ["Bulbs", "6 × G9 LED included"],
    ],
  },
  {
    id: 10,
    name: "Sputnik Brass Chandelier",
    category: "Chandeliers",
    categoryId: "chandeliers",
    price: 1400000,
    span: "normal",
    image:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=900&q=80&auto=format",
    description:
      "Inspired by mid-century Sputnik designs but refined for the contemporary interior. Brushed gold arms radiate outward in perfect symmetry.",
    specs: [
      ["Material", "Brushed gold steel"],
      ["Diameter", "75 cm"],
      ["Arms", "24 directional"],
      ["Bulbs", "24 × G4 LED included"],
    ],
  },
  {
    id: 11,
    name: "Wabi Woven Pendant",
    category: "Chandeliers",
    categoryId: "chandeliers",
    price: 890000,
    span: "normal",
    image:
      "https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=900&q=80&auto=format",
    description:
      "Hand-woven rattan pendant light that diffuses warm, dappled light through its organic lattice. A celebration of craft and natural material.",
    specs: [
      ["Material", "Natural rattan, brass fittings"],
      ["Diameter", "65 cm"],
      ["Height", "55 cm"],
      ["Bulb", "1 × E27 LED recommended"],
    ],
  },

  // DECOR
  {
    id: 12,
    name: "Onyx Sculptural Vase",
    category: "Decor Pieces",
    categoryId: "decor",
    price: 380000,
    span: "normal",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80&auto=format",
    description:
      "Carved from a single block of Nigerian black onyx. Its organic silhouette challenges the boundary between vessel and sculpture.",
    specs: [
      ["Material", "Nigerian black onyx"],
      ["Height", "62 cm"],
      ["Weight", "4.2 kg"],
      ["Edition", "Limited, 40 pieces"],
    ],
  },
  {
    id: 13,
    name: "Arc Brushed Brass Floor Lamp",
    category: "Decor Pieces",
    categoryId: "decor",
    price: 620000,
    span: "normal",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80&auto=format",
    description:
      "The arc floor lamp in brushed brass redefines ambient light. Its sweeping form draws the eye upward before delivering a warm, focused pool of light.",
    specs: [
      ["Material", "Solid brass, brushed"],
      ["Height", "185 cm"],
      ["Shade", "Ivory linen"],
      ["Bulb", "E27, 8W LED included"],
    ],
  },
  {
    id: 14,
    name: "Terrazzo Side Table",
    category: "Decor Pieces",
    categoryId: "decor",
    price: 290000,
    span: "normal",
    image:
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&q=80&auto=format",
    description:
      "A hand-poured terrazzo side table with embedded marble chips in warm earth tones. Both functional and deeply decorative.",
    specs: [
      ["Material", "Terrazzo, steel base"],
      ["Diameter", "45 cm"],
      ["Height", "55 cm"],
      ["Finish", "Polished, sealed"],
    ],
  },
  {
    id: 15,
    name: "Marble Bookend Pair",
    category: "Decor Pieces",
    categoryId: "decor",
    price: 145000,
    span: "normal",
    image:
      "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=800&q=80&auto=format",
    description:
      "Solid Carrara marble bookends in geometric form. The kind of object that elevates a shelf from storage to gallery.",
    specs: [
      ["Material", "Carrara marble"],
      ["Dimensions", "12 × 8 × 18 cm each"],
      ["Weight", "1.8 kg each"],
      ["Sold as", "Pair"],
    ],
  },
  {
    id: 16,
    name: "Linen Wall Hanging",
    category: "Decor Pieces",
    categoryId: "decor",
    price: 220000,
    span: "normal",
    image:
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&q=80&auto=format",
    description:
      "Hand-loomed linen wall textile with natural fringe. Each piece is woven individually — the slight variations in texture are intentional and celebrated.",
    specs: [
      ["Material", "Natural linen, driftwood rod"],
      ["Dimensions", "80 × 120 cm"],
      ["Colours", "Natural, Ecru, Charcoal"],
      ["Edition", "Hand-woven, limited"],
    ],
  },
  {
    id: 17,
    name: "Ceramic Candle Collection",
    category: "Decor Pieces",
    categoryId: "decor",
    price: 95000,
    span: "normal",
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80&auto=format",
    description:
      "A set of three hand-thrown ceramic candle holders in graduated heights. The organic imperfections of the glaze make each set one of a kind.",
    specs: [
      ["Material", "Stoneware ceramic, soy wax"],
      ["Heights", "8 cm, 12 cm, 18 cm"],
      ["Burn time", "40 hrs each"],
      ["Scents", "Oud, Sandalwood, Vetiver"],
    ],
  },

  // APPLIANCES
  {
    id: 18,
    name: "Smeg Retro Refrigerator",
    category: "Appliances",
    categoryId: "appliances",
    price: 1650000,
    featured: true,
    span: "normal",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80&auto=format",
    description:
      "The Smeg FAB32 in cream white. An icon of Italian industrial design — where refrigeration becomes a statement piece in its own right.",
    specs: [
      ["Capacity", "331 litres"],
      ["Finish", "Cream white, chrome trim"],
      ["Energy rating", "A++"],
      ["Dimensions", "60 × 72 × 192 cm"],
    ],
  },
  {
    id: 19,
    name: "La Marzocco Espresso Machine",
    category: "Appliances",
    categoryId: "appliances",
    price: 2800000,
    span: "normal",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80&auto=format",
    description:
      "The La Marzocco Linea Mini — professional-grade espresso in a domestic body. Stainless steel and brass construction. For those who refuse to compromise on coffee.",
    specs: [
      ["Boiler", "Dual boiler, PID controlled"],
      ["Pressure", "9 bar extraction"],
      ["Material", "Stainless steel, brass"],
      ["Origin", "Florence, Italy"],
    ],
  },
  {
    id: 20,
    name: "Miele Induction Cooktop",
    category: "Appliances",
    categoryId: "appliances",
    price: 1200000,
    span: "normal",
    image:
      "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=80&auto=format",
    description:
      "Flush-mount induction cooktop in ceramic glass. Invisible controls, invisible seams. Cooking as a design act.",
    specs: [
      ["Zones", "4 induction zones"],
      ["Control", "Touch slider"],
      ["Dimensions", "76 × 52 cm"],
      ["Power", "7.4 kW total"],
    ],
  },
  {
    id: 21,
    name: "Dyson Airwrap Complete",
    category: "Appliances",
    categoryId: "appliances",
    price: 420000,
    span: "normal",
    image:
      "https://images.unsplash.com/photo-1585515320310-259814833e62?w=800&q=80&auto=format",
    description:
      "The complete Dyson Airwrap set. Engineering and design so refined it belongs on display, not in a drawer.",
    specs: [
      ["Attachments", "6 styling heads"],
      ["Technology", "Coanda air effect"],
      ["Voltage", "Universal"],
      ["Finish", "Nickel / Copper"],
    ],
  },
  {
    id: 22,
    name: "Vitamix Ascent Blender",
    category: "Appliances",
    categoryId: "appliances",
    price: 380000,
    span: "normal",
    image:
      "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=800&q=80&auto=format",
    description:
      "The Vitamix A3500 in brushed stainless. Five programme settings, self-cleaning, and a 10-year warranty. The apex of kitchen appliance engineering.",
    specs: [
      ["Motor", "2.2 HP peak"],
      ["Container", "2L low-profile"],
      ["Controls", "Touchscreen, 5 programmes"],
      ["Warranty", "10 years"],
    ],
  },
  {
    id: 23,
    name: "Sub-Zero Wine Cooler",
    category: "Appliances",
    categoryId: "appliances",
    price: 2200000,
    span: "normal",
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80&auto=format",
    description:
      "A 147-bottle Sub-Zero wine cooler with dual temperature zones and UV-resistant glass door. For the collection that deserves proper custody.",
    specs: [
      ["Capacity", "147 bottles"],
      ["Zones", "Dual temperature"],
      ["Glass", "UV-resistant, argon-filled"],
      ["Dimensions", "60 × 61 × 212 cm"],
    ],
  },
];

export const getProductsByCategory = (categoryId) =>
  PRODUCTS.filter((p) => p.categoryId === categoryId);

export const FEATURED_PRODUCTS = [
  PRODUCTS.find((p) => p.id === 0),
  PRODUCTS.find((p) => p.id === 6),
  PRODUCTS.find((p) => p.id === 12),
  PRODUCTS.find((p) => p.id === 13),
  PRODUCTS.find((p) => p.id === 1),
];
