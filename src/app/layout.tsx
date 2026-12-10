import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shlok Rajput — Robotics, Embedded Systems & Automation | Shlok Labs",
  description:
    "Engineering portfolio of Shlok Rajput, featuring autonomous robotics, embedded systems, industrial automation, computer vision and IoT projects.",
  keywords: [
    "Shlok Rajput",
    "Robotics Engineer",
    "Embedded Systems",
    "IoT",
    "Industrial Automation",
    "AI",
    "Computer Vision",
    "SLAM",
    "ROS 2",
    "ESP32",
    "Raspberry Pi",
    "MATLAB",
    "Siemens PLC",
  ],
  authors: [{ name: "Shlok Rajput" }],
  openGraph: {
    title: "Shlok Rajput — Robotics, Embedded Systems & Automation | Shlok Labs",
    description:
      "Engineering portfolio of Shlok Rajput, featuring autonomous robotics, embedded systems, industrial automation, computer vision and IoT projects.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shlok Rajput — Robotics, Embedded Systems & Automation | Shlok Labs",
    description:
      "Engineering portfolio of Shlok Rajput, featuring autonomous robotics, embedded systems, industrial automation, computer vision and IoT projects.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="dark h-full antialiased" style={{ colorScheme: 'dark' }}>
      <body
        className="min-h-full flex flex-col bg-[#0a0a0a] text-[#fafafa]"
        style={{
          fontFamily: "var(--font-sans)",
        }}
      >
        {children}
      </body>
    </html>
  );
}
