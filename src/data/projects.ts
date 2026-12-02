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
    id: "vanigam-pos",
    title: "Vanigam",
    category: "POS & Inventory Management",
    tagline: "Point-of-sale billing, live SKU tracking, and multi-counter stock control.",
    description:
      "Fast touchscreen POS & inventory management built for retail stores and wholesalers — pairing split-second barcode checkout with automated stock alerts.",
    image: "/projects/vanigam-pos.jpg",
    year: "2025",
    deliverables: [
      "Touch POS Terminal UI",
      "Real-Time SKU Inventory Engine",
      "GST Invoice & Barcode Billing",
      "Low-Stock Alert Workflows",
    ],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    clientType: "Retail & Wholesale Operations",
    scopeSummary: "End-to-end POS interface, inventory ledger sync, and thermal billing engine",
    statusLabel: "Flagship Software Product",
  },
  {
    id: "kanakku-finance",
    title: "Kanakku",
    category: "Billing & Ledger Suite",
    tagline: "Automated GST invoicing, cashflow analytics, and business bookkeeping.",
    description:
      "Clean accounting and GST ledger software turning complex daily payouts, supplier bills, and tax reconciliations into single-screen financial clarity.",
    image: "/projects/kanakku-finance.jpg",
    year: "2025",
    deliverables: [
      "GST Billing Engine",
      "Interactive Revenue Telemetry",
      "Invoice Status Tracking",
      "Automated Ledger Export",
    ],
    techStack: ["React", "TypeScript", "Node.js", "Charts UI"],
    clientType: "SMBs & Service Agencies",
    scopeSummary: "Financial dashboard architecture, PDF invoice generator, and tax categorization",
    statusLabel: "Custom Business Software",
  },
  {
    id: "vyaparflow-commerce",
    title: "VyaparFlow",
    category: "E-commerce & Fulfillment",
    tagline: "Headless D2C storefront paired with live order dispatch tracking.",
    description:
      "High-speed commerce engine combining clean editorial storefronts with real-time courier milestones from cart checkout through doorstep delivery.",
    image: "/projects/vyaparflow-commerce.jpg",
    year: "2025",
    deliverables: [
      "Headless Web Storefront",
      "Mobile Order Tracking App",
      "Checkout & Payment Flows",
      "Dispatch Webhook System",
    ],
    techStack: ["Next.js", "Stripe / Razorpay", "Framer Motion", "Tailwind CSS"],
    clientType: "Direct-to-Consumer Brands",
    scopeSummary: "Multi-device commerce platform and unified shipment tracking portal",
    statusLabel: "Production Commerce System",
  },
  {
    id: "nizhal-portal",
    title: "Nizhal",
    category: "Scheduling & Client CRM",
    tagline: "Studio booking calendar, project timelines, and client portal in one workspace.",
    description:
      "Collaborative scheduling and client portal designed for creative studios and consultants to manage sessions, approvals, and deliverables cleanly.",
    image: "/projects/nizhal-portal.jpg",
    year: "2024",
    deliverables: [
      "Calendar Slot Engine",
      "Client Deliverable Portals",
      "Team Schedule Matrix",
      "Notification Workflows",
    ],
    techStack: ["Next.js", "TypeScript", "Prisma", "Tailwind CSS"],
    clientType: "Creative Studios & Agencies",
    scopeSummary: "Booking UI, milestone progress trackers, and role-based client portal",
    statusLabel: "SaaS Web Application",
  },
  {
    id: "astraops-fleet",
    title: "AstraOps",
    category: "Fleet & Dispatch Software",
    tagline: "Live route visibility, driver telemetry, and hub dispatch command center.",
    description:
      "Real-time operations suite giving logistics coordinators live vehicle mapping, route optimization cues, and instant dispatch status updates.",
    image: "/projects/astraops-fleet.jpg",
    year: "2024",
    deliverables: [
      "Live Vector Route Map",
      "Dispatch Queue Console",
      "WebSocket Telemetry Stream",
      "Shift & Hub Reporting",
    ],
    techStack: ["React", "TypeScript", "WebSockets", "MapLibre GL"],
    clientType: "Logistics & Supply Chain",
    scopeSummary: "Live tracking map overlay, fleet queue state machine, and telemetry feed",
    statusLabel: "Enterprise Operations Tool",
  },
];
