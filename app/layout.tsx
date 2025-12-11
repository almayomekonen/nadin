import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Tech News Generator",
  description:
    "Generate up-to-date web tech news articles using the OpenAI API platform.",
  metadataBase: new URL("https://your-domain.com"), // <-- ADD YOUR DOMAIN
  openGraph: {
    title: "AI Tech News Generator",
    description:
      "Generate up-to-date web tech news articles using the OpenAI API platform.",
    url: "https://your-domain.com",
    siteName: "AI Tech News Generator",
    type: "website", // website | article | system | app
    images: [
      {
        url: "https://your-domain.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "AI Tech News Generator Open Graph Image",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Tech News Generator",
    description:
      "Generate up-to-date web tech news articles using the OpenAI API platform.",
    images: ["https://your-domain.com/og-image.png"],
    site: "@yourTwitterHandle",
    creator: "@yourTwitterHandle",
  },
  alternates: {
    canonical: "https://your-domain.com",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans bg-slate-950 text-slate-100">{children}</body>
    </html>
  );
}
