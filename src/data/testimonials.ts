export interface TestimonialItem {
  id: string;
  index: string;
  engagement: string;
  quote: string;
  authorName: string;
  authorRole: string;
  statusTag: string;
  isPlaceholder: boolean;
}

/**
 * Replace placeholder entries below with verified client quotes once signed off.
 * Per studio policy, client names and quotes are never fabricated prior to publish approval.
 */
export const testimonialsData: TestimonialItem[] = [
  {
    id: "vanigam-feedback",
    index: "01",
    engagement: "Vanigam · POS & Inventory Management",
    quote:
      "[Verified Client Quote Placeholder — Replace with founder feedback on multi-counter billing speed, SKU stock accuracy, and touchscreen usability after the Vanigam rollout.]",
    authorName: "Retail Partner Representative",
    authorRole: "Operations Lead · Retail & Wholesale [Replace on Publish]",
    statusTag: "Placeholder · Replace with verified quote",
    isPlaceholder: true,
  },
  {
    id: "kanakku-feedback",
    index: "02",
    engagement: "Kanakku · Billing & Ledger Suite",
    quote:
      "[Verified Client Quote Placeholder — Replace with finance or agency feedback on GST invoicing workflows, weekly staging demos, and ledger reporting clarity.]",
    authorName: "Business Partner Representative",
    authorRole: "Managing Partner · SMB Finance [Replace on Publish]",
    statusTag: "Placeholder · Replace with verified quote",
    isPlaceholder: true,
  },
  {
    id: "vyaparflow-feedback",
    index: "03",
    engagement: "VyaparFlow · Storefront & Fulfillment",
    quote:
      "[Verified Client Quote Placeholder — Replace with D2C brand testimonial covering custom storefront design, mobile checkout polish, and post-launch engineering support.]",
    authorName: "Brand Founder Representative",
    authorRole: "Founder · Consumer Brand [Replace on Publish]",
    statusTag: "Placeholder · Replace with verified quote",
    isPlaceholder: true,
  },
];

export const credibilityPillars = [
  {
    label: "Weekly Staging Links",
    detail: "Working Friday previews on real URLs instead of monthly slide updates.",
  },
  {
    label: "100% Source Ownership",
    detail: "Complete Git codebase, Figma system, and deploy pipeline handed to you.",
  },
  {
    label: "Direct Maker Access",
    detail: "Work directly with the designers and engineers writing your product.",
  },
];
