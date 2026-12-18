"use client"

import { getProductsByCategory } from "@/lib/fakestore";
import { Product } from "@/types/product.types";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useState } from "react";

const CATEGORIES: string[] = ['electronics', 'jewelery', "men's clothing", "women's clothing"];


export default function ProductFilterClient(){
  const [selectedCategory, setSelectedCategory] = useState<string>(CATEGORIES[0])

  const {data,isPending,isFetching,isError,error, refetch} = useQuery<Product[], Error>({
    queryKey:['products', "category", selectedCategory],
    queryFn:()=> getProductsByCategory(selectedCategory)
  })

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setSelectedCategory(c)}
            className={`rounded-full border px-4 py-1.5 text-sm capitalize
          ${
            c === selectedCategory
              ? 'border-indigo-600 bg-indigo-600 text-white'
              : 'border-slate-300 bg-white hover:bg-slate-100'
          }`}
          >
            {c}
          </button>
        ))}
      </div>

      <p className="text-sm text-slate-500">
        queryKey: <code>{JSON.stringify(['products', 'category', selectedCategory])}</code>
        {'.'}
        {isFetching ? 'Sedang Fetch...' : 'Data Ready'}
      </p>

      {isPending && <p className="rounded bg-slate-100 p-4">Memuat Produk...</p>}

      {isError && (
        <div className="rounded border border-red-300 bg-red-50 p-4 text-sm text-red-700">
          <p>Terjadi kesalahan: {error.message}</p>
          <button
            onClick={() => refetch()}
            className="mt-2 rounded bg-red-600 px-3 py-1 text-white"
          >
            Coba lagi
          </button>
        </div>
      )}

      {data && (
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
      )}
    </section>
  );
}
