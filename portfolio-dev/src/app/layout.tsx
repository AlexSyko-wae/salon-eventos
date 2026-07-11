import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Code District | Full Stack Web Developer",
  description: "Portafolio profesional de desarrollo web con experiencia urbana interactiva, mapa 2D y proyecto principal Salon de Eventos.",
  applicationName: "Code District",
  authors: [{ name: "Ramon Vargas" }],
  keywords: ["Ramon Vargas", "Full Stack Web Developer", "React", "Next.js", "Portfolio", "Salon de Eventos"],
  icons: {
    icon: "/favicon.svg",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "Code District | Full Stack Web Developer",
    description: "Portafolio profesional de desarrollo web con experiencia urbana interactiva.",
    type: "website",
    locale: "es_MX",
    siteName: "Code District",
  },
  twitter: {
    card: "summary",
    title: "Code District | Full Stack Web Developer",
    description: "Portafolio profesional de Ramon Vargas.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
