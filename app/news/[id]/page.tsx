import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { RouteButton } from "@/components/common/route-button";
import { formatDate } from "@/lib/utils";
import { getNewsById, getStoreById, news } from "@/lib/queries";

export function generateStaticParams() {
  return news.map((article) => ({ id: article.id }));
}

export default async function NewsDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = getNewsById(id);
  if (!article) notFound();

  const relatedStore = article.storeId ? getStoreById(article.storeId) : undefined;

  return (
    <div className="flex flex-col gap-5 pb-6">
      <div className="relative flex h-52 items-end p-5" style={{ background: article.gradient }}>
        <Link
          href="/news"
          className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/25 text-white backdrop-blur-md"
        >
          <ChevronLeft className="h-5 w-5" />
        </Link>
        <Badge variant="outline" className="border-white/40 text-white">
          {article.category}
        </Badge>
      </div>

      <div className="flex flex-col gap-4 px-4">
        <div>
          <h1 className="font-display text-2xl font-bold leading-tight">{article.title}</h1>
          <p className="mt-1.5 text-xs text-muted-foreground">{formatDate(article.date)}</p>
        </div>

        <div className="flex flex-col gap-3">
          {article.body.map((paragraph, i) => (
            <p key={i} className="text-sm leading-relaxed text-foreground/90">
              {paragraph}
            </p>
          ))}
        </div>

        {relatedStore && (
          <RouteButton storeId={relatedStore.id} floorId={relatedStore.floorId} size="lg" className="mt-1 w-full" />
        )}
      </div>
    </div>
  );
}
