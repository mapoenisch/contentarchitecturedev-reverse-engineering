import { BRAND_MARK_PATH } from "@/content/glyph-field-data";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="currentColor"
      role="img"
      aria-label="The Content Architecture"
      className={cn("shrink-0", className)}
    >
      <path d={BRAND_MARK_PATH} />
    </svg>
  );
}
