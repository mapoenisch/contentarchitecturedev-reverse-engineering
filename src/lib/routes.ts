const LIVE_ORIGIN = "https://marc-poenisch.de";

/**
 * Unterseiten, die es in dieser Variante schon gibt. Mit jedem Teilauftrag kommt
 * der neue Pfad hier dazu, alle übrigen Pfade zeigen bis dahin auf die Live-Seite.
 */
export const LOCAL_PATHS: readonly string[] = ["/", "/cases/leadpilot"];

export interface PortfolioLink {
  href: string;
  target?: "_blank";
  rel?: "noopener noreferrer";
}

export function portfolioLink(path: string): PortfolioLink {
  const pathname = path.split("#")[0] || "/";
  if (LOCAL_PATHS.includes(pathname)) return { href: path };
  return {
    href: `${LIVE_ORIGIN}${path}`,
    target: "_blank",
    rel: "noopener noreferrer",
  };
}
