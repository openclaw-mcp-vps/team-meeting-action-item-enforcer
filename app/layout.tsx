import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ActionEnforcer – Automatically Track & Chase Meeting Action Items",
  description: "Extract action items from meeting transcripts and send automated follow-ups until completed. Built for team leads and project managers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="899a95b7-9bf0-4841-8a7c-686903976621"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
