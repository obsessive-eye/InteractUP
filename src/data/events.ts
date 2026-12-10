import { EventItem } from "@/types";
import { AUTHENTIC_LINKS } from "./navigation";

export const EVENTS: EventItem[] = [
  {
    id: "fluency-batch",
    title: "Fluency & Impromptu Speaking Batch",
    category: "Public Speaking",
    dateLabel: "Weekly • Mon / Wed & Weekend Batches",
    location: "Live Online • Small Groups (4–6 People)",
    description:
      "Interactive impromptu speaking and operations coaching batches capped at small sizes so every participant gets stage time and personal feedback—100% free.",
    accent: "sky",
    initiativeSlug: "fluency",
    isSampleSchedule: false,
    ctaLabel: "Join via WhatsApp",
    ctaHref: AUTHENTIC_LINKS.whatsappCommunity,
  },
  {
    id: "connect-circle-bangalore",
    title: "Connect Circle: City Chapter Meetup",
    category: "Meetups",
    dateLabel: "Weekend Chapter Mixer (Sample Format)",
    location: "Bengaluru & Pan-India City Chapters",
    description:
      "Offline chapter mixer for students and young professionals across all streams. Exchange zero-ego referrals, share stories, and build real friendships.",
    accent: "pink",
    initiativeSlug: "connect-circle",
    isSampleSchedule: true,
    ctaLabel: "Request Chapter Invite",
    ctaHref: AUTHENTIC_LINKS.whatsappCommunity,
  },
  {
    id: "mind-nutrients-batch",
    title: "Mind Nutrients: AI, Valuations & Strategy",
    category: "Workshops",
    dateLabel: "Weekly Peer Cohort (Sample Format)",
    location: "Online Peer Room • 6–7 Builders",
    description:
      "Pick a modern topic—AI workflows, financial valuation, or business strategy—study it independently, and teach it back to your peer group under a timer.",
    accent: "lime",
    initiativeSlug: "mind-nutrients",
    isSampleSchedule: true,
    ctaLabel: "Explore Mind Nutrients",
    ctaHref: "/initiatives/mind-nutrients",
  },
  {
    id: "blueprint-prototype-jam",
    title: "Blueprint Syndicate: Napkin-to-Prototype Jam",
    category: "Hackathons",
    dateLabel: "Bi-Weekly Builder Sprint (Sample Format)",
    location: "Online Co-Build Lab",
    description:
      "Bring a rough idea on a napkin, team up with student designers and coders, and prototype a testable concept in one high-energy sprint.",
    accent: "orange",
    initiativeSlug: "blueprint-syndicate",
    isSampleSchedule: true,
    ctaLabel: "Explore Blueprint",
    ctaHref: "/initiatives/blueprint-syndicate",
  },
  {
    id: "inspire-talk-founders",
    title: "InspireTalk: Candid Playbooks With Leaders",
    category: "Networking",
    dateLabel: "Monthly Speaker Series (Sample Format)",
    location: "Live Interactive Session + Q&A",
    description:
      "Industry leaders, VPs, and founders share unfiltered career lessons, execution playbooks, and take live questions from students.",
    accent: "purple",
    initiativeSlug: "inspire-talk",
    isSampleSchedule: true,
    ctaLabel: "View InspireTalk",
    ctaHref: "/initiatives/inspire-talk",
  },
  {
    id: "national-speaking-league",
    title: "Core Community: National Speaking & Case Contests",
    category: "Competitions",
    dateLabel: "Rolling Campus Rounds (Sample Format)",
    location: "45+ Campuses Pan-India",
    description:
      "Compete across debates, case challenges, and mock interviews with students from Engineering, Law, Medical, Management, and Arts.",
    accent: "white",
    initiativeSlug: "core-student-community",
    isSampleSchedule: true,
    ctaLabel: "Explore Core Community",
    ctaHref: "/initiatives/core-student-community",
  },
];
