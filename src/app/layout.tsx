import LocalFont from "next/font/local";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import Navbar from "@/components/Navbar";
import AmbientBackground from "@/components/AmbientBackground";
import CustomCursor from "@/components/CustomCursor";
import GeminiAssistant from "@/components/GeminiAssistant";
import InitialPageLoader from "@/components/InitialPageLoader";
import { ThemeProvider } from "@/context/ThemeContext";
import { MotionProvider } from "@/components/ui/MotionPrimitives";
import { getSiteContent } from "@/lib/site-content";
import "./globals.css";

const local = LocalFont({
  src: [
    {
      path: "../../public/fonts/light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/italic.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../public/fonts/medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/semibold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/extrabold.ttf",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-local",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Junaid Tariq — Full Stack Developer",
  description:
    "Junaid Tariq's portfolio showcasing full-stack web apps, AI & IoT integrations, and modern UI/UX engineering.",
  icons: {
    icon: "/logo2.png",
  },
};

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteContent = await getSiteContent();
  const defaultTheme = siteContent.theme;
  return (
    <html
      lang="en"
      data-mode="dark"
      className={`${local.variable} ${local.className}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-[var(--accent)]/30">
        <ThemeProvider defaultTheme={defaultTheme as unknown as { mode?: "dark" | "light"; presetId?: string }}>
          <MotionProvider>
            <InitialPageLoader />
            <AmbientBackground />
            {/* <CustomCursor /> */}
            <Navbar />
            {children}
            <GeminiAssistant />
            <Analytics />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
