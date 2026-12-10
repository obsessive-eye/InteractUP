import {
  GalleryMoment,
  InterestOption,
  LiveProjectTrack,
  PassportBadge,
} from "@/types";

export const INTEREST_OPTIONS: InterestOption[] = [
  { id: "technology", label: "Technology", iconName: "Cpu", accent: "sky" },
  { id: "gaming", label: "Gaming", iconName: "Gamepad2", accent: "purple" },
  { id: "design", label: "Design", iconName: "Palette", accent: "pink" },
  { id: "photography", label: "Photography", iconName: "Camera", accent: "orange" },
  { id: "public-speaking", label: "Public Speaking", iconName: "Mic", accent: "lime" },
  { id: "entrepreneurship", label: "Entrepreneurship", iconName: "Rocket", accent: "orange" },
  { id: "movies", label: "Movies", iconName: "Film", accent: "pink" },
  { id: "travel", label: "Travel", iconName: "Compass", accent: "sky" },
  { id: "music", label: "Music", iconName: "Music", accent: "purple" },
  { id: "sports", label: "Sports", iconName: "Trophy", accent: "lime" },
  { id: "creativity", label: "Creativity", iconName: "Sparkles", accent: "pink" },
  { id: "personal-development", label: "Personal Development", iconName: "TrendingUp", accent: "sky" },
];

export const MOOD_EXPERIENCES = [
  {
    id: "meet-people",
    title: "MEET PEOPLE",
    subtitle: "Discover communities and interesting people.",
    detail: "Coffee chats, Connect Circle tables, and city chapter mixers where strangers become friends.",
    href: "/community",
    accent: "lime" as const,
    sticker: "Zero-Ego",
    image: "/assets/images/hologram_friends.png",
  },
  {
    id: "explore-events",
    title: "EXPLORE EVENTS",
    subtitle: "Find workshops, competitions, meetups and activities.",
    detail: "Weekly fluency batches, InspireTalk sessions, hack nights, and national speaking contests.",
    href: "/events",
    accent: "sky" as const,
    sticker: "Always On",
    image: "/assets/images/hologram_stage.png",
  },
  {
    id: "find-interest",
    title: "FIND YOUR INTEREST",
    subtitle: "Discover initiatives, hobbies and communities.",
    detail: "Tap what makes you tick—from Theatre Group and Photography to AI & Financial Valuations.",
    href: "/find-your-circle",
    accent: "pink" as const,
    sticker: "13 Circles",
    image: "/assets/images/hologram_speaking.png",
  },
  {
    id: "make-something",
    title: "MAKE SOMETHING HAPPEN",
    subtitle: "Explore projects, entrepreneurship and collaboration.",
    detail: "Team up in Blueprint Syndicate, pitch at Start-Up Group, or execute pan-India Live Projects.",
    href: "/initiatives",
    accent: "orange" as const,
    sticker: "Build Live",
    image: "/assets/images/hologram_networking.png",
  },
];

export const GALLERY_MOMENTS: GalleryMoment[] = [
  {
    id: "moment-1",
    title: "Core Student Community",
    caption: "Mock interviews & national speaking rounds across disciplines.",
    tag: "Core Community",
    image: "/assets/initiatives/core-community.jpg",
    tilt: "-rotate-2",
    accent: "lime",
  },
  {
    id: "moment-2",
    title: "Connect Circle Hangouts",
    caption: "Where strangers become friends over candid city chapter conversations.",
    tag: "Connect Circle",
    image: "/assets/initiatives/connect-circle.jpg",
    tilt: "rotate-2",
    accent: "pink",
  },
  {
    id: "moment-3",
    title: "Fluency & Debate Tables",
    caption: "Weekly impromptu speaking sessions that turn stage fear into confidence.",
    tag: "Fluency",
    image: "/assets/initiatives/fluency.jpg",
    tilt: "-rotate-1",
    accent: "sky",
  },
  {
    id: "moment-4",
    title: "Blueprint Syndicate",
    caption: "Builders sketching, prototyping, and stress-testing new ideas together.",
    tag: "Builders",
    image: "/assets/initiatives/blueprint-syndicate.jpg",
    tilt: "rotate-1",
    accent: "orange",
  },
  {
    id: "moment-5",
    title: "Theatre & Stagecraft",
    caption: "Improv warm-ups, scriptwriting, and fearless vocal projection.",
    tag: "Theatre Group",
    image: "/assets/initiatives/theatre-group.jpg",
    tilt: "-rotate-2",
    accent: "purple",
  },
  {
    id: "moment-6",
    title: "InteractUp Social Drives",
    caption: "Grassroots school mentoring and community care across local neighbourhoods.",
    tag: "Social Impact",
    image: "/assets/initiatives/interactup-social.jpg",
    tilt: "rotate-2",
    accent: "lime",
  },
];

export const LIVE_PROJECT_TRACKS: LiveProjectTrack[] = [
  {
    id: "mystery-audit",
    title: "Mystery Audit",
    badge: "Past Live Project • Pan-India",
    description:
      "On-ground customer experience evaluations, branch service-quality checks, and compliance reporting executed across Indian cities by trained student observers.",
    deliverables: ["Branch experience scorecards", "Photo & timestamped field logs", "Multi-city compliance reports"],
    accent: "purple",
  },
  {
    id: "fixed-asset-audit",
    title: "Fixed Asset Audit",
    badge: "Past Live Project",
    description:
      "Systematic physical asset verification, tagging, and location reconciliation across distributed offices and retail outlets.",
    deliverables: ["Asset tagging & verification", "Location reconciliation", "Condition & exception logs"],
    accent: "sky",
  },
  {
    id: "stock-audit",
    title: "Stock Audit",
    badge: "Past Live Project",
    description:
      "Warehouse and retail physical inventory verification, SKU checks, and accurate stock reconciliation at scale.",
    deliverables: ["Physical inventory count", "SKU variance checks", "Warehouse audit summaries"],
    accent: "lime",
  },
  {
    id: "market-research",
    title: "Pan-India Market & Youth Research",
    badge: "Pan-India Track",
    description:
      "Primary field surveys, retail checks, and authentic Gen-Z & student consumer insights across 45+ cities.",
    deliverables: ["Primary field surveys", "Qualitative campus focus groups", "Regional consumer insight decks"],
    accent: "orange",
  },
  {
    id: "campus-activation",
    title: "Campus Activation & Youth Awareness",
    badge: "45+ Campuses",
    description:
      "High-energy campus outreach, product launches, and student-led brand awareness drives across Engineering, Law, Management & Arts colleges.",
    deliverables: ["Campus pop-ups & demos", "Student ambassador drives", "Engagement & reach metrics"],
    accent: "pink",
  },
  {
    id: "corporate-collabs",
    title: "Corporate Collaborations & Competitions",
    badge: "Managed Leagues",
    description:
      "Custom corporate collaborations, national case leagues, and managed student competitions co-designed with brand teams.",
    deliverables: ["End-to-end case league ops", "Multi-campus participation", "Talent & idea discovery"],
    accent: "white",
  },
];

export const ICEBREAKER_PROMPTS: string[] = [
  "If you could travel anywhere tomorrow, where would you go?",
  "What's a weird hobby or rabbit hole you fell into recently?",
  "If you had to host a 15-minute talk with zero prep, what topic would you pick?",
  "What's the best spontaneous hangout or trip you've ever said yes to?",
  "If you could build a tiny app or club for your campus tomorrow, what would it do?",
  "Coffee, chai, or midnight street food—what's your go-to conversation fuel?",
  "What's one skill you'd love to learn from someone sitting across the table?",
  "Which movie, song, or book instantly puts you in a good mood?",
];

export const PASSPORT_BADGES: PassportBadge[] = [
  {
    id: "first-hello",
    title: "First Hello",
    description: "Stepped into the InteractUp playground and said hi.",
    accent: "lime",
  },
  {
    id: "fluency-speaker",
    title: "Fluency Speaker",
    description: "Explored Fluency & impromptu speaking circles.",
    accent: "sky",
  },
  {
    id: "circle-builder",
    title: "Circle Builder",
    description: "Matched your interests to discover your people.",
    accent: "pink",
  },
  {
    id: "live-observer",
    title: "Live Project Observer",
    description: "Checked out pan-India Live Projects & real execution.",
    accent: "orange",
  },
];
