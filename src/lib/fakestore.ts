import type { Product } from "@/types/product.types";

export const API_BASE_URL: string =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://fakestoreapi.com";

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, init);
  if (!res.ok) {
    throw new Error(`Gagal memuat ${path} (status ${res.status})`);
  }
  return (await res.json()) as T;
}

export async function getProducts(
  limit?: number,
  init?: RequestInit,
): Promise<Product[]> {
  const query = limit ? `?limit=${limit}` : "";
  return fetchJson<Product[]>(`/products${query}`, init);
}

export async function getProductById(id: string | number): Promise<Product> {
  return fetchJson<Product>(`/products/${id}`);
}

export async function getCategories(): Promise<string[]> {
  return fetchJson<string[]>("/products/categories");
}

export async function getProductsByCategory(
  category: string,
): Promise<Product[]> {
  return fetchJson<Product[]>(`/products/category/${encodeURIComponent(category)}`);
}
