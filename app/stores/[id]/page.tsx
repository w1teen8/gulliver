import { notFound } from "next/navigation";
import { StoreDetailView } from "@/components/stores/store-detail-view";
import { getStoreById, stores } from "@/lib/queries";

export function generateStaticParams() {
  return stores.map((store) => ({ id: store.id }));
}

export default async function StoreDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const store = getStoreById(id);
  if (!store) notFound();

  return <StoreDetailView store={store} />;
}
