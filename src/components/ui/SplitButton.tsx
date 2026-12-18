"use client";

import type { ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { useLenis } from "lenis/react";
import { Connector } from "@/components/ui/Connector";
import { OdometerText, ODOMETER_TRIGGER_CLASS } from "@/components/ui/OdometerText";
import { StatusPing } from "@/components/ui/StatusPing";
import { cn, scrollToTarget } from "@/lib/utils";

const splitButtonStyles = cva(
  [
    "relative inline-flex w-fit min-w-0 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap",
    "text-body-10 font-mono uppercase",
    "*:data-text:rounded-8 *:data-text:inline-flex *:data-text:h-48 *:data-text:items-center *:data-text:px-20 lg:*:data-text:px-24",
    "*:data-connector:transition-colors *:data-text:transition-colors",
    "transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]",
    ODOMETER_TRIGGER_CLASS,
    "disabled:pointer-events-none disabled:opacity-50 disabled:grayscale",
  ],
  {
    variants: {
      variant: {
        dark: "[&:hover_[data-connector]]:text-black-deep [&:hover_[data-text]]:bg-black-deep *:data-connector:text-black *:data-text:bg-black *:data-text:text-white",
        light:
          "*:data-text:bg-ghost-grey *:data-connector:text-ghost-grey *:data-text:text-black [&:hover_[data-connector]]:text-white [&:hover_[data-text]]:bg-white",
      },
    },
    defaultVariants: {
      variant: "dark",
    },
  }
);

function LabelContent({ children }: { children: ReactNode }) {
  if (typeof children === "string" || typeof children === "number") {
    return <OdometerText text={String(children)} />;
  }
  return <>{children}</>;
}

interface SplitButtonProps
  extends VariantProps<typeof splitButtonStyles> {
  leftText?: ReactNode;
  rightText?: ReactNode;
  showPulseDot?: boolean;
  href?: string;
  target?: "_blank";
  rel?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  onPointerEnter?: React.PointerEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  onPointerMove?: React.PointerEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  onPointerLeave?: React.PointerEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  "aria-haspopup"?: "dialog" | "menu" | "listbox" | "tree" | "grid" | boolean;
  "aria-expanded"?: boolean;
  "aria-label"?: string;
}

export function SplitButton({
  leftText,
  rightText,
  variant = "dark",
  showPulseDot = false,
  href,
  target,
  rel,
  onClick,
  className,
  disabled,
  type = "button",
  ...rest
}: SplitButtonProps) {
  const lenis = useLenis();
  const classes = cn(splitButtonStyles({ variant }), className);

  const inner = (
    <>
      {leftText !== undefined && (
        <span data-text="true">
          <LabelContent>{leftText}</LabelContent>
        </span>
      )}
      {leftText !== undefined && rightText !== undefined && (
        <Connector orientation="vertical" length={26} />
      )}
      {rightText !== undefined && (
        <span data-text="true">
          <LabelContent>{rightText}</LabelContent>
        </span>
      )}
      {showPulseDot && (
        <StatusPing size="size-6" className="absolute top-8 right-8" />
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={classes}
        onClick={(e) => {
          onClick?.(e);
          if (href.startsWith("/#") || href.startsWith("#")) {
            const hash = href.slice(href.indexOf("#"));
            // Auf Unterseiten führt /#… zurück zur Startseite, dann übernimmt der Browser.
            if (!document.querySelector(hash)) return;
            e.preventDefault();
            scrollToTarget(hash, { lenis });
          }
        }}
        {...rest}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={classes}
      onClick={onClick}
      {...rest}
    >
      {inner}
    </button>
  );
}

const iconButtonStyles = cva(
  [
    "inline-flex w-fit min-w-0 shrink-0 cursor-pointer items-end whitespace-nowrap",
    "text-caption-10 font-mono uppercase",
    ODOMETER_TRIGGER_CLASS,
    "disabled:pointer-events-none disabled:opacity-50 disabled:grayscale",
    "*:data-label:rounded-4 *:data-label:inline-flex *:data-label:items-center *:data-label:justify-center",
    "*:data-icon:rounded-4 *:data-icon:inline-flex *:data-icon:items-center *:data-icon:justify-center",
    "*:data-connector:transition-colors *:data-icon:transition-colors *:data-label:transition-colors",
    "transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]",
  ],
  {
    variants: {
      size: {
        md: "*:data-connector:w-48 *:data-icon:size-48 *:data-label:h-22 *:data-label:px-8",
        sm: "*:data-connector:w-32 *:data-icon:size-32 *:data-label:h-18 *:data-label:px-6",
      },
      variant: {
        dark: [
          "*:data-connector:text-black *:data-icon:bg-black *:data-icon:text-white *:data-label:bg-black *:data-label:text-white",
          "[&:hover_[data-connector]]:text-black-deep [&:hover_[data-icon]]:bg-black-deep [&:hover_[data-label]]:bg-black-deep",
        ].join(" "),
        light: [
          "*:data-icon:bg-ghost-grey *:data-label:bg-ghost-grey *:data-connector:text-ghost-grey *:data-icon:text-black *:data-label:text-black",
          "[&:hover_[data-connector]]:text-white [&:hover_[data-icon]]:bg-white [&:hover_[data-label]]:bg-white",
        ].join(" "),
      },
      labelPosition: {
        top: "flex-col",
        bottom: "flex-col-reverse",
      },
    },
    defaultVariants: {
      variant: "dark",
      labelPosition: "top",
      size: "md",
    },
  }
);

const ICON_CONNECTOR_WIDTH = { md: 28, sm: 14 } as const;

interface IconButtonProps extends VariantProps<typeof iconButtonStyles> {
  label: string;
  icon: ReactNode;
  hideLabel?: boolean;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  "aria-haspopup"?: "dialog" | boolean;
  "aria-expanded"?: boolean;
}

export function IconButton({
  label,
  icon,
  variant = "dark",
  labelPosition = "top",
  size = "md",
  hideLabel = false,
  className,
  disabled,
  type = "button",
  onClick,
  ...rest
}: IconButtonProps) {
  const resolvedSize = size ?? "md";

  return (
    <button
      type={type}
      disabled={disabled}
      aria-label={hideLabel ? label : undefined}
      onClick={onClick}
      className={cn(
        iconButtonStyles({ variant, labelPosition, size: resolvedSize }),
        className
      )}
      {...rest}
    >
      {!hideLabel && (
        <>
          <span data-label="true">
            <OdometerText text={label} />
          </span>
          <span data-connector="true" className="flex justify-center">
            <Connector
              orientation="horizontal"
              length={ICON_CONNECTOR_WIDTH[resolvedSize]}
            />
          </span>
        </>
      )}
      <span data-icon="true">{icon}</span>
    </button>
  );
}
