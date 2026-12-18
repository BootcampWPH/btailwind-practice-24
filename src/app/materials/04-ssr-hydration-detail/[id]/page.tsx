import { getProductById } from "@/lib/fakestore"
import { getQueryClient } from "@/lib/queryClient"
import { dehydrate, HydrationBoundary } from "@tanstack/react-query"
import Link from "next/link"
import ProductDetailClient from "./ProductDetailClient"






export default async function ProductDetailPage({params,}:Readonly<{params:Promise<{id:string}>}>) {
  const {id} = await params

  const queryClient = getQueryClient()
  await queryClient.prefetchQuery({
    queryKey:['product', id],
    queryFn:() => getProductById(id)
  })


  return (
    <div className="space-y-4">
      <Link href='/materials/04-ssr-hydration-detail' className="text-sm text-indigo-600 hover:underline">
        Kembali ke daftar
      </Link>

      <HydrationBoundary state={dehydrate(queryClient)}>
        <ProductDetailClient id={id}/>
      </HydrationBoundary>
    </div>
  )
}
