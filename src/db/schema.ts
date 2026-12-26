import { pgTable, serial, text, integer, timestamp, jsonb } from "drizzle-orm/pg-core";

// All catalog photos are self-hosted in /public/products so the site works offline
// after cloning from GitHub (no dependency on external image hosting).
function asset(sku: string, suffix = "") {
  return `/products/${sku}${suffix}.jpg`;
}


export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  sku: text("sku"),
  name: text("name").notNull(),
  price: integer("price").notNull().default(5000),
  category: text("category").notNull(), // hoodies | tshirt | pants | ensemble
  image: text("image").notNull(),
  colors: jsonb("colors").$type<string[]>().default([]),
  colorImages: jsonb("color_images").$type<Record<string, string>>().default({}),
  sizes: jsonb("sizes").$type<string[]>().default([]),
  galleryImages: jsonb("gallery_images").$type<Array<{ label: string; image: string }>>().default([]),
  badge: text("badge").default(""),
  description: text("description").default(
    "Premium streetwear piece — high quality, comfort, limited drop. Made for those who move different."
  ),
  createdAt: timestamp("created_at").defaultNow(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  orderNumber: text("order_number").notNull().unique(),
  customerName: text("customer_name").notNull(),
  phone: text("phone").notNull(),
  wilaya: text("wilaya").notNull(),
  commune: text("commune").notNull(),
  address: text("address").notNull(),
  total: integer("total").notNull(),
  deliveryMode: text("delivery_mode").notNull().default("home"), // home | desk
  deliveryFee: integer("delivery_fee").notNull().default(0),
  status: text("status").notNull().default("new"), // new | confirmed | shipped | delivered | cancelled
  rawMessage: text("raw_message"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id")
    .notNull()
    .references(() => orders.id),
  productId: integer("product_id"),
  productName: text("product_name").notNull(),
  price: integer("price").notNull(),
  qty: integer("qty").notNull().default(1),
  size: text("size").default("L"),
  color: text("color"),
});

export type Product = typeof products.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;

export const GOTHIC_SET_IMAGES = {
  Black: "/products/KV-S03-black.jpg",
  Grey: "/products/KV-S04.jpg",
};

export const STREET_SET_IMAGES = {
  Black: "/products/KV-S05-black.jpg",
  Grey: "/products/KV-S06.jpg",
};

export const PONY_SET_IMAGES = {
  Black: "/products/KV-S07-black.jpg",
  Grey: "/products/KV-S08.jpg",
};

export const GOTHIC_ZIP_VARIANTS = {
  "KV-H08": {
    color: "Black",
    image: "/products/KV-H08-black.jpg",
    preview: "gothic-zip-black",
  },
  "KV-H13": {
    color: "Grey",
    image: "/products/KV-H13.jpg",
    preview: "gothic-zip-grey",
  },
};

export const PONY_ZIP_VARIANTS = {
  "KV-H09": {
    color: "Grey",
    image: "/products/KV-H09-grey.jpg",
    preview: "pony-zip-grey",
  },
  "KV-H12": {
    color: "Black",
    image: "/products/KV-H12.jpg",
    preview: "pony-zip-black",
  },
};

// The grey hoodies differ by the logo, so the order color includes both details.
export const SAV_ZIP_VARIANTS = {
  "KV-H06": {
    color: "Grey / White Logo",
    image: "/products/KV-H06-grey---white-logo.jpg",
    preview: "sav-grey-white",
  },
  "KV-H10": {
    color: "Black / White Logo",
    image: "/products/KV-H10.jpg",
    preview: "sav-black-white",
  },
  "KV-H11": {
    color: "Grey / Black Logo",
    image: "/products/KV-H11.jpg",
    preview: "sav-grey-black",
  },
};

function hoodiePhotos(variants: Record<string, { color: string; image: string }>) {
  const options = Object.values(variants);
  return {
    image: options[0].image,
    colors: options.map((v) => v.color),
    colorImages: Object.fromEntries(options.map((v) => [v.color, v.image])),
  };
}



export const MONEY_TSHIRT_VIEWS = [
  { label: "Front", image: "/products/tshirt-money-front.jpg" },
  { label: "Back", image: "/products/tshirt-money-back.jpg" },
];

export const SEED_PRODUCTS: Array<{
  sku: string;
  name: string;
  price: number;
  category: string;
  image: string;
  colors?: string[];
  colorImages?: Record<string, string>;
  sizes?: string[];
  galleryImages?: Array<{ label: string; image: string }>;
}> = [
  {
    sku: "KV-H01",
    name: "Oversized hoodie",
    price: 3400,
    category: "hoodies",
    image: "/products/KV-H01-black.jpg",
    colors: ["Black", "Navy Blue", "Pink", "Sky Blue", "Dark Brown"],
    colorImages: {
      Black: "/products/KV-H01-black.jpg",
      "Navy Blue": "/products/KV-H01-navy-blue.jpg",
      Pink: "/products/KV-H01-pink.jpg",
      "Sky Blue": "/products/KV-H01-sky-blue.jpg",
      "Dark Brown": "/products/KV-H01-dark-brown.jpg",
    },
  },
  { sku: "KV-H02", name: "Good Ideas oversized hoodie", price: 4400, category: "hoodies", image: "/products/KV-H02.jpg", colors: ["Black", "White"] },
  {
    sku: "KV-H03",
    name: "Synical Oversized Hoodie",
    price: 4500,
    category: "hoodies",
    image: "/products/KV-H03-pink.jpg",
    colors: ["Pink", "Navy Blue", "Sky Blue", "Black"],
    colorImages: {
      Pink: "/products/KV-H03-pink.jpg",
      "Navy Blue": "/products/KV-H03-navy-blue.jpg",
      "Sky Blue": "/products/KV-H03-sky-blue.jpg",
      Black: "/products/KV-H03-black.jpg",
    },
  },
  { sku: "KV-H04", name: "KV-H04 — Black Zip Hoodie", price: 4500, category: "hoodies", image: "/products/KV-H04.jpg" },
  {
    sku: "KV-H06",
    name: "STWD. Veste",
    price: 3200,
    category: "hoodies",
    ...hoodiePhotos(SAV_ZIP_VARIANTS),
  },
  { sku: "KV-H07", name: "STWD. Oversized hoodie", price: 4200, category: "hoodies", image: "/products/KV-H07.jpg" },
  { sku: "KV-P01", name: "KV-P01 — Drowning Pants", price: 3900, category: "pants", image: "/products/KV-P01.jpg" },
  { sku: "KV-P02", name: "Stussy Baggy jooger", price: 3300, category: "pants", image: "/products/KV-P02.jpg", colors: ["Black", "White"] },
  { sku: "KV-P03", name: "Dreams Future baggy jogger", price: 3900, category: "pants", image: "/products/KV-P03.jpg" },
  { sku: "KV-P04", name: "KV-P04 — Blossom Pants", price: 4900, category: "pants", image: "/products/KV-P04.jpg" },
  { sku: "KV-P05", name: "Baggy jogger", price: 3900, category: "pants", image: "/products/KV-P05.jpg" },
  { sku: "KV-P06", name: "Baggy jogger", price: 3900, category: "pants", image: "/products/KV-P06.jpg" },
  { sku: "KV-P07", name: "Spider noir Baggy jogger", price: 3700, category: "pants", image: "/products/KV-P07.jpg" },
  { sku: "KV-S01", name: "STWD. ensemble", price: 5900, category: "ensemble", image: "/products/KV-S01.jpg", colors: ["Black", "White"] },
  {
    sku: "KV-H08",
    name: "Synical zipup oversized",
    price: 3900,
    category: "hoodies",
    ...hoodiePhotos(GOTHIC_ZIP_VARIANTS),
  },
  {
    sku: "KV-H09",
    name: "KV-H09 — Pony Zip Hoodie Grey",
    price: 3200,
    category: "hoodies",
    ...hoodiePhotos(PONY_ZIP_VARIANTS),
  },
  { sku: "KV-H10", name: "STWD. Veste", price: 3200, category: "hoodies", image: SAV_ZIP_VARIANTS["KV-H10"].image },
  { sku: "KV-H11", name: "STWD. Veste", price: 3200, category: "hoodies", image: SAV_ZIP_VARIANTS["KV-H11"].image },
  { sku: "KV-H12", name: "KV-H12 — Pony Zip Hoodie Black", price: 3200, category: "hoodies", image: PONY_ZIP_VARIANTS["KV-H12"].image },
  { sku: "KV-H13", name: "Synical zipup oversized", price: 3900, category: "hoodies", image: GOTHIC_ZIP_VARIANTS["KV-H13"].image },
  {
    sku: "KV-S03",
    name: "Synical ensemble oversize",
    price: 6900,
    category: "ensemble",
    image: GOTHIC_SET_IMAGES.Black,
    colors: Object.keys(GOTHIC_SET_IMAGES),
    colorImages: GOTHIC_SET_IMAGES,
  },
  { sku: "KV-S04", name: "Synical ensemble oversize", price: 6900, category: "ensemble", image: GOTHIC_SET_IMAGES.Grey },
  {
    sku: "KV-S05",
    name: "Stussy ensemble oversize",
    price: 6900,
    category: "ensemble",
    image: STREET_SET_IMAGES.Black,
    colors: Object.keys(STREET_SET_IMAGES),
    colorImages: STREET_SET_IMAGES,
  },
  { sku: "KV-S06", name: "Stussy ensemble oversize", price: 6900, category: "ensemble", image: STREET_SET_IMAGES.Grey },
  { sku: "KV-P08", name: "KV-P08 — Grey OCS Baggy Pants", price: 3900, category: "pants", image: "/products/KV-P08.jpg" },
  {
    sku: "KV-S07",
    name: "Polo oversize ensemble",
    price: 6900,
    category: "ensemble",
    image: PONY_SET_IMAGES.Black,
    colors: Object.keys(PONY_SET_IMAGES),
    colorImages: PONY_SET_IMAGES,
  },
  { sku: "KV-S08", name: "Polo oversize ensemble", price: 6900, category: "ensemble", image: PONY_SET_IMAGES.Grey },
  {
    sku: "KV-T01",
    name: "Money T-shirt oversized",
    price: 1800,
    category: "tshirt",
    image: MONEY_TSHIRT_VIEWS[0].image,
    sizes: ["S", "M"],
    galleryImages: MONEY_TSHIRT_VIEWS,
  },
  {
    sku: "KV-T02",
    name: "T-shirt polo oversized",
    price: 1800,
    category: "tshirt",
    image: "/products/tshirt-pony-white.jpg",
    sizes: ["S", "M"],
  },
];
