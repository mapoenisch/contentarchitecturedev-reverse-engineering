import { cn } from "@/lib/utils";

interface StatusPingProps {
  size?: string;
  className?: string;
}

export function StatusPing({ size = "size-6", className }: StatusPingProps) {
  return (
    <span aria-hidden="true" className={cn("flex", size, className)}>
      <span
        className={cn(
          "animate-status-ping bg-accent absolute inline-flex rounded-full motion-reduce:hidden",
          size
        )}
      />
      <span
        className={cn("bg-accent relative inline-flex rounded-full", size)}
      />
    </span>
  );
}
