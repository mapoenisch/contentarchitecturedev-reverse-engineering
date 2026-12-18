import { cn } from "@/lib/utils";

interface ConnectorProps {
  orientation?: "vertical" | "horizontal";
  length?: number;
  className?: string;
}

const CAP_PATHS = {
  top: 'path("M0 0H1C1 1.1046 1.8954 2 3 2C4.1046 2 5 1.1046 5 0H6V4H0Z")',
  bottom: 'path("M0 0H6V4H5C5 2.8954 4.1046 2 3 2C1.8954 2 1 2.8954 1 4H0Z")',
  left: 'path("M0 0H4V6H0V5C1.1046 5 2 4.1046 2 3C2 1.8954 1.1046 1 0 1Z")',
  right: 'path("M0 0H4V1C2.8954 1 2 1.8954 2 3C2 4.1046 2.8954 5 4 5V6H0Z")',
} as const;

export function Connector({
  orientation = "vertical",
  length,
  className,
}: ConnectorProps) {
  const isVertical = orientation === "vertical";

  return (
    <div
      aria-hidden="true"
      data-connector="true"
      className={cn(
        "flex",
        isVertical ? "-mx-px w-6 flex-col" : "-my-px h-6 flex-row",
        className
      )}
      style={
        length !== undefined
          ? isVertical
            ? { height: length }
            : { width: length }
          : undefined
      }
    >
      <div
        className={cn(
          "shrink-0 bg-current",
          isVertical ? "h-4 w-full" : "h-full w-4"
        )}
        style={{ clipPath: isVertical ? CAP_PATHS.top : CAP_PATHS.left }}
      />
      <div
        className={cn(
          "grow bg-current",
          isVertical ? "-my-px w-full" : "-mx-px h-full"
        )}
      />
      <div
        className={cn(
          "shrink-0 bg-current",
          isVertical ? "h-4 w-full" : "h-full w-4"
        )}
        style={{ clipPath: isVertical ? CAP_PATHS.bottom : CAP_PATHS.right }}
      />
    </div>
  );
}
