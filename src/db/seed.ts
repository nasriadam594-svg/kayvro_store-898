import { db } from "@/db";
import {
  GOTHIC_SET_IMAGES,
  STREET_SET_IMAGES,
  PONY_SET_IMAGES,
  GOTHIC_ZIP_VARIANTS,
  PONY_ZIP_VARIANTS,
  SAV_ZIP_VARIANTS,
  products,
  SEED_PRODUCTS,
} from "@/db/schema";

const catalog = SEED_PRODUCTS.map((p) => ({
  ...p,
  colors: p.colors ?? [],
  colorImages: p.colorImages ?? {},
  sizes: p.sizes ?? [],
  galleryImages: p.galleryImages ?? [],
}));

type LinkedStyle = {
  title: string;
  variants: Record<string, { color: string; image: string; preview: string }>;
};

function fullSet(title: string, blackSku: string, greySku: string, images: { Black: string; Grey: string }, preview: string): LinkedStyle {
  return {
    title,
    variants: {
      [blackSku]: { color: "Black", image: images.Black, preview: `${preview}-black` },
      [greySku]: { color: "Grey", image: images.Grey, preview: `${preview}-grey` },
    },
  };
}

// The first SKU supplies the default photo. Each option keeps its own stock ID and price.
const linkedStyles: LinkedStyle[] = [
  { title: "STWD. Veste", variants: SAV_ZIP_VARIANTS },
  { title: "Synical zipup oversized", variants: GOTHIC_ZIP_VARIANTS },
  { title: "KV-H09 — Pony Zip Hoodie", variants: PONY_ZIP_VARIANTS },
  fullSet("Synical ensemble oversize", "KV-S03", "KV-S04", GOTHIC_SET_IMAGES, "gothic"),
  fullSet("Stussy ensemble oversize", "KV-S05", "KV-S06", STREET_SET_IMAGES, "street"),
  fullSet("Polo oversize ensemble", "KV-S07", "KV-S08", PONY_SET_IMAGES, "pony"),
];

/** Seeds the catalog once if the table is empty; preserves stored colors/options afterwards. */
async function ensureProducts() {
  let rows = await db.select().from(products).orderBy(products.id);
  if (rows.length === 0) {
    await db.insert(products).values(catalog);
    return db.select().from(products).orderBy(products.id);
  }
  const existingSkus = new Set(rows.map((r) => r.sku ?? r.name.split(" — ")[0]));
  const missing = catalog.filter((p) => !existingSkus.has(p.sku));
  if (missing.length > 0) {
    await db.insert(products).values(missing);
    rows = await db.select().from(products).orderBy(products.id);
  }
  return rows;
}

/** Use the same grouped catalog for the storefront and the products API. */
export async function getStoreProducts() {
  const rows = await ensureProducts().catch((error) => {
    console.error("Using fallback catalog", error);
    return catalog.map((p, i) => ({
      ...p,
      id: i + 1,
      badge: "",
      description: "Premium streetwear piece — high quality, comfort, limited drop. Made for those who move different.",
    }));
  });

  // Match by SKU column (with legacy name fallback).
  const bySku = new Map(rows.map((p) => [p.sku ?? p.name.split(" — ")[0], p]));
  const groupedIds = new Set<number>();
  const cards = linkedStyles.flatMap(({ title, variants }) => {
    const options = Object.entries(variants).flatMap(([sku, variant]) => {
      const stock = bySku.get(sku);
      return stock ? [{ sku, stock, ...variant }] : [];
    });
    const [primary, ...others] = options;
    if (!primary) return [];
    for (const { stock } of others) groupedIds.add(stock.id);

    return [{
      ...primary.stock,
      name: title,
      image: primary.image,
      colors: options.map((v) => v.color),
      colorImages: Object.fromEntries(options.map((v) => [v.color, v.image])),
      colorVariants: Object.fromEntries(options.map(({ color, stock, preview }) => [
        color,
        { id: stock.id, name: stock.name, price: stock.price, preview: `/products/${preview}.jpg` },
      ])),
    }];
  });

  return rows
    .filter((p) => !groupedIds.has(p.id))
    .map((p) => cards.find((card) => card.id === p.id) ?? p);
}
