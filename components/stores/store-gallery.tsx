import { getCategoryMeta } from "@/data/categories";
import type { Store } from "@/types/store";

const captions = ["Вітрина", "Асортимент", "Інтер'єр"];
const angles = [150, 200, 110];

export function StoreGallery({ store }: { store: Store }) {
  const { icon: Icon } = getCategoryMeta(store.category);

  return (
    <div className="-mx-4 flex gap-2.5 overflow-x-auto no-scrollbar px-4">
      {captions.map((caption, i) => (
        <div
          key={caption}
          className="relative flex h-40 w-32 shrink-0 flex-col items-center justify-center gap-2 overflow-hidden rounded-xl shadow-soft"
          style={{
            background: `linear-gradient(${angles[i]}deg, hsl(${store.brandColor} / 0.92), hsl(${store.brandColor} / 0.5))`,
          }}
        >
          <Icon className="h-8 w-8 text-white/80" strokeWidth={1.5} />
          <span className="font-display text-sm font-semibold text-white/90">{store.logoInitials}</span>
          <span className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/20 px-2 py-0.5 text-[10px] font-medium text-white/85">
            {caption}
          </span>
        </div>
      ))}
    </div>
  );
}
