import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/motion-provider";
import { themeInitScript } from "@/lib/theme";
import { SITE } from "@/src/data/site";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-heading",
});

// O favicon (app/icon.png), o ícone da Apple (app/apple-icon.png) e a imagem
// de compartilhamento (app/opengraph-image.png) são detectados pelo Next.js.
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.seo.title,
  description: SITE.seo.description,
  applicationName: SITE.shortName,
  authors: [{ name: SITE.about.name }],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: SITE.shortName,
    title: SITE.seo.title,
    description: SITE.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.seo.title,
    description: SITE.seo.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      data-theme="dark"
      className={`${manrope.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Aplica o tema salvo antes da pintura, para não piscar */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body suppressHydrationWarning>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
