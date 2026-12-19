import type { Metadata } from "next";
import Tools from "@/sections/Tools";

export const metadata: Metadata = {
  title: "Tools | Junaid Tariq",
  description: "Interactive tools from Junaid Tariq, including a counter with personal record history.",
};

export default function ToolsPage() {
  return <main className="relative min-h-screen w-full pt-20"><Tools /></main>;
}
