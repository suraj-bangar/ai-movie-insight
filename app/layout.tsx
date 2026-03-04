import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Movie Insight Builder | Brew",
  description:
    "Enter any IMDb movie ID and get AI-powered audience sentiment analysis, ratings, cast, and more.",
  keywords: ["movie", "AI", "sentiment", "IMDb", "film analysis"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
