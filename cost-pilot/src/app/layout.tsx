import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cost Pilot — LLM Cost Optimizer",
  description:
    "Map your LLM workloads, compare model costs, and explore realistic savings from routing, caching, and batch pricing.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
