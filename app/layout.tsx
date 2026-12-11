import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Contact form with TrivSend",
  description: "A Next.js contact form that sends email through TrivSend.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
