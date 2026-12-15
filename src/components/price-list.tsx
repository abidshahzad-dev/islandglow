import type { PriceRow } from "@/lib/content";
import { cn } from "./ui";

export function PriceList({ rows, className }: { rows: PriceRow[]; className?: string }) {
  return (
    <dl className={cn("w-full", className)}>
      {rows.map((r) => (
        <div key={r.name} className="flex items-start gap-4 border-t border-line py-4 text-[15px]">
          <dt className="min-w-0 flex-1 [overflow-wrap:anywhere]">
            <span className="font-normal">{r.name}</span>
            {r.detail && <small className="mt-1 block text-[13px] leading-[1.55] text-muted">{r.detail}</small>}
          </dt>
          {r.price && (
            <dd className="flex-none text-right font-serif text-[21px] leading-[1.2] font-normal whitespace-nowrap sm:text-2xl">
              {r.price}
            </dd>
          )}
        </div>
      ))}
    </dl>
  );
}
