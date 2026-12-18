import ProductFilterClient from "./ProductFilterClient";

export default function ClientReactQueryPage() {
  return (
    <div className="space-y-2">
      <header>
      <p className="text-sm font-semibold text-indigo-600">Materi 02</p>
      <h1 className="text-2xl font-bold">Client Component dengan React Query</h1>
      </header>

      <ProductFilterClient/>
    </div>
  );
}
