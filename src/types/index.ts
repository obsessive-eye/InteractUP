export type AccentColor =
  | "purple"
  | "orange"
  | "lime"
  | "sky"
  | "pink"
  | "white"
  | "dark";

export interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

export interface Initiative {
  slug: string;
  name: string;
  shortTag: string;
  category:
    | "Speaking & Arts"
    | "Careers & Tech"
    | "Founders & Projects"
    | "Wellness & Global";
  accent: AccentColor;
  description: string;
  longDescription: string;
  image: string;
  video: string;
  format: string;
  pathway: string;
  howItWorks: {
    step: string;
    title: string;
    detail: string;
  }[];
  highlights: string[];
  matchingInterests: string[];
}

export interface InterestOption {
  id: string;
  label: string;
  iconName: string;
  accent: AccentColor;
}

export interface EventItem {
  id: string;
  title: string;
  category:
    | "Meetups"
    | "Workshops"
    | "Hackathons"
    | "Competitions"
    | "Public Speaking"
    | "Networking";
  dateLabel: string;
  location: string;
  description: string;
  accent: AccentColor;
  initiativeSlug: string;
  isSampleSchedule: boolean;
  ctaLabel: string;
  ctaHref: string;
}

export interface GalleryMoment {
  id: string;
  title: string;
  caption: string;
  tag: string;
  image: string;
  tilt: string;
  accent: AccentColor;
}

export interface LiveProjectTrack {
  id: string;
  title: string;
  badge: string;
  description: string;
  deliverables: string[];
  accent: AccentColor;
}

export interface PassportBadge {
  id: string;
  title: string;
  description: string;
  accent: AccentColor;
}
