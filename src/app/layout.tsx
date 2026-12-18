import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource/pixelify-sans/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marcelino Oktaviansyah | AI Engineer, Full-Stack Engineer & SDET",
  description: "Portfolio of Marcelino Oktaviansyah: AI and full-stack engineer and SDET with 6+ years in banking, fintech, OTT streaming and telecom. Builds AI gateways, RAG systems and test automation.",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Marcelino Oktaviansyah",
    jobTitle: "AI Engineer, Full-Stack Engineer and SDET",
    url: "https://oktamarcel.vercel.app",
    sameAs: [
      "https://linkedin.com/in/marcelino-oktaviansyah-7b6767390"
    ]
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" as="image" href="/sunset.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
