"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import type { NewsArticle } from "@/types/news";

export function NewsCard({ article, index = 0 }: { article: NewsArticle; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.3) }}
    >
      <Link
        href={`/news/${article.id}`}
        className="flex gap-3 rounded-xl border border-border/60 bg-card p-2.5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card"
      >
        <div
          className="h-20 w-20 shrink-0 rounded-lg"
          style={{ background: article.gradient }}
        />
        <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
          <div>
            <Badge variant="secondary" className="mb-1.5">
              {article.category}
            </Badge>
            <h3 className="line-clamp-2 font-display text-[15px] font-semibold leading-tight">{article.title}</h3>
          </div>
          <p className="text-xs text-muted-foreground">{formatDate(article.date)}</p>
        </div>
      </Link>
    </motion.div>
  );
}
