import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { PlaygroundProvider } from "@/components/shared/PlaygroundContext";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { JoinModal } from "@/components/shared/JoinModal";
import { CustomCursor } from "@/components/shared/CustomCursor";
import { Analytics } from "@vercel/analytics/next";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "InteractUp — Meet. Connect. Explore. Experience.",
    template: "%s | InteractUp",
  },
  description:
    "A 100% free, inclusive community playground for students, young professionals, and founders across 45+ campuses. Meet interesting people, discover initiatives, and make something happen.",
  openGraph: {
    title: "InteractUp — Meet. Connect. Explore. Experience.",
    description:
      "Meet interesting people, discover exciting things, and find your place in a community that's always moving.",
    type: "website",
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('interactup_theme_v1');
    var isDark = saved ? saved === 'dark' : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    if (isDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg-page)] text-[var(--text-primary)] selection:bg-[#C9EF72] selection:text-[#24212D]">
        <ThemeProvider>
          <PlaygroundProvider>
            <CustomCursor />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <JoinModal />
          </PlaygroundProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
