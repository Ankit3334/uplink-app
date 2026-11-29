import type { Metadata, Viewport } from "next";
import { Press_Start_2P, VT323 } from "next/font/google";
import { ThemeToggle } from "@/src/components/theme-toggle";
import "./globals.css";

// Retro Game typography: VT323 for reading copy, Press Start 2P for UI/headings.
const vt323 = VT323({
  variable: "--font-vt323",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: true,
});

const pressStart2P = Press_Start_2P({
  variable: "--font-press-start-2p",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "UPLINK",
  description: "Underground signal feed. Boost, thread, broadcast.",
  manifest: "/manifest.json",
  appleWebApp: {
    statusBarStyle: "black-translucent",
    title: "UPLINK",
  },
  other: {
    "apple-mobile-web-app-capable": "yes",
    "mobile-web-app-capable": "yes",
  },
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: ["/icon-192.png"],
    apple: [{ url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  // Required for env(safe-area-inset-*) to resolve on iOS.
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${vt323.variable} ${pressStart2P.variable} h-full bg-white antialiased dark:bg-black`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              '(function(){try{if(localStorage.getItem("uplink-theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}})()',
          }}
        />
      </head>
      <body className="safe-area-top min-h-full bg-white font-sans text-black dark:bg-black dark:text-white">
        <ThemeToggle />
        {children}
      </body>
    </html>
  );
}
