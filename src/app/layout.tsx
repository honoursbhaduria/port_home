import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import MotionProvider from "@/components/MotionProvider";
import { FloatingDockWrapper } from "@/components/FloatingDockWrapper";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Honours Bhadauria | Founding Engineer · Full-Stack & AI",
  description:
    "Hi, I'm Honours Bhadauria — a Full-Stack Developer from Delhi, India. I build modern, scalable, and impactful web applications using Next.js, React, Tailwind CSS, Express.js, Node.js, and MongoDB. Always eager to learn, grow, and take on new challenges. Let's connect and create something impactful together! 🚀",
  keywords: [
    "Honours Bhadauria",
    "Full-Stack Developer",
    "Web Developer India",
    "Next.js Developer",
    "React Developer",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Tailwind CSS",
    "Portfolio",
  ],
  openGraph: {
    title: "Honours Bhadauria | Full-Stack Developer",
    description:
      "Building modern, scalable, and impactful web apps with Next.js, React, Tailwind CSS, Node.js, and MongoDB.",
    url: "https://port-home.vercel.app",
    siteName: "Honours Bhadauria Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Honours Bhadauria | Full-Stack Developer",
    description:
      "Full-Stack Developer from Delhi, India | Next.js, React, Node.js, MongoDB | Let's create something impactful 🚀",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${geist.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
      </head>
      <body className="antialiased relative">
        <MotionProvider>
          <Navbar />
          <div className="flex flex-col min-h-screen">
            <main className="main-container flex-1">{children}</main>
          </div>
          <FloatingDockWrapper />
        </MotionProvider>
      </body>
    </html>
  );
}
