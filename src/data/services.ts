export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  problemsSolved: string[];
  deliverables: string[];
  visualMetric: string;
  accent: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: "personal-branding",
    index: "01",
    title: "Personal Branding",
    tagline: "Build a digital identity people remember before you even enter the room.",
    description:
      "We design distinctive digital identities for visionary founders, executives, creators, and ambitious professionals who need their online presence to reflect their actual caliber, not a generic social template.",
    problemsSolved: [
      "Fragmented digital presence that dilutes your authority",
      "Generic LinkedIn profile that looks like every other executive",
      "Lack of a centralized home for your media, writing, and speaking",
      "Losing high-value partnerships due to an unpolished digital footprint",
    ],
    deliverables: [
      "Bespoke Personal Web Architecture",
      "Custom Typography & Visual Identity",
      "Executive Bio & Voice Guidelines",
      "Digital Media Kit & Speaker Deck",
      "High-Conversion Social Asset System",
    ],
    visualMetric: "10x First-Impression Recall",
    accent: "#F26A32",
  },
  {
    id: "ecommerce-solutions",
    index: "02",
    title: "E-commerce Solutions",
    tagline: "Storefronts that convert curious visitors into loyal repeat customers.",
    description:
      "We build high-performance online shopping experiences, custom storefronts, and supporting digital backbones. We combine editorial product storytelling with sub-second page loads and seamless checkouts.",
    problemsSolved: [
      "Sluggish Shopify theme bloat causing 50%+ bounce rates",
      "Disjointed mobile checkout flow leading to cart abandonment",
      "Flat product visuals that fail to justify premium pricing",
      "Rigid CMS systems that make updating inventory a nightmare",
    ],
    deliverables: [
      "Custom Next.js & Headless Shopify Stores",
      "Sub-Second Checkout Flow Optimization",
      "Interactive 3D Product Visualizers",
      "Custom Bundle & Subscription Engines",
      "Automated Inventory & Shipping Integrations",
    ],
    visualMetric: "Sub-0.8s Storefront Speed",
    accent: "#171717",
  },
  {
    id: "software-solutions",
    index: "03",
    title: "Software Solutions",
    tagline: "Bespoke digital tools and web applications engineered to solve real bottlenecks.",
    description:
      "We develop responsive web applications, SaaS MVPs, internal operational tools, and custom digital software. Built with clean, scalable code that doesn't collapse under real user load.",
    problemsSolved: [
      "SaaS sprawl costing thousands in unused monthly software seats",
      "Fragile spreadsheets secretly powering mission-critical workflows",
      "Slow, sluggish legacy codebases nobody dares to touch",
      "Long engineering cycles delaying your MVP market validation",
    ],
    deliverables: [
      "Full-Stack Web Applications (Next.js / Node / TypeScript)",
      "Custom SaaS MVPs & Client Portals",
      "Interactive Data Dashboards & Real-Time Analytics",
      "Robust REST & GraphQL API Architecture",
      "Automated Business Workflow Tools",
    ],
    visualMetric: "Production-Grade Engineering",
    accent: "#F26A32",
  },
  {
    id: "creative-design",
    index: "04",
    title: "Creative & Design",
    tagline: "Visual systems and UI/UX that make people stop, look, and take action.",
    description:
      "We craft cohesive brand identities, modern UI/UX design systems, marketing collateral, and digital communication that cut through endless algorithmic sameness.",
    problemsSolved: [
      "Cookie-cutter AI-generated visuals that erase brand uniqueness",
      "Inconsistent design language across web, mobile, and social decks",
      "Confusing interfaces that frustrate users into abandoning your app",
      "Inability to command premium pricing due to amateur visual touchpoints",
    ],
    deliverables: [
      "Comprehensive Brand Identity & Style Guides",
      "Figma UI/UX Systems & Component Libraries",
      "Interactive Motion Prototypes & Micro-Interactions",
      "Kinetic Typography & 3D Web Graphics",
      "Editorial Digital Marketing Creatives",
    ],
    visualMetric: "Bespoke Art Direction",
    accent: "#171717",
  },
];
