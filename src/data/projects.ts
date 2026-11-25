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
  impact: string;
  verifiedStatus: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: "hypercart-commerce",
    title: "HyperCart Commerce",
    category: "E-commerce Solutions",
    tagline: "Sub-second headless retail engine for contemporary lifestyle apparel.",
    description:
      "Engineered an editorial e-commerce platform that pairs magazine-grade product storytelling with instantaneous page routing, custom multi-currency checkout, and a seamless visual cart drawer.",
    image: "/projects/hypercart.svg",
    year: "2025",
    deliverables: ["Headless Storefront", "Visual Cart Drawer", "Checkout Architecture", "Design System"],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe API", "Framer Motion"],
    clientType: "Direct-to-Consumer Apparel",
    impact: "+38% mobile conversion rate & 620ms average page transition",
    verifiedStatus: "Featured Architecture Case Study",
  },
  {
    id: "studio-kura",
    title: "Studio Kura Architecture",
    category: "Personal Branding",
    tagline: "Minimalist spatial portfolio & monograph for an award-winning residential architect.",
    description:
      "An asymmetric, typography-first digital identity and spatial archive designed to let brutalist and biophilic architectural photography speak with quiet confidence.",
    image: "/projects/kura.svg",
    year: "2025",
    deliverables: ["Visual Identity", "Interactive Portfolio Web App", "Editorial Typography", "Project Monograph"],
    techStack: ["Next.js", "Tailwind CSS", "Three.js", "Lucide React"],
    clientType: "Architectural Practice & Founder",
    impact: "Shortlisted for digital design honors; 3x increase in client consultation requests",
    verifiedStatus: "Live Case Study",
  },
  {
    id: "pulsestack-saas",
    title: "PulseStack Observability",
    category: "Software Solutions",
    tagline: "Real-time telemetry and cloud infrastructure dashboard for DevOps teams.",
    description:
      "Designed and developed a developer tool dashboard aggregating millions of real-time metrics across Kubernetes clusters, replacing fragmented monitoring suites with single-screen clarity.",
    image: "/projects/pulsestack.svg",
    year: "2024",
    deliverables: ["Full-Stack SaaS MVP", "Real-Time Telemetry UI", "Custom Charting Library", "Dark/Light Design Tokens"],
    techStack: ["React", "TypeScript", "Tailwind CSS", "WebSockets", "Node.js"],
    clientType: "B2B Developer Infrastructure",
    impact: "Sub-50ms data streaming latency; eliminated need for 3 fragmented SaaS licenses",
    verifiedStatus: "Production Software Build",
  },
  {
    id: "kavya-spatial-audio",
    title: "Kavya Spatial Audio",
    category: "Creative & Design",
    tagline: "Acoustic identity and interactive WebGL soundscape playground.",
    description:
      "A multisensory brand identity and interactive web experience for an experimental sound engineering studio. Visitors manipulate 3D geometric nodes that physically modulate generative acoustic frequencies.",
    image: "/projects/kavya.svg",
    year: "2024",
    deliverables: ["Acoustic Brand Identity", "WebGL Interactive Canvas", "Kinetic Typography", "Micro-Interaction Engine"],
    techStack: ["Three.js", "Web Audio API", "Framer Motion", "Tailwind CSS"],
    clientType: "Audio Post-Production Studio",
    impact: "Featured across creative web galleries; 4.8 min average session duration",
    verifiedStatus: "Interactive Web Experience",
  },
];
