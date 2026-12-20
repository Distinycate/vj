import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai_Looped, Nunito } from "next/font/google";
import "./globals.css";
import NetworkStatus from "@/components/NetworkStatus";
import ToasterProvider from "@/components/ui/ToasterProvider";

const ibmPlexThaiLooped = IBM_Plex_Sans_Thai_Looped({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vocab Journey",
  description: "Adaptive Vocabulary Learning and Assessment Platform",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Vocab Journey",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      translate="no"
      className={`${ibmPlexThaiLooped.variable} ${nunito.variable} h-full antialiased notranslate`}
    >
      <head>
        <meta name="google" content="notranslate" />
        {/* Keep React in control of the DOM. Errors must not replace document.body. */}
      </head>
      <body className="min-h-full flex flex-col bg-slate-950 font-sans leading-relaxed">
        <NetworkStatus />
        <ToasterProvider />
        {children}
      </body>
    </html>
  );
}
