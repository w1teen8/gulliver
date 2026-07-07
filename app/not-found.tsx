import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70dvh] flex-col items-center justify-center gap-4 px-8 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
        <Compass className="h-7 w-7 text-muted-foreground" />
      </div>
      <div>
        <p className="font-display text-lg font-semibold">Сторінку не знайдено</p>
        <p className="mt-1 text-sm text-muted-foreground">Можливо, її вже перемістили або видалили.</p>
      </div>
      <Button asChild>
        <Link href="/">На головну</Link>
      </Button>
    </div>
  );
}
