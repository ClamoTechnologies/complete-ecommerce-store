import getBillboard from "@/actions/getBillboard";
import getProducts from "@/actions/getProducts";
import Billboard from "@/components/Billboard";
import ProductList from "@/components/ProductList";
import Container from "@/components/ui/Container";

// Revalidate the page on every request, purge cache & fetch latest data
export const revalidate = 0;

export default async function HomePage() {

  // Fetch featured products
  const products = await getProducts({ isFeatured: true });

  // Load required billboard ID from environment variables
  const billboardId = process.env.BILLBOARD_ID;

  // Enforce runtime safety: fail early if BILLBOARD_ID is misconfigured
  if (!billboardId) {
    throw new Error("Missing BILLBOARD_ID environment variable.");
  }

  // Fetch billboard
  const billboard = await getBillboard(billboardId);

  return (
    <Container>
      <div className="space-y-10 pb-10">
        <Billboard data={billboard} />
        <div className="flex flex-col gap-y-8 px-4 sm:px-6 lg:px-8">
          <ProductList title="Featured Products" items={products} />
        </div>
      </div>
    </Container>
  )
}
