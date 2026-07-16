export interface Project {
  slug: string;
  index: number;
  title: string;
  category: string;
  type: string;
  tags: string[];
  year?: string;
  overview: string;
  brief?: string;
  tools?: string[];
  /** Number of columns in the gallery grid (default 7) */
  galleryColumns?: number;
  /** Array of image URLs */
  gallery?: string[];
  /** Thumbnail shown on listing page */
  thumbnail?: string;
}

export const projects: Project[] = [
  {
    slug: "oa-united-group",
    index: 1,
    title: "OA UNITED GROUP",
    category: "Social Media Design",
    type: "Social Media Design",
    tags: [
      "Social Media Design",
      "Visual Brand Identity",
      "Manipulation Design",
    ],
    year: "Project 2023 – 2025",
    overview:
      "OA UNITED GROUP is a financial services business from Malaysia focused on providing secure, reliable, and professional financial solutions. With a strong commitment to integrity and excellent service, OA UNITED GROUP helps individuals and businesses manage their financial needs more effectively.",
    brief:
      "Create strong brand image as a professional, trustworthy, and credible financial service provider.",
    tools: ["Ai", "Ps"],
    galleryColumns: 7,
    thumbnail: "/assets/images/default.png",
    gallery: Array.from({ length: 14 }, () => "/assets/images/default.png"),
  },
  {
    slug: "hongjoo-brand-launch",
    index: 2,
    title: "Hongjoo Brand Launch",
    category: "Branding",
    type: "Brand Identity",
    tags: ["Brand Identity", "Visual Design", "Logo Design"],
    year: "2024",
    overview:
      "A complete brand identity system built from the ground up for Hongjoo Digital Marketing Agency.",
    brief:
      "Design a modern, memorable brand that resonates with digital-savvy clients.",
    tools: ["Ai", "Figma"],
    galleryColumns: 5,
    thumbnail: "/assets/images/default.png",
    gallery: Array.from({ length: 10 }, () => "/assets/images/default.png"),
  },
  {
    slug: "viral-reels-campaign",
    index: 3,
    title: "Viral Reels Campaign",
    category: "Social Media",
    type: "Instagram Reels",
    tags: ["Short-Form Video", "Content Strategy", "Instagram"],
    year: "2024",
    overview:
      "A series of Instagram Reels crafted to drive organic reach and audience engagement.",
    brief:
      "Produce scroll-stopping content that converts viewers into followers.",
    tools: ["Pr", "Ae"],
    galleryColumns: 7,
    thumbnail: "/assets/images/default.png",
    gallery: Array.from({ length: 21 }, () => "/assets/images/default.png"),
  },
  {
    slug: "google-ads-scale-up",
    index: 4,
    title: "Google Ads Scale-Up",
    category: "Ads",
    type: "Paid Ads",
    tags: ["Google Ads", "Performance Marketing", "SEM"],
    year: "2024",
    overview:
      "Scaled Google Ads campaigns for a local e-commerce brand, reducing CPA by 40%.",
    brief:
      "Optimise ad spend and improve ROAS across search and display networks.",
    tools: ["Google Ads", "GA4"],
    galleryColumns: 5,
    thumbnail: "/assets/images/default.png",
    gallery: Array.from({ length: 10 }, () => "/assets/images/default.png"),
  },
  {
    slug: "content-calendar-q1",
    index: 5,
    title: "Content Calendar Q1",
    category: "Content",
    type: "Content Strategy",
    tags: ["Content Planning", "Copywriting", "Social Media"],
    year: "2025",
    overview:
      "Full Q1 content calendar and copy suite delivered for a F&B brand.",
    brief: "Plan and produce 90 days of consistent, on-brand content.",
    tools: ["Notion", "Canva"],
    galleryColumns: 7,
    thumbnail: "/assets/images/default.png",
    gallery: Array.from({ length: 14 }, () => "/assets/images/default.png"),
  },
  {
    slug: "e-commerce-social-kit",
    index: 6,
    title: "E-Commerce Social Kit",
    category: "Social Media",
    type: "Social Media Kit",
    tags: ["Template Design", "Social Media Kit", "E-Commerce"],
    year: "2024",
    overview:
      "A ready-to-use social media template kit built for a fashion e-commerce store.",
    brief:
      "Create 30+ editable templates that keep the feed consistent and on-brand.",
    tools: ["Figma", "Ps"],
    galleryColumns: 7,
    thumbnail: "/assets/images/default.png",
    gallery: Array.from({ length: 14 }, () => "/assets/images/default.png"),
  },
  {
    slug: "landing-page-redesign",
    index: 7,
    title: "Landing Page Redesign",
    category: "Web",
    type: "Web Design",
    tags: ["UI/UX", "Web Design", "Conversion Optimisation"],
    year: "2025",
    overview:
      "Redesigned a landing page for a SaaS tool, increasing conversion rate by 25%.",
    brief: "Simplify the UX and strengthen the CTA hierarchy.",
    tools: ["Figma", "Next.js"],
    galleryColumns: 5,
    thumbnail: "/assets/images/default.png",
    gallery: Array.from({ length: 10 }, () => "/assets/images/default.png"),
  },
  {
    slug: "meta-ads-funnel",
    index: 8,
    title: "Meta Ads Funnel",
    category: "Ads",
    type: "Facebook & IG Ads",
    tags: ["Meta Ads", "Funnel Strategy", "Retargeting"],
    year: "2025",
    overview:
      "Built a full-funnel Meta Ads strategy from awareness to retargeting for a property brand.",
    brief: "Drive qualified leads at the lowest possible CPL.",
    tools: ["Meta Ads Manager", "Ps"],
    galleryColumns: 7,
    thumbnail: "/assets/images/default.png",
    gallery: Array.from({ length: 14 }, () => "/assets/images/default.png"),
  },
  {
    slug: "visual-brand-guide",
    index: 9,
    title: "Visual Brand Guide",
    category: "Branding",
    type: "Brand Guidelines",
    tags: ["Brand Guidelines", "Typography", "Colour System"],
    year: "2024",
    overview:
      "A comprehensive visual brand guide covering logo usage, colour, typography, and tone.",
    brief:
      "Give the client a single source of truth for all brand communications.",
    tools: ["Ai", "Figma"],
    galleryColumns: 5,
    thumbnail: "/assets/images/default.png",
    gallery: Array.from({ length: 10 }, () => "/assets/images/default.png"),
  },
];
