import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Google Slacker — Anonymous Productivity Tracker",
  description: "Anonymous productivity tracking for big tech workers. Track actual work hours vs. perceived productivity without revealing your identity."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b4ad8b2f-be11-4156-a199-53140512f29e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
