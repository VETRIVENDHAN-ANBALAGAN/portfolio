export interface TeamMember {
  name: string;
  role: string;
  specialty: string;
  bio: string;
  quirk: string;
  focusTags: string[];
}

export const teamData: TeamMember[] = [
  {
    name: "Daniyal & Core Leads",
    role: "Full-Stack & Systems Architecture",
    specialty: "High-performance Web Architecture, Next.js, Cloud APIs",
    bio: "Obsessed with sub-second page loads, clean component architecture, and turning ambitious product ideas into reliable, scalable software that works flawlessly under pressure.",
    quirk: "Considers a 1.2-second page load an existential crisis.",
    focusTags: ["Next.js", "TypeScript", "System Design", "APIs"],
  },
  {
    name: "Creative Direction Lead",
    role: "Brand Strategy & Visual Direction",
    specialty: "Editorial Design, Visual Identity, Brand Positioning",
    bio: "Spends hours crafting typography hierarchies and tone of voice. Passionate about ensuring brands speak with intelligence, wit, and unmistakable character.",
    quirk: "Can detect an unaligned 1px hairline border from across the room.",
    focusTags: ["Brand Identity", "Editorial", "Typography", "Art Direction"],
  },
  {
    name: "UI/UX & Product Lead",
    role: "Digital Product & Interaction Design",
    specialty: "User Journeys, Figma Systems, Design Tokens",
    bio: "Designs thoughtful, friction-free interfaces for web and mobile. Believes that beauty and usability are not competing priorities, but two sides of the same coin.",
    quirk: "Tests prototype flows on non-tech family members for maximum truth.",
    focusTags: ["UI/UX", "Figma", "Design Systems", "Conversion"],
  },
  {
    name: "Motion & 3D Interactive Lead",
    role: "Motion Design & Creative Technology",
    specialty: "Three.js, WebGL, Framer Motion, Kinetic Micro-interactions",
    bio: "Transforms static screens into tactile, living web experiences. Specializes in optimized 3D geometry, responsive physics, and delightful micro-interactions.",
    quirk: "Adjusts cubic bezier curves until they feel like butter.",
    focusTags: ["Three.js", "WebGL", "Framer Motion", "Micro-Interactions"],
  },
];
