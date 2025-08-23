import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

import { ConvexAuthNextjsServerProvider } from "@convex-dev/auth/nextjs/server";
import { ConvexClientProvider } from "./convex-client-provider";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Notes AI",
    default: "Notes AI",
  },
  description:
    "An app for storing notes with an AI chatbot integration built in Convex and Vercel's AI SDK",
  icons: {
    icon: '/logo.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* <head>
        <link rel="icon" href="/logo.ico" sizes="32" />
      </head> */}
      <body className={`${geistSans.className} antialiased`}>
        <ConvexAuthNextjsServerProvider>
          <ConvexClientProvider>{children}</ConvexClientProvider>
          <Toaster position="top-right" />
        </ConvexAuthNextjsServerProvider>
      </body>
    </html>
  );
}
