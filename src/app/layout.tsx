import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hope Church Australia",
  description:
    "Welcome to Hope Church Australia. A multicultural family church located in Varsity Lakes, Gold Coast.",
  openGraph: {
    title: "Hope Church Australia",
    description:
      "Welcome to Hope Church Australia. A multicultural family church located in Varsity Lakes, Gold Coast.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hope Church Australia",
    description:
      "Welcome to Hope Church Australia. A multicultural family church located in Varsity Lakes, Gold Coast.",
  },
};

import { ScrollToTop } from "@/components/shared/ScrollToTop";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
