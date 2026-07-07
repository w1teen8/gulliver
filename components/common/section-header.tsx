import Link from "next/link";

export function SectionHeader({ title, href, hrefLabel = "Усі" }: { title: string; href?: string; hrefLabel?: string }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="font-display text-base font-semibold">{title}</h2>
      {href && (
        <Link href={href} className="text-xs font-semibold text-primary">
          {hrefLabel}
        </Link>
      )}
    </div>
  );
}
