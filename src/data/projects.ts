export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  image: string;
  year: string;
  deliverables: string[];
  techStack: string[];
  clientType: string;
  scopeSummary: string;
  statusLabel: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: "hypercart-commerce",
    title: "HyperCart Commerce",
    category: "E-commerce Solutions",
    tagline: "Headless retail engine built for contemporary lifestyle apparel.",
    description:
      "An editorial storefront pairing magazine-grade product storytelling with fast App Router transitions, multi-currency checkout, and a persistent cart drawer.",
    image: "/projects/hypercart.svg",
    year: "2025",
    deliverables: [
      "Headless Storefront",
      "Visual Cart Drawer",
      "Checkout Architecture",
      "Design System",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe API", "Framer Motion"],
    clientType: "Direct-to-Consumer Apparel",
    scopeSummary: "Full storefront frontend, checkout integration, and editorial layout system",
    statusLabel: "Featured Architecture Showcase",
  },
  {
    id: "studio-kura",
    title: "Studio Kura Architecture",
    category: "Personal Branding",
    tagline: "Minimalist spatial portfolio & monograph for a residential architecture practice.",
    description:
      "An asymmetric, typography-first digital identity and spatial archive designed to let brutalist and biophilic project photography breathe without visual noise.",
    image: "/projects/kura.svg",
    year: "2025",
    deliverables: [
      "Visual Identity",
      "Interactive Portfolio Web App",
      "Editorial Typography",
      "Project Monograph",
    ],
    techStack: ["Next.js", "Tailwind CSS", "Three.js", "Lucide React"],
    clientType: "Architectural Practice & Founder",
    scopeSummary: "Brand visual identity, asymmetric layout architecture, and project archive",
    statusLabel: "Portfolio Concept & Case Study",
  },
  {
    id: "pulsestack-saas",
    title: "PulseStack Observability",
    category: "Software Solutions",
    tagline: "Real-time telemetry and infrastructure interface for engineering teams.",
    description:
      "Designed and engineered a unified telemetry interface organizing high-density cluster metrics into clear, actionable workflows with custom visualization primitives.",
    image: "/projects/pulsestack.svg",
    year: "2024",
    deliverables: [
      "Full-Stack SaaS MVP",
      "Real-Time Telemetry UI",
      "Custom Charting Library",
      "Light/Dark Design Tokens",
    ],
    techStack: ["React", "TypeScript", "Tailwind CSS", "WebSockets", "Node.js"],
    clientType: "B2B Developer Infrastructure",
    scopeSummary: "Product UI/UX system, telemetry visualization components, and API layer",
    statusLabel: "Production Software Architecture",
  },
  {
    id: "kavya-spatial-audio",
    title: "Kavya Spatial Audio",
    category: "Creative & Design",
    tagline: "Acoustic brand identity and interactive WebGL soundscape experience.",
    description:
      "A multisensory identity and browser playground for an experimental sound studio where visitors manipulate 3D geometric nodes to sculpt generative audio frequencies.",
    image: "/projects/kavya.svg",
    year: "2024",
    deliverables: [
      "Acoustic Brand Identity",
      "WebGL Interactive Canvas",
      "Kinetic Typography",
      "Micro-Interaction Engine",
    ],
    techStack: ["Three.js", "Web Audio API", "Framer Motion", "Tailwind CSS"],
    clientType: "Audio Post-Production Studio",
    scopeSummary: "Brand identity direction, Web Audio synthesis, and 3D canvas choreography",
    statusLabel: "Interactive Web Showcase",
  },
];
