import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PanelProps {
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light";
}

const HALFTONE_PATTERNS: Record<"dark" | "light", CSSProperties> = {
  dark: {
    backgroundImage:
      "repeating-conic-gradient(rgba(255,255,255,0.22) 0% 25%, transparent 0% 50%)",
    backgroundSize: "4px 4px",
  },
  light: {
    backgroundImage:
      "repeating-conic-gradient(rgba(0,0,0,0.18) 0% 25%, transparent 0% 50%)",
    backgroundSize: "4px 4px",
  },
};

export function Panel({ children, className, tone = "dark" }: PanelProps) {
  return (
    <div
      className={cn(
        "rounded-8 ring-black-deep p-6 shadow-lg ring transition-colors duration-300 lg:p-8",
        tone === "dark" ? "bg-black-deep" : "bg-off-white",
        className
      )}
      style={HALFTONE_PATTERNS[tone]}
    >
      {children}
    </div>
  );
}
