import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "DigNep - Custom Software, AI, Web, Mobile Apps & Cloud Solutions",
  description: "DigNep is a full-stack software and technology partner building custom software, AI solutions, websites, mobile apps, APIs, cloud systems, and enterprise security for businesses across every industry.",
  keywords: "custom software development, AI solutions, web development, mobile app development, API integration, SaaS engineering, cloud computing, cybersecurity, networking, DigNep",
  authors: [{ name: "DigNep" }],
  icons: {
    icon: "/dignep-favicon.png",
    shortcut: "/dignep-favicon.png",
    apple: "/dignep-favicon.png",
  },
  openGraph: {
    title: "DigNep - Custom Software, AI, Web, Apps & Cloud Engineering",
    description: "End-to-end software, AI, websites, mobile applications, APIs, cloud, and security solutions for modern businesses in every niche.",
    url: "https://dignep.com",
    type: "website",
    },
};

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
        <Navbar />
        <div style={{ flex: 1 }}>{children}</div>
        <Footer />
      </body>
    </html>
  );
}
