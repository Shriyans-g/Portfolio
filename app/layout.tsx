import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import { site } from "@/data/stops";

export const metadata: Metadata = {
  title: `${site.name} · ${site.headline}`,
  description: site.intro,
  openGraph: { title: site.name, description: site.intro },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
