import type { Metadata } from "next";
import "./globals.css";
import { TRPCProvider } from "@/components/providers/TRPCProvider";

export const metadata: Metadata = {
  title: "Church of Christ | Mumford",
  description:
    "Welcome to Church of Christ - A loving community of believers committed to following Christ, serving others, and spreading the Gospel to all nations.",
  keywords: [
    "church",
    "christ",
    "faith",
    "worship",
    "bible study",
    "sermons",
    "prayer",
    "community",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        <TRPCProvider>
          {children}
        </TRPCProvider>
      </body>
    </html>
  );
}
