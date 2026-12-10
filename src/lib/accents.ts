import { AccentColor } from "@/types";

export const ACCENT_BG: Record<AccentColor, string> = {
  purple: "bg-[#7554E8] text-white",
  orange: "bg-[#FF8057] text-[#24212D]",
  lime: "bg-[#C9EF72] text-[#24212D]",
  sky: "bg-[#8CDDF5] text-[#24212D]",
  pink: "bg-[#FFC6D9] text-[#24212D]",
  white: "bg-white text-[#24212D]",
  dark: "bg-[#24212D] text-[#FFF9F0]",
};

export const ACCENT_SOFT_BG: Record<AccentColor, string> = {
  purple: "bg-[#E7DEFF] text-[#1E0060]",
  orange: "bg-[#FFDBD0] text-[#3A0B00]",
  lime: "bg-[#EBF9C3] text-[#151F00]",
  sky: "bg-[#DAF5FF] text-[#001F27]",
  pink: "bg-[#FFECF0] text-[#31101E]",
  white: "bg-white text-[#24212D]",
  dark: "bg-[#24212D] text-[#FFF9F0]",
};
