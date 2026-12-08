import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/figtree";
import "./globals.css";
import ThemeProvider from "@/providers/theme-provider";
import { Toaster } from "@/app-components/ui/sonner";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-self-seven.vercel.app"),
  title: "Abhishek Nigam | SDE II, cross-platform mobile, desktop & web apps",
  description:
    "Portfolio of Abhishek Nigam, SDE II at Skypoint. I build and ship apps across iOS, Android, macOS, Windows and web with React Native, Electron and React.",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "Abhishek Nigam | SDE II",
    description: "I build apps that ship to every screen: iOS, Android, macOS, Windows and web.",
    url: "https://portfolio-self-seven.vercel.app/",
    images: ["/profile.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0e1324",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script defer src="https://cloud.umami.is/script.js" data-website-id="220ca3c2-4de5-4186-aa89-e2ba0425b199"></script>
      </head>
      <body className="antialiased">
        <ThemeProvider attribute="class" forcedTheme="dark" defaultTheme="dark" disableTransitionOnChange>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
