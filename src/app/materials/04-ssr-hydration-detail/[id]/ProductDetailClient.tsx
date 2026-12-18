"use client"

import { getProductById } from '@/lib/fakestore';
import { Product } from '@/types/product.types';
import { useQuery } from '@tanstack/react-query';
import Image from 'next/image';

export default function ProductDetailClient({ id }: Readonly<{ id: string }>) {
  const { data, isPending, isFetching, isError, error, refetch, dataUpdatedAt } = useQuery<
    Product,
    Error
  >({
    queryKey: ['product', id],
    queryFn: () => getProductById(id),
  });

  if (isPending) return <p className="rounded bg-slate-100 p-4">Memuat detail produk...</p>;

  if (isError)
    return <p className="rounded bg-red-50 text-red-700">Terjadi kesalahan: {error.message}</p>;

  const updatedAt = new Date(dataUpdatedAt).toLocaleString('id-ID', {
    timeZone: 'Asia/Jakarta',
    hour12: false,
  });

  return (
    <article className="grid gap-6 rounded-lg border border-slate-200 p-6 md:grid-cols-2">
      <div className="relative h-72 w-full">
        <Image
          src={data.image}
          alt={data.title}
          fill
          sizes="(max-width:768px) 100vw, 50vw"
          className="object-contain"
        />
      </div>
      <div className="space-y-3">
        <p className="text-xs uppercase text-slate-500">{data.category}</p>
        <h1 className="text-xl font-bold">{data.title}</h1>
        <p className="text-2xl font-bold text-indigo-700">{data.price.toFixed(2)}</p>
        <p className="text-sm text-slate-600">{data.description}</p>
        <p className="text-sm">
          {data.rating.rate} ({data.rating.count} ulasan)
        </p>
        <p className="text-xs text-slate-500">Data diperbarui pukul {updatedAt}</p>
        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm text-white disabled:opacity-50"
        >
          {isFetching ? 'Memperbarui...' : 'Cek harga terbaru(refetch)'}
        </button>
      </div>
    </article>
  );
}
