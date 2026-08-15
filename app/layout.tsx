import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mabuifind.com"),
  title: "Mabui Receipt Organizer | Gmail Receipt Organizer",
  description: "Save Gmail receipt and invoice attachments into organized Google Drive folders.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Mabui Receipt Organizer",
    description: "Save Gmail receipt and invoice attachments into organized Google Drive folders.",
    url: "/",
    siteName: "Mabui Receipt Organizer",
    images: [{ url: "/og-image.svg", width: 1200, height: 630 }],
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
