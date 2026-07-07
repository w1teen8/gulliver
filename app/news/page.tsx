"use client";

import { useMemo, useState } from "react";
import { Newspaper } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { SearchBar } from "@/components/common/search-bar";
import { NewsCard } from "@/components/news/news-card";
import { EmptyState } from "@/components/common/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { useSimulatedLoading } from "@/hooks/use-simulated-loading";
import { news } from "@/lib/queries";
import { cn } from "@/lib/utils";
import type { NewsCategory } from "@/types/news";

const newsCategories: NewsCategory[] = ["Подія", "Новий магазин", "Акція", "Оголошення", "Розваги"];

export default function NewsPage() {
  const isLoading = useSimulatedLoading(400);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<NewsCategory | null>(null);

  const filtered = useMemo(() => {
    return news.filter((article) => {
      if (category && article.category !== category) return false;
      if (search.trim() && !article.title.toLowerCase().includes(search.trim().toLowerCase())) return false;
      return true;
    });
  }, [search, category]);

  return (
    <div className="flex flex-col gap-4 px-4 pb-6">
      <PageHeader title="Новини" subtitle="Головне про ТРЦ" />

      <SearchBar value={search} onChange={setSearch} placeholder="Пошук новин" />

      <div className="-mx-4 flex gap-2 overflow-x-auto no-scrollbar px-4">
        <button
          onClick={() => setCategory(null)}
          className={cn(
            "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
            category === null
              ? "border-primary bg-primary text-primary-foreground shadow-soft"
              : "border-border bg-surface text-muted-foreground hover:bg-muted"
          )}
        >
          Усі
        </button>
        {newsCategories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={cn(
              "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
              category === c
                ? "border-primary bg-primary text-primary-foreground shadow-soft"
                : "border-border bg-surface text-muted-foreground hover:bg-muted"
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="flex flex-col gap-2.5">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full rounded-xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState icon={Newspaper} title="Новин не знайдено" description="Спробуйте інший запит або категорію." />
      ) : (
        <div className="flex flex-col gap-2.5">
          {filtered.map((article, i) => (
            <NewsCard key={article.id} article={article} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
