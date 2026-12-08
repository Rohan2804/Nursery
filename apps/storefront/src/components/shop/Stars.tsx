import { Star } from "lucide-react";

export function Stars({ rating, count, size = "sm" }: { rating: number; count?: number; size?: "sm" | "md" }) {
  if (!count) return null;
  const s = size === "sm" ? "size-3.5" : "size-4";
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-muted">
      <span className="inline-flex items-center gap-1 rounded-md bg-leaf-700 px-1.5 py-0.5 font-bold text-white">
        {rating.toFixed(1)} <Star className={`${s} fill-white text-white`} />
      </span>
      <span>({count.toLocaleString("en-IN")})</span>
    </span>
  );
}
