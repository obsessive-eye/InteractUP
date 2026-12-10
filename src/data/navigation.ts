import { NavItem } from "@/types";

export interface NavGroup {
  label: string;
  href: string;
  badge?: string;
  children?: {
    label: string;
    description: string;
    href: string;
    badge?: string;
  }[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Explore",
    href: "/explore",
    children: [
      {
        label: "Discover",
        description: "Search pathways, moods & live tracks",
        href: "/explore",
      },
      {
        label: "Immersion",
        description: "New Delhi university immersion program",
        href: "/immersion",
        badge: "NEW",
      },
      {
        label: "Circle Matches",
        description: "Match your interests to communities",
        href: "/find-your-circle",
      },
      {
        label: "Community",
        description: "Stories, passport & WhatsApp circles",
        href: "/community",
      },
    ],
  },
  {
    label: "Experiences",
    href: "/events",
    badge: "LIVE",
    children: [
      {
        label: "Events",
        description: "Weekly fluency batches & city mixers",
        href: "/events",
      },
      {
        label: "Event Gallery",
        description: "Polaroid memories & lightbox archive",
        href: "/community#community",
      },
      {
        label: "Announcements",
        description: "Active slots & community updates",
        href: "/events#announcements",
      },
      {
        label: "Speak Booth",
        description: "Impromptu speaking practice & timer",
        href: "/speak-booth",
      },
      {
        label: "Streak Arena",
        description: "Consistency ladder & challenge tracker",
        href: "/streak-arena",
      },
    ],
  },
  {
    label: "Initiatives",
    href: "/initiatives",
    badge: "13",
    children: [
      {
        label: "All 13 Initiatives",
        description: "Explore the full InteractUp Universe",
        href: "/initiatives",
      },
      {
        label: "Mind Nutrients",
        description: "Peer sessions on AI, valuations & strategy",
        href: "/initiatives/mind-nutrients",
      },
      {
        label: "Start Up Launchpad",
        description: "MVP checklists, pitching & co-builders",
        href: "/startup-launchpad",
      },
    ],
  },
  {
    label: "Our Network",
    href: "/colleges",
    children: [
      {
        label: "National Core Committee",
        description: "Student & alumni leadership directory",
        href: "/about#committee",
      },
      {
        label: "Colleges",
        description: "45+ campus chapters & partnerships",
        href: "/colleges",
      },
      {
        label: "Companies",
        description: "Live projects & brand collaborations",
        href: "/companies",
      },
      {
        label: "Impacts & Brand",
        description: "Pan-India reach & verified milestones",
        href: "/companies#impact",
      },
    ],
  },
  {
    label: "About",
    href: "/about",
  },
];

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Explore", href: "/explore" },
  { label: "Events", href: "/events", badge: "LIVE" },
  { label: "Community", href: "/community" },
  { label: "Initiatives", href: "/initiatives", badge: "13" },
  { label: "About", href: "/about" },
];

export const SECONDARY_NAV_ITEMS: NavItem[] = [
  { label: "Find Your Circle", href: "/find-your-circle" },
  { label: "Colleges", href: "/colleges" },
  { label: "Companies", href: "/companies" },
];

export const AUTHENTIC_LINKS = {
  whatsappCommunity: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0",
  whatsappAlt: "https://chat.whatsapp.com/DP8whg5bU2RAB50nalQCEU?mode=ac_t",
  whatsappDirect: "https://wa.me/918383848516",
  linkedin: "https://www.linkedin.com/company/interactup/",
  instagram: "https://www.instagram.com/interactup/",
  collegeForm: "https://forms.gle/HPDf9FKAobU9k91t7",
  feedbackForm: "https://forms.gle/HYiU5XBBmQqhFTzx6",
};
