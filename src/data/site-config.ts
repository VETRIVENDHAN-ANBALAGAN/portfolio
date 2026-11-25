export interface SiteConfig {
  name: string;
  wordmark: string;
  tagline: string;
  philosophy: string;
  positioning: string;
  contact: {
    email: string;
    phone: string;
    phoneDisplay: string;
    whatsappUrl: string;
    address: string;
  };
  navigation: Array<{ label: string; href: string }>;
  socials: Array<{ name: string; url: string; handle: string }>;
}

export const siteConfig: SiteConfig = {
  name: "BrandMachii",
  wordmark: "BRANDMACHII",
  tagline: "Good ideas. Better execution.",
  philosophy: "We take ideas seriously. Ourselves? Not always.",
  positioning: "Independent Creative & Technology Studio",
  contact: {
    email: "hey.brandmachi@gmail.com",
    phone: "9025116795",
    phoneDisplay: "+91 90251 16795",
    whatsappUrl:
      "https://wa.me/919025116795?text=Hey%20BrandMachii!%20We%20have%20an%20idea%20we'd%20love%20to%20discuss.",
    address: "India • Working with clients worldwide",
  },
  navigation: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "The Machiis", href: "#team" },
    { label: "Contact", href: "#contact" },
  ],
  socials: [
    { name: "LinkedIn", url: "https://linkedin.com", handle: "company/brandmachii" },
    { name: "Instagram", url: "https://instagram.com", handle: "@brandmachii" },
    { name: "X (Twitter)", url: "https://x.com", handle: "@brandmachii" },
    { name: "GitHub", url: "https://github.com", handle: "@brandmachii" },
  ],
};
