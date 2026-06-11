import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Skilltree AI — Turn anything into a skill tree",
    template: "%s · Skilltree AI",
  },
  description:
    "Paste a YouTube video or type a topic. Get a game-like learning path with lessons, quizzes, flashcards, challenges and spaced review.",
};

export const viewport: Viewport = {
  themeColor: "#070b14",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
