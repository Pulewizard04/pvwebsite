import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  Building2,
  CalendarDays,
  ChartColumn,
  Clapperboard,
  Compass,
  FileText,
  Film,
  Images,
  LayoutGrid,
  Lightbulb,
  Megaphone,
  MessageCircle,
  MessagesSquare,
  MousePointerClick,
  Package,
  Palette,
  PenTool,
  Presentation,
  Repeat,
  Rocket,
  Shapes,
  Smartphone,
  Sparkles,
  Store,
  Target,
  TrendingUp,
  UserRound,
  Users,
  Zap,
} from "lucide-react";

export type ServiceKey = "social" | "design" | "motion" | "campaigns";

export type Service = {
  key: ServiceKey;
  number: string;
  icon: LucideIcon;
  title: string;
  short: string;
  kicker: string;
  headline: string;
  pitch: string;
  includes: { label: string; icon: LucideIcon }[];
  outcome: string;
};

/** Ordered on purpose: marketing leads, design powers it, motion and campaigns amplify it. */
export const services: Service[] = [
  {
    key: "social",
    number: "01",
    icon: Megaphone,
    title: "Social Media Marketing",
    short: "Social media",
    kicker: "Where it starts",
    headline: "Show up consistently. Look credible. Get chosen.",
    pitch: "For most small businesses, social media is the shopfront customers visit first. I plan, design and manage content that keeps your brand visible, builds trust with every post and turns attention into real enquiries.",
    includes: [
      { label: "Content strategy & monthly calendars", icon: CalendarDays },
      { label: "Post, carousel & story design", icon: LayoutGrid },
      { label: "Short-form reels & video edits", icon: Clapperboard },
      { label: "Page setup & profile optimisation", icon: Smartphone },
      { label: "Paid ad creatives", icon: Target },
      { label: "Monthly performance reports", icon: ChartColumn },
    ],
    outcome: "A feed that looks professional, posts that go out on time, and clear numbers on what is working.",
  },
  {
    key: "design",
    number: "02",
    icon: PenTool,
    title: "Graphic Design & Brand Identity",
    short: "Graphic design",
    kicker: "What makes it work",
    headline: "Marketing gets you seen. Design makes you remembered.",
    pitch: "Every post, flyer and package is a piece of graphic design. I build the visual identity your marketing stands on, so customers recognise you instantly and your brand looks the same everywhere it appears.",
    includes: [
      { label: "Logo design", icon: Shapes },
      { label: "Brand identity systems", icon: Palette },
      { label: "Brand guidelines", icon: FileText },
      { label: "Flyers, posters & print", icon: Images },
      { label: "Business cards & stationery", icon: BadgeCheck },
      { label: "Packaging & labels", icon: Package },
    ],
    outcome: "One recognisable look across your feed, your shopfront and everything you hand to a customer.",
  },
  {
    key: "motion",
    number: "03",
    icon: Clapperboard,
    title: "Motion & Video Content",
    short: "Motion & video",
    kicker: "What holds attention",
    headline: "Movement that stops the scroll.",
    pitch: "Video is where attention lives. I edit reels, animate logos and produce short product and event videos that explain your offer quickly and keep people watching to the end.",
    includes: [
      { label: "Reels & short-form edits", icon: Film },
      { label: "Logo animations", icon: Sparkles },
      { label: "Product & app walkthroughs", icon: MousePointerClick },
      { label: "Event highlight videos", icon: Users },
      { label: "Motion graphics for ads", icon: Zap },
    ],
    outcome: "Video content that feels native to the feed and still carries your brand from the first frame to the last.",
  },
  {
    key: "campaigns",
    number: "04",
    icon: Target,
    title: "Campaigns & Digital Advertising",
    short: "Campaigns & ads",
    kicker: "What drives results",
    headline: "Launches and promotions with a clear goal.",
    pitch: "When you need sales, sign-ups or footfall, I plan and design campaigns that carry one clear message across social media, ads, print and WhatsApp, then measure what each one delivered.",
    includes: [
      { label: "Campaign concept & messaging", icon: Lightbulb },
      { label: "Ad creatives for Meta & Google", icon: Target },
      { label: "Product & service launch kits", icon: Rocket },
      { label: "WhatsApp & email graphics", icon: MessageCircle },
      { label: "Pitch & presentation decks", icon: Presentation },
      { label: "Results tracking", icon: TrendingUp },
    ],
    outcome: "Campaigns that look unmistakably like you and come with a clear read on what they achieved.",
  },
];

export const audiences = [
  {
    icon: Store,
    title: "Small businesses",
    copy: "Shops, salons, restaurants and service providers that need to look established and stay visible without hiring a full marketing team.",
    need: "Consistency & a professional look",
  },
  {
    icon: Building2,
    title: "SMEs",
    copy: "Growing companies that need marketing and design to keep pace with the business: launches, campaigns and a brand that scales with them.",
    need: "Campaigns & a brand that scales",
  },
  {
    icon: UserRound,
    title: "Personal brands",
    copy: "Founders, creatives and professionals building authority online, with a presence that feels like them and earns trust before the first call.",
    need: "Authority & a recognisable presence",
  },
];

export const engagements = [
  {
    icon: Repeat,
    title: "Monthly social retainer",
    copy: "Ongoing content, design and page management, planned a month ahead so your brand never goes quiet.",
    items: ["Monthly content calendar", "Designed posts, carousels & reels", "Monthly performance report"],
    featured: true,
  },
  {
    icon: Palette,
    title: "Brand starter",
    copy: "A complete visual identity for new businesses, or for established ones ready for a fresh start.",
    items: ["Logo & brand system", "Brand guidelines", "Social & print templates"],
    featured: false,
  },
  {
    icon: Rocket,
    title: "Campaign or one-off",
    copy: "Focused support for a launch, a promotion, an event or a single piece of design.",
    items: ["Campaign concept", "Ad & social creatives", "Launch-ready files"],
    featured: false,
  },
];

export const processSteps = [
  { icon: MessagesSquare, title: "Discovery call", copy: "We talk through your business, your customers and what success should look like." },
  { icon: Compass, title: "Strategy & plan", copy: "I review your current presence and map out the content, look and channels that fit your goals." },
  { icon: PenTool, title: "Design & create", copy: "Content and design produced to the plan, with review rounds so everything looks and sounds like you." },
  { icon: TrendingUp, title: "Launch & grow", copy: "We publish, measure and refine. Monthly reports show what is working and what comes next." },
];

/** Media used across the services visuals. Videos are vertical reels from /public/reels. */
export const serviceMedia = {
  socialReels: ["/reels/video_2.mp4", "/reels/video_12.mp4", "/reels/video_9.mp4"],
  motionReels: { main: "/reels/video_11.mp4", side: "/reels/video_4.mp4", product: "/reels/video_3.mp4" },
  brand: {
    kometsa: "/portfolio-projects/05-kometsa-production/images/picture_1.webp",
    beautyPost: "/portfolio-projects/09-beauty-works-by-sue/images/picture_2.webp",
    beautyMark: "/portfolio-projects/09-beauty-works-by-sue/images/picture_5.webp",
    plated: "/portfolio-projects/07-plated-by-sam/images/picture_4.webp",
  },
};
