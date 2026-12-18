export interface NavLinkItem {
  href: string;
  text: string;
  showPulseDot?: boolean;
}

export interface EstimateRow {
  key: string;
  label: string;
  hours: number | null;
}

export interface EstimateGroup {
  key: string;
  label: string;
  items: EstimateRow[];
}

export interface BenefitItem {
  id: string;
  number: string;
  title: string;
  description: string;
  offsetClass: string;
}

export interface PricingEdition {
  key: string;
  id: "next" | "astro";
  name: string;
  rows: { key: string; value: string }[];
  discounted: boolean;
  offer: {
    listPriceLabel: string;
    discountedPriceLabel: string;
    savingsLabel: string;
    promotionCode: string;
  };
  note: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { href: "/#features", text: "Features" },
  { href: "/#showcase", text: "Showcase" },
  { href: "/#pricing", text: "Pricing", showPulseDot: true },
];

export const ANNOUNCEMENT_TEXT =
  "Black Friday: €299 instead of €549, either edition, until 26 December";

export const HERO_DATA = {
  eyebrow: "Full-stack kit for Next.js and Astro.",
  title: "The stack agents don't reinvent.",
  description:
    "Frontend, Sanity schema, fetch layer, SEO, i18n, redirects, forms: six years of decisions, committed. AGENTS.md and a dozen skills load them before your first prompt, and agent-browser lets the agent check its own work in a real browser.",
  primaryCtaLabel: "Get",
  primaryCtaSuffix: "access",
  primaryCtaHref: "/#pricing",
  reelButtonText: "Watch reel",
  reelPreviewSrc: "/media/video/hero-reel-preview.webp",
  reelPosterSrc: "/media/video/hero-reel-poster.jpg",
  reelVideoSrc: "/media/video/hero-reel.mp4",
};

export const ESTIMATE_DATA = {
  heading: "The page builder alone costs you days. Every single time.",
  description:
    "This is the part nobody quotes for and everybody rebuilds. Days gone before the real work starts.",
  captionLabel: "hours lost per project",
  captionBadge: "5 full days",
  receiptTitle: "Estimate",
  receiptStatus: "Never quoted",
  groups: [
    {
      key: "d01a7c3e5b10",
      label: "Day 01",
      items: [
        { key: "d01i96a16150", label: "Page builder schema + preview", hours: 5 },
        { key: "d01id09b9701", label: "Stale content after publish", hours: 3 },
      ],
    },
    {
      key: "d02b8f4a6c21",
      label: "Day 02",
      items: [
        { key: "d02icad768f0", label: "Draft mode + live preview", hours: 4 },
        { key: "d02iae80de1c", label: "Studio editors can actually use", hours: 3 },
        { key: "d02id2db85dc", label: "Contact form + spam guard", hours: 1 },
      ],
    },
    {
      key: "d03c9e5b7d32",
      label: "Day 03",
      items: [
        { key: "d03i7c48f204", label: "SEO, OG images, sitemaps", hours: 2 },
        { key: "d03i821ac604", label: "The same 12 components, again", hours: 2 },
        { key: "d03id0b54d65", label: "Redirects, analytics, Mux", hours: 2 },
        { key: "d03id4e6926f", label: "Biome, Prettier, git hooks", hours: 1 },
        { key: "d03i1f2d678c", label: "Basic auth for staging", hours: 1 },
      ],
    },
    {
      key: "d4e1a7b3c905",
      label: "Day 04",
      items: [
        { key: "d4i2f6c81a37", label: "Locale routing + hreflang", hours: 4 },
        { key: "d4i9b0e5d214", label: "Translations in the Studio", hours: 3 },
        { key: "d4i47a3f0c68", label: "Language switcher", hours: 1 },
      ],
    },
    {
      key: "d5c8f2e6a419",
      label: "Day 05",
      items: [
        { key: "d5i1d7b4e093", label: "Translating every page by hand", hours: 5 },
        { key: "d5i6a2c9f871", label: "Per-language SEO + sitemap", hours: 3 },
      ],
    },
    {
      key: "d04dae6c8e43",
      label: "Every prompt",
      items: [
        {
          key: "d04i5c3a8e1f",
          label: "Agent redesigns the architecture",
          hours: null,
        },
      ],
    },
  ] satisfies EstimateGroup[],
};

export const BENEFITS_DATA = {
  heading: "Every decision already made.\nSo you can skip to the actual work.",
  description:
    "The production foundation under my client work: hundreds of decisions, schema, fetching, structure, SEO, deployment, made once over six years and committed. Clone it, rename it, ship. Committed decisions are also why agents work here: inside them an agent ships, without them it redesigns.",
  items: [
    {
      id: "1e69e65a8685",
      number: "001",
      title: "Agent-native",
      description:
        "AGENTS.md and a dozen scoped skills load the conventions before the first prompt, so Claude Code or Cursor builds inside the decisions instead of proposing a new architecture per run. A pinned agent-browser drives a real Chrome, headless and scoped to the change. The agent checks its own work.",
      offsetClass: "lg:ml-0",
    },
    {
      id: "9e2f7c1a4b8d",
      number: "002",
      title: "Agent-ready in production",
      description:
        "The shipped site stays legible to agents: an editable llms.txt drafted from your content, and a token-light Markdown twin of every page on the same URL. A feature you can put in your own proposals.",
      offsetClass: "lg:ml-[20%]",
    },
    {
      id: "b7e3c1a9d4f2",
      number: "003",
      title: "Every language, one click",
      description:
        "Routing, hreflang, sitemap and language switcher come wired. Translate with AI takes the whole site into every language in one click, following the client's style guide and glossary, and never overwrites a page someone edited by hand. A new language becomes a line item you sell, not one that eats the budget.",
      offsetClass: "lg:ml-[40%]",
    },
    {
      id: "f60b9b19b2ce",
      number: "004",
      title: "Schema as a system",
      description:
        "Document roles, factory functions, singletons. Every schema looks the same, so every editor knows where to go. You never model the structure from scratch again.",
      offsetClass: "lg:ml-0",
    },
    {
      id: "43df4d0bc5d0",
      number: "005",
      title: "The hard fields, already built",
      description:
        "The three fields nobody gets right the first time. A link field that handles every kind of link. A media field that returns image, Mux, Rive, and Lottie in one shape, dimensions included, so layout never shifts. A page builder with guardrails. Typed, composed everywhere.",
      offsetClass: "lg:ml-[20%]",
    },
    {
      id: "74c11d7a580a",
      number: "006",
      title: "Fetch layer, solved",
      description:
        "CDN bypassed in production, Data Cache doing the work, webhooks invalidating on publish, draft mode wired in. Stale content after publish stops being a midnight problem.",
      offsetClass: "lg:ml-[40%]",
    },
    {
      id: "8d7f964604ba",
      number: "007",
      title: "A Studio editors actually use",
      description:
        "Every document type where editors expect it. Pages own their routes, singletons stay locked, no hunting. Clients stop emailing to ask where their homepage lives.",
      offsetClass: "lg:ml-0",
    },
    {
      id: "73536edffd01",
      number: "008",
      title: "SEO, done not deferred",
      description:
        "Per-page metadata from schema, sitemap driven by Sanity, OpenGraph with auto-cropped images, robots.txt included. Nothing bolted on the week before launch.",
      offsetClass: "lg:ml-[20%]",
    },
    {
      id: "827aea375c85",
      number: "009",
      title: "Production-ready from day one",
      description:
        "Basic auth, spam-protected forms, redirects managed in Sanity, analytics, view transitions. The plumbing you reconfigure every project, already wired.",
      offsetClass: "lg:ml-[40%]",
    },
    {
      id: "f073fa2b36c7",
      number: "010",
      title: "Wired up, not just cloned",
      description:
        "An interactive setup script provisions the Sanity project, mints tokens, wires CORS and the revalidation webhook, and writes your .env. Migration scripts back up production and move content between environments. The first run is handled, not documented.",
      offsetClass: "lg:ml-0",
    },
  ] satisfies BenefitItem[],
};

export const SHOWCASE_HEADER = {
  heading: "The work that gets remembered.",
  leadBefore: "Real sites, shipped on The Content Architecture. With the plumbing already handled, the effort goes where it shows. The work here has been recognized by ",
  awardsLinks: [
    { label: "Awwwards", href: "https://www.awwwards.com/" },
    { label: "FWA", href: "https://thefwa.com/" },
    { label: "CSSDA", href: "https://www.cssdesignawards.com/" },
  ],
  leadAfter: ", and picked up across design directories.",
};

export const PRICING_DATA = {
  heading: "Two editions.\nOne architecture.\nLifetime updates.",
  trustedLabel: "trusted by 60+ engineers",
  avatars: [
    { handle: "ilja-van-eck", src: "/media/avatars/gh-ilja-van-eck.png" },
    { handle: "GoodFellaStudio", src: "/media/avatars/gh-GoodFellaStudio.png" },
    { handle: "elliottmangham", src: "/media/avatars/gh-elliottmangham.png" },
    { handle: "studioboldest", src: "/media/avatars/gh-studioboldest.png" },
    { handle: "malikkotb", src: "/media/avatars/gh-malikkotb.png" },
  ],
  caption: "One-time, per edition",
  sharedRows: [
    { key: "sh01", value: "Unlimited commercial projects" },
    { key: "sh02", value: "Lifetime updates" },
    { key: "sh03", value: "Agent-ready: skills, agent-browser, llms.txt" },
    { key: "sh04", value: "Direct support from the maintainer" },
  ],
  editions: [
    {
      key: "1b4404a7ab0c",
      id: "next",
      name: "Next.js",
      rows: [{ key: "nx01", value: "Next.js 16 + Sanity v7 repo" }],
      discounted: true,
      offer: {
        listPriceLabel: "€549",
        discountedPriceLabel: "€299",
        savingsLabel: "€250",
        promotionCode: "BLACKFRIDAY",
      },
      note: "For Next.js + Sanity engineers, not no-code.",
    },
    {
      key: "planastro001",
      id: "astro",
      name: "Astro",
      rows: [{ key: "as01", value: "Astro 7 + Sanity v7 repo" }],
      discounted: true,
      offer: {
        listPriceLabel: "€549",
        discountedPriceLabel: "€299",
        savingsLabel: "€250",
        promotionCode: "BLACKFRIDAY",
      },
      note: "For Astro + Sanity engineers, not no-code.",
    },
  ] satisfies PricingEdition[],
  sharedNoteEmail: "hello@edoardolunardi.dev",
};

export const DRAWER_DATA = {
  title: "README ╱ THE CONTENT ARCHITECTURE",
  subTitle: "A PERSONAL NOTE FROM THE MAINTAINER",
  legend: [
    { id: "why-this-exists", label: "001 / WHY THIS EXISTS" },
    { id: "why-i-keep-shipping-it", label: "002 / WHY I KEEP SHIPPING IT" },
    { id: "who-am-i", label: "003 / WHO AM I" },
  ],
  whyThisExists: [
    "Every Sanity project I shipped, the first week looked identical. Spin up Next, or Astro. Wire the Studio. Rewrite the page builder. Rebuild the SEO layer. Re-do the webhook revalidation. Re-style the same contact form for the fourth time.",
    "By the time the actual creative work started, 5 days of the budget were gone and the client had not seen a single pixel that mattered.",
    "Extracting it started small. One project. Then two. Then ten. Every time something broke in production, a Sanity migration that nuked a dataset, a CDN cache that served stale OG images for three weeks, a webhook that fired twice and corrupted a sitemap, the fix went back into the boilerplate.",
    "For a long time I called this the cost of headless. I had rebuilt the same foundation so many times I could do it half-asleep, and I mistook that for being good at my job instead of what it was, doing the same work twice.",
    "At some point that stopped being a reason to keep it to myself.",
  ],
  blogPosts: [
    {
      label: "CMS structure",
      href: "https://www.edoardolunardi.dev/blog/the-content-architecture-cms-structure",
    },
    {
      label: "content models",
      href: "https://www.edoardolunardi.dev/blog/the-content-architecture-content-models",
    },
    {
      label: "page composition",
      href: "https://www.edoardolunardi.dev/blog/the-content-architecture-page-composition",
    },
    {
      label: "content primitives",
      href: "https://www.edoardolunardi.dev/blog/the-content-architecture-content-primitives",
    },
  ],
  whyIKeepShippingIt: [
    "I use this on every project. I am the heaviest user. The bug I find on a Friday client engagement is the patch you get on Monday.",
    "I am one person, not a team. That is a feature. The architecture is consistent because one mind held it from the first schema file to the last revalidation hook. Nobody overrode the opinion. Nobody added a field because a stakeholder asked nicely.",
    "There is no distance between me and this. The decisions in the repo are the ones I make on paid work, in the same week, under the same deadline. When you open the fetch layer or the page builder, you are reading how I actually ship, not a demo cleaned up for sale. That is the whole relationship: you get the thing I rely on, maintained by the person who relies on it most.",
    "I am not trying to turn this into a SaaS. There is no dashboard, no seat-based pricing, no telemetry. The roadmap is not fixed in stone either, it grows out of real client work: when a project turns up something worth having, it becomes part of the product. You buy the repo, you own the repo. I maintain it because I use it too.",
    "Maintaining this in public is a forcing function for my own work. With paying users on both repos, I cannot let the schema rot, skip a Next.js or Astro major, or sit on a breaking change in a Sanity plugin. The same discipline is why an agent is useful on it: the calls are already made and written down, so it builds inside them instead of guessing. Your projects stay current because mine have to.",
  ],
  whoAmI: {
    portraitSrc: "/media/avatars/edo-portrait.jpg",
    portraitAlt: "Man in black turtleneck smiling and looking to the side indoors",
    bioVideoSrc: "/media/video/drawer-bio.mp4",
    bioPosterSrc: "/media/video/drawer-bio-poster.jpg",
    introBefore: "I am Edo ",
    introAfter:
      " - Design Engineer, nearly a decade in. Sanity Pioneer 2026, Awwwards jury member, recognized across Awwwards, CSSDA, and FWA. I have shipped for Buck, Disney, Porsche, Red Bull, Le Labo Fragrances, Getty. Design sensibility, technical depth, obsessive about detail. Based in Vienna, working worldwide.",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/edo.tsx" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/edoardolunardi" },
      { label: "X", href: "https://x.com/edo_lunardi" },
    ],
    portfolioHref: "https://www.edoardolunardi.dev/",
    email: "hello@edoardolunardi.dev",
  },
};
