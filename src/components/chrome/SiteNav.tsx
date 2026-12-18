"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import { useLenis } from "lenis/react";
import { ANNOUNCEMENT_TEXT, type NavLinkItem } from "@/content/site-data";
import { BrandMark } from "@/components/ui/BrandMark";
import { OdometerText, ODOMETER_TRIGGER_CLASS } from "@/components/ui/OdometerText";
import { Panel } from "@/components/ui/Panel";
import { StatusPing } from "@/components/ui/StatusPing";
import { ViewportMount } from "@/components/motion/ViewportMount";
import { EASE_OUT_QUINT } from "@/lib/easings";
import { cn, scrollToTarget } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const THRESHOLDS = Array.from({ length: 21 }, (_, i) => i / 20);

function useObserveSize() {
  const obsRef = useRef<(() => void) | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  const ref = useCallback((el: HTMLDivElement | null) => {
    obsRef.current?.();
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      if (!entry) return;
      setSize({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      });
    });
    ro.observe(el);
    obsRef.current = () => ro.disconnect();
  }, []);

  return [ref, size] as const;
}

function MarqueeLoop({
  children,
  speed = 0.4,
  className,
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
}) {
  const [repeatCount, setRepeatCount] = useState(1);
  const [containerRef, containerSize] = useObserveSize();
  const [itemRef, itemSize] = useObserveSize();

  useEffect(() => {
    if (containerSize.width > 0 && itemSize.width > 0) {
      setRepeatCount(Math.ceil(containerSize.width / itemSize.width));
    }
  }, [containerSize.width, itemSize.width]);

  const duration = `${((itemSize.width || 0) * repeatCount) / (100 * speed)}s`;

  return (
    <div
      ref={containerRef}
      data-marqy=""
      data-direction="left"
      data-pause-on-hover=""
      className={className}
    >
      <div data-marqy-inner="">
        {[0, 1].map((dupIdx) => (
          <div
            key={dupIdx}
            data-marqy-content=""
            style={{ animationDuration: duration }}
          >
            {Array.from({ length: repeatCount }).map((_, idx) => {
              const isPrimary = dupIdx === 0 && idx === 0;
              return (
                <div
                  key={idx}
                  ref={isPrimary ? itemRef : undefined}
                  aria-hidden={!isPrimary || undefined}
                  data-marqy-item=""
                >
                  {children}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function AnnouncementBanner({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2 bg-ghost-grey text-ui relative h-18 overflow-hidden font-mono text-black uppercase",
        className
      )}
    >
      <ViewportMount idle className="absolute inset-0 flex items-center">
        <MarqueeLoop
          speed={0.4}
          className="motion-safe:animate-fade-in w-full"
        >
          <div className="w-auto flex-row items-center gap-y-0 px-[1em] whitespace-nowrap">
            {text}
          </div>
        </MarqueeLoop>
      </ViewportMount>
    </div>
  );
}

function useActiveSectionId(sectionIds: string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);
  const key = sectionIds.join("|");

  useEffect(() => {
    const ids = key.split("|").filter(Boolean);
    if (ids.length === 0) return;

    const observed = new Set<HTMLElement>();
    let pending = false;

    const update = () => {
      pending = false;
      const triggerY = 0.4 * window.innerHeight;
      let match: string | null = null;
      for (const el of observed) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom > triggerY) {
          // #profil liegt in #arbeitsproben: der innerste Abschnitt gewinnt.
          match = el.id;
        }
      }
      setActiveId(match);
    };

    const schedule = () => {
      if (!pending) {
        pending = true;
        requestAnimationFrame(update);
      }
    };

    const io = new IntersectionObserver(schedule, { threshold: THRESHOLDS });

    const scan = () => {
      let foundNew = false;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && !observed.has(el)) {
          observed.add(el);
          io.observe(el);
          foundNew = true;
        }
      }
      if (observed.size === ids.length) mo.disconnect();
      if (foundNew) schedule();
    };

    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    scan();

    return () => {
      io.disconnect();
      mo.disconnect();
      setActiveId(null);
    };
  }, [key]);

  return activeId;
}

interface ResolvedLink extends NavLinkItem {
  key: string;
  sectionId: string | null;
}

function MobileNav({
  links,
  activeKey,
  announcement,
  homeLink,
  onNavigate,
  className,
}: {
  links: ResolvedLink[];
  homeLink: { href: string; "aria-label": string };
  activeKey: string | null;
  announcement?: string;
  onNavigate: (link: ResolvedLink) => void;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const reduced = Boolean(useReducedMotion());
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (
        open &&
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const panelEnterTransition = {
    duration: reduced ? 0.01 : 0.22,
    ease: EASE_OUT_QUINT,
  };

  const panelExitTransition = {
    duration: reduced ? 0.01 : 0.15,
    ease: EASE_OUT_QUINT,
  };

  const listVariants = {
    open: {
      transition: reduced ? {} : { staggerChildren: 0.04, delayChildren: 0.04 },
    },
    closed: {},
  };

  const itemVariants = {
    open: {
      opacity: 1,
      x: 0,
      transition: reduced
        ? { duration: 0 }
        : { duration: 0.22, ease: EASE_OUT_QUINT },
    },
    closed: reduced ? { opacity: 1, x: 0 } : { opacity: 0, x: -6 },
  };

  return (
    <div
      ref={containerRef}
      className={cn("text-caption-10 relative font-mono uppercase", className)}
    >
      <div className="rounded-4 flex w-fit min-w-160 flex-col overflow-hidden bg-black p-4 ring-1 ring-white/10">
        <div className="flex items-center">
          <a
            {...homeLink}
            onClick={(e) => {
              if (homeLink.href !== "#top") return;
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
            }}
            className="flex items-center text-white"
          >
            <BrandMark className="size-24" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label={open ? "Menü schließen" : "Menü öffnen"}
            className="group flex flex-1 cursor-pointer items-center justify-between gap-24 pl-12 text-white transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]"
          >
            <span>Menü</span>
            <span
              aria-hidden="true"
              className="rounded-2 relative grid size-24 shrink-0 place-items-center bg-white/10 transition-colors group-hover:bg-white/20"
            >
              <span className="h-px w-10 bg-current" />
              <m.span
                className="absolute h-10 w-px bg-current"
                initial={false}
                animate={{ rotate: open ? 90 : 0 }}
                transition={open ? panelEnterTransition : panelExitTransition}
              />
            </span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <m.div
              key="mobile-menu"
              initial={
                reduced
                  ? { opacity: 0 }
                  : { clipPath: "inset(0 0 100% 0)", opacity: 0 }
              }
              animate={
                reduced
                  ? { opacity: 1, transition: panelEnterTransition }
                  : {
                      clipPath: "inset(0 0 0% 0)",
                      opacity: 1,
                      transition: panelEnterTransition,
                    }
              }
              exit={
                reduced
                  ? { opacity: 0, transition: panelExitTransition }
                  : {
                      clipPath: "inset(0 0 100% 0)",
                      opacity: 0,
                      transition: panelExitTransition,
                    }
              }
            >
              <m.div
                className="mt-4 flex flex-col border-t border-white/10 pt-4"
                variants={listVariants}
                initial="closed"
                animate="open"
                exit="closed"
              >
                {links.map((item) => {
                  const isActive = item.key === activeKey;
                  return (
                    <m.div key={item.key} variants={itemVariants}>
                      <a
                        href={item.href}
                        target={item.target}
                        rel={item.rel}
                        aria-current={isActive ? "true" : undefined}
                        onClick={(e) => {
                          if (item.sectionId) {
                            e.preventDefault();
                            onNavigate(item);
                          }
                          setOpen(false);
                        }}
                        className={cn(
                          "flex w-fit items-center gap-8 py-6 transition-colors duration-200",
                          isActive ? "text-white" : "text-white/55 hover:text-white"
                        )}
                      >
                        {item.text}
                        {item.showPulseDot && <StatusPing size="size-6" />}
                      </a>
                    </m.div>
                  );
                })}
              </m.div>
            </m.div>
          )}
        </AnimatePresence>

        {announcement && (
          <AnnouncementBanner text={announcement} className="mt-4" />
        )}
      </div>
    </div>
  );
}

interface SiteNavProps {
  links: NavLinkItem[];
  announcement?: string;
}

export function SiteNav({
  links,
  announcement = ANNOUNCEMENT_TEXT,
}: SiteNavProps) {
  const lenis = useLenis();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const homeLink = isHome
    ? { href: "#top", "aria-label": "Zum Seitenanfang" }
    : { href: "/", "aria-label": "Zur Startseite" };
  const reduced = Boolean(useReducedMotion());

  const resolvedLinks: ResolvedLink[] = links.map((link, idx) => {
    const hashIdx = link.href.indexOf("#");
    // Nur Anker dieser Seite werden gescrollt, alle anderen sind normale Links.
    const samePage =
      hashIdx === 0 || (hashIdx > 0 && link.href.slice(0, hashIdx) === pathname);
    const sectionId = samePage ? link.href.slice(hashIdx + 1) : null;
    return {
      ...link,
      key: `${idx}-${link.href}`,
      sectionId,
    };
  });

  const sectionIds = resolvedLinks
    .map((l) => l.sectionId)
    .filter((id): id is string => Boolean(id));

  const activeSectionId = useActiveSectionId(sectionIds);
  const activeKey = activeSectionId
    ? resolvedLinks.find((l) => l.sectionId === activeSectionId)?.key ?? null
    : null;

  const [lastHighlightKey, setLastHighlightKey] = useState<string | null>(
    activeKey
  );
  if (activeKey && activeKey !== lastHighlightKey) {
    setLastHighlightKey(activeKey);
  }

  const handleLinkClick = (link: ResolvedLink) => {
    if (link.sectionId) {
      scrollToTarget(`#${link.sectionId}`, { lenis });
    }
  };

  const highlightTransition = {
    layout: reduced
      ? { duration: 0 }
      : { type: "spring" as const, stiffness: 550, damping: 45, mass: 1 },
    opacity: { duration: reduced ? 0 : 0.3, ease: EASE_OUT_QUINT },
  };

  const fadeItem = (idx: number) => ({
    initial: reduced ? false : { opacity: 0 },
    animate: { opacity: 1 },
    transition: reduced
      ? { duration: 0 }
      : { duration: 0.4, ease: EASE_OUT_QUINT, delay: 0.06 * idx },
  });

  return (
    <header
      data-site-chrome="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-4 flex justify-start p-8 lg:justify-center lg:p-16"
    >
      <nav aria-label="Hauptnavigation">
        <Panel className="pointer-events-auto">
          <div className="rounded-4 hidden flex-col gap-4 overflow-hidden bg-black p-4 ring-1 ring-white/10 lg:flex">
            <ul className="text-caption-10 relative flex items-center font-mono uppercase">
              <m.li className="mr-4" {...fadeItem(0)}>
                <a
                  {...homeLink}
                  onClick={(e) => {
                    if (!isHome) return;
                    e.preventDefault();
                    if (lenis) {
                      lenis.scrollTo(0, { immediate: reduced });
                    } else {
                      window.scrollTo({
                        top: 0,
                        behavior: reduced ? "auto" : "smooth",
                      });
                    }
                  }}
                  className="flex aspect-square h-full items-center text-white"
                >
                  <BrandMark className="size-30" />
                </a>
              </m.li>
              {resolvedLinks.map((link, idx) => {
                const isActive = link.key === activeKey;
                return (
                  <m.li
                    key={link.key}
                    className="relative shrink-0"
                    {...fadeItem(idx + 1)}
                  >
                    {link.key === lastHighlightKey && (
                      <m.div
                        layoutId="site-nav-highlight"
                        aria-hidden="true"
                        className="rounded-2 pointer-events-none absolute inset-0 bg-white/8 ring-1 ring-white/15"
                        animate={{ opacity: activeKey ? 1 : 0 }}
                        transition={highlightTransition}
                      />
                    )}
                    <a
                      href={link.href}
                      target={link.target}
                      rel={link.rel}
                      aria-current={isActive ? "true" : undefined}
                      onClick={(e) => {
                        if (!link.sectionId) return;
                        e.preventDefault();
                        handleLinkClick(link);
                      }}
                      className={cn(
                        "relative z-1 flex h-30 items-center px-12 whitespace-nowrap transition-colors duration-200",
                        ODOMETER_TRIGGER_CLASS,
                        isActive ? "text-white" : "text-white/55 hover:text-white"
                      )}
                    >
                      <OdometerText text={link.text} />
                      {link.showPulseDot && (
                        <StatusPing
                          size="size-6"
                          className="absolute top-6 right-6"
                        />
                      )}
                    </a>
                  </m.li>
                );
              })}
            </ul>
            {announcement && <AnnouncementBanner text={announcement} />}
          </div>

          <MobileNav
            links={resolvedLinks}
            activeKey={activeKey}
            announcement={announcement}
            homeLink={homeLink}
            onNavigate={handleLinkClick}
            className="lg:hidden"
          />
        </Panel>
      </nav>
    </header>
  );
}
