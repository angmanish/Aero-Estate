import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agents — Real Estate Made Easy & Transparent",
  description:
    "Discover handpicked luxury homes and architectural residences with transparent guidance at every step.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth antialiased">
      <body className="min-h-screen bg-white text-[#0b0b0b] font-sans selection:bg-[#12eb5b] selection:text-[#0b0b0b]">
        {children}
      </body>
    </html>
  );
}
