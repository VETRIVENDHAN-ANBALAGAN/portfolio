export interface ProcessStep {
  step: string;
  name: string;
  tagline: string;
  summary: string;
  activities: string[];
  deliverables: string[];
  wittyQuote: string;
}

export const processData: ProcessStep[] = [
  {
    step: "01",
    name: "Understand",
    tagline: "No guesswork. Just honest questions.",
    summary:
      "We get to know your business, your target customers, your commercial objectives, and the genuine bottlenecks you face. We never start designing until we know exactly what problem we're solving.",
    activities: [
      "In-depth stakeholder & founder discovery session",
      "Audience persona analysis & pain point mapping",
      "Technical feasibility and existing stack evaluation",
      "Competitor landscape & differentiation blueprint",
    ],
    deliverables: ["Project Discovery Brief", "Architecture Scope Document", "Milestone Roadmap"],
    wittyQuote: "If we don't ask the uncomfortable questions now, your users will ask them later.",
  },
  {
    step: "02",
    name: "Strategise",
    tagline: "Concept, direction, and clear architecture.",
    summary:
      "We develop the strategic concept, creative direction, information architecture, and technical approach. Everything is planned with intent before committing to pixel-level design.",
    activities: [
      "Creative moodboards & visual direction alignment",
      "Information architecture & content structure maps",
      "Low-fidelity UX wireframing & user flow optimization",
      "Tech stack specification & data contract definitions",
    ],
    deliverables: ["Interactive Wireframes", "Visual Direction Deck", "Technical Architecture Plan"],
    wittyQuote: "Strategy is knowing what not to build as much as what to build.",
  },
  {
    step: "03",
    name: "Create",
    tagline: "Where craft meets clean code.",
    summary:
      "Designers and developers build in close alignment. We produce high-fidelity UI designs, custom 3D visuals, silky 60fps micro-interactions, and production-grade TypeScript code.",
    activities: [
      "High-fidelity UI design in Figma with complete design system",
      "Production Next.js frontend & modular component development",
      "Responsive layout engineering & mobile-first touch optimization",
      "Motion choreography, Three.js 3D implementation & micro-interactions",
    ],
    deliverables: ["Production-Grade Codebase", "Figma Design System", "Interactive Staging Preview"],
    wittyQuote: "We obsess over 8px grids and sub-second page loads so your clients don't have to.",
  },
  {
    step: "04",
    name: "Deliver",
    tagline: "Launch with momentum, not a silent whimper.",
    summary:
      "Rigorous cross-device testing, SEO optimization, zero-downtime deployment, client walkthroughs, and 30 days of post-launch hypercare to ensure everything runs like clockwork.",
    activities: [
      "Lighthouse performance, accessibility, and cross-browser QA",
      "Domain DNS configuration & zero-downtime Vercel deployment",
      "Analytics tracking & OpenGraph social card verification",
      "Comprehensive handover documentation & 30-day post-launch support",
    ],
    deliverables: ["Live Production Deployment", "Handover Documentation", "30-Day Hypercare Support"],
    wittyQuote: "A good launch is the start of the relationship, not the goodbye.",
  },
];
