"use client"
import { getProducts } from "@/lib/fakestore";
import { Product } from "@/types/product.types";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";

export default function HydratedProductList() {
  const { data, isPending, isFetching, isError, error, refetch, dataUpdatedAt } = useQuery<Product[], Error>({
    queryKey: ['hydrated-products'],
    queryFn: () => getProducts(8),
  });

  if (isPending) return <p className="rounded bg-slate-100 p-4">Memuat Produk...</p>;

  if (isError)
    return <p className="rounded bg-red-50 text-red-700">Terjadi kesalahan: {error.message}</p>;

   const updatedAt = new Date(dataUpdatedAt).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta', hour12:false });


   return (
     <section className="space-y-4">
       <div className="flex flex-wrap items-center gap-3 text-sm">
         <button
           onClick={() => refetch()}
           disabled={isFetching}
           className="rounded-md bg-indigo-600 px-3 py-1.5 text-white disabled:opacity-50"
         >
           {isFetching ? 'Memperbarui' : 'Refetch di client'}
         </button>
         <span className="text-slate-500">Data terakhir diperbarui: {updatedAt}</span>
       </div>

       <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
         {data.map((p) => (
           <article
             key={p.id}
             className="flex flex-col rounded-lg border border-slate-200 bg-white p-4"
           >
             <div className="relative h-40 w-full">
               <Image
                 src={p.image}
                 alt={p.title}
                 fill
                 sizes="(max-width:768px) 100vw, 33vw"
                 className="object-contain"
               />
             </div>
             <h2 className="mt-3 line-clamp-2 text-sm font-semibold">{p.title}</h2>
             <p className="text-xs capitalize text-slate-500">{p.category}</p>
             <p className="mt-auto pt-2 font-bold text-indigo-700">{p.price.toFixed(2)}</p>
           </article>
         ))}
       </div>
     </section>
   );
}
