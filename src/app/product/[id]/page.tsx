import ProductDetail from "@/features/products/components/productDetail";

export const metadata = {
  title: "Product Specs - LuxeShop",
  description: "View item specifications and reviews",
};

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ProductDetail id={id} />;
}
