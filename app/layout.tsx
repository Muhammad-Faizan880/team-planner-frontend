import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Team Planner — Panthoris",
  description: "A calm, focused workspace for your team tasks.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased [scrollbar-gutter:stable]">
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
