import { getProducts } from "@/lib/fakestore";
import { Product } from "@/types/product.types";
import Image from "next/image";



async function getSixProducts():Promise<Product[]> {
  return getProducts(6, {next: {revalidate:60}})
}


export default async function ServerFetchPage() {
  const products:Product[] = await getSixProducts()

  const fetchedAt = new Date().toLocaleString("id-ID", {timeZone:"Asia/Jakarta"})

  console.log(`Materi 1 server mengambil ${products.length} produk pada ${fetchedAt}`)

  return (
    <div className="space-y-2">
      <header>
      <p className="text-sm font-semibold text-indigo-600">Materi 01</p>
      <h1 className="text-2xl font-bold">Data Fetching di Server Component</h1>
      </header>


      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <article key={p.id} className="flex flex-col rounded-lg border border-slate-200 bg-white p-4">
            <div className="relative h-40 w-full">
                <Image src={p.image} alt={p.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-contain"/>
            </div>
            <h2 className="mt-3 line-clamp-2 text-sm font-semibold">{p.title}</h2>
            <p className="text-xs capitalize text-slate-500">{p.category}</p>
            <p className="mt-auto pt-2 font-bold text-indigo-700">{p.price.toFixed(2)}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
