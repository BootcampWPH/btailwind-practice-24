import { getProducts } from '@/lib/fakestore';
import { Product } from '@/types/product.types';
import Link from 'next/link';
import Image from 'next/image';

export const dynamic = 'force-dynamic';
export default async function ProductListPage() {
  const products:Product[] = await getProducts(8)

  return (
    <div className="space-y-2">
      <header>
        <p className="text-sm font-semibold text-indigo-600">Materi 04</p>
        <h1 className="text-2xl font-bold">Pattern: SSR Initial + Dynamic Route</h1>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => (
          <Link
            href={`/materials/04-ssr-hydration-detail/${p.id}`}
            key={p.id}
            className="flex flex-col rounded-lg border border-slate-200 bg-white p-3 hover:bg-indigo-400"
          >
            <div className='relative h-32 w-full'>
              <Image
                src={p.image}
                alt={p.title}
                fill
                sizes="(max-width:768px) 100vw, 25vw"
                className="object-contain"
              />
            </div>
            <h2 className='mt-2 line-clamp-2 text-xs font-semibold'>{p.title}</h2>
            <span className='mt-auto pt-2 text-xs text-indigo-600'>Lihat detail</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
