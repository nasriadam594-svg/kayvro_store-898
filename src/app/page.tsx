import Store from "@/components/Store";
import { getStoreProducts } from "@/db/seed";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const initialProducts = await getStoreProducts();
  return <Store initialProducts={initialProducts} />;
}
