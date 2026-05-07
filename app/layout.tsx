import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Self-Voting Detection | Detect Fake Engagement & Vote Manipulation",
  description: "API service that detects self-voting, fake engagement, and manipulation patterns across platforms using ML-powered behavioral analysis."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4ae2ffac-bd3c-463e-9b91-425a4bae66a6"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
