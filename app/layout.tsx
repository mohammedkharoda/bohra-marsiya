/* eslint-disable @next/next/no-page-custom-font -- Fonts are intentionally loaded once in the App Router root layout. */
import type { Metadata, Viewport } from "next";
import { Shell } from "@/components/Shell";
import { BottomPlayer } from "@/components/Player/BottomPlayer";
import "./globals.css";
export const metadata: Metadata = {
  title: {
    default: "Bohra Marsiya — A collection for the heart",
    template: "%s · Bohra Marsiya",
  },
  description:
    "Explore Marsiya, Nauha, Madeh, Naat, Salaam, Qasida, Dua, Munajaat and Tasbeeh. A credited collection of public recitations for the Dawoodi Bohra community.",
  applicationName: "Bohra Marsiya",
  icons: { icon: "/icon.svg" },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#183d35",
};
const themeScript =
  "try{document.documentElement.dataset.theme=localStorage.getItem('bohra-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){}";
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;450;500;550;600;650;700&family=Amiri:wght@400;700&family=Libre+Caslon+Display&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Shell>{children}</Shell>
        <BottomPlayer />
      </body>
    </html>
  );
}
