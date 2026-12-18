import { getProducts } from "@/lib/fakestore";
import { getQueryClient } from "@/lib/queryClient";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import HydratedProductList from "./HydrateProductList";

export const dynamic = "force-dynamic"
export default async function SsrHydrationPage() {

  const queryClient = getQueryClient()

  await queryClient.prefetchQuery({
    queryKey: ['hydrated-products'],
    queryFn: () => getProducts(8),
  });

  return (
    <div className="space-y-2">
      <header>
      <p className="text-sm font-semibold text-indigo-600">Materi 03</p>
      <h1 className="text-2xl font-bold">Pattern: SSR Initial + Client Hydration</h1>
      </header>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <HydratedProductList/>
      </HydrationBoundary>
    </div>
  );
}
