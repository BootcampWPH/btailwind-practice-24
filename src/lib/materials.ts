export interface MaterialItem {
  no: string;
  title: string;
  href: string;
  summary: string;
}

export const MATERIALS: MaterialItem[] = [
  { no: "01", title: "Data Fetching di Server Component", href: "/materials/01-server-component-fetch", summary: "async/await + fetch langsung di Server Component, revalidate, loading.tsx" },
  { no: "02", title: "Client Component dengan React Query", href: "/materials/02-client-react-query", summary: "Providers.tsx, useQuery, filter kategori, refetch" },
  { no: "03", title: "Pattern: SSR Initial + Client Hydration", href: "/materials/03-ssr-hydration-pattern", summary: "prefetchQuery, dehydrate, HydrationBoundary" },
  { no: "04", title: "SSR + Hydration pada Dynamic Route [id]", href: "/materials/04-ssr-hydration-detail", summary: "params Promise, queryKey harus sama, staleTime" },
  { no: "05", title: "Simple Auth Flow (Cookie & Route Handler)", href: "/materials/05-simple-auth-flow", summary: "Login/logout mock, cookie httpOnly, router.refresh()" },
  { no: "06", title: "Protected Page dengan Simple Auth", href: "/materials/06-protected-page-auth", summary: "redirect() di Server Component, Member Area" },
];
