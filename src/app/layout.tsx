import type { Metadata, Viewport } from "next";
import { ToastProvider } from "@/components/ToastProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Student Toolkit - CGPA Calculator, Attendance Tracker & Study Planner",
  description:
    "Free student toolkit featuring CGPA calculator, attendance tracker, percentage calculator, study planner and exam countdown tools.",
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg"
  },
  manifest: "/site.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Student Toolkit",
    statusBarStyle: "black-translucent"
  },
  openGraph: {
    title: "Student Toolkit - CGPA Calculator, Attendance Tracker & Study Planner",
    description:
      "Free student toolkit featuring CGPA calculator, attendance tracker, percentage calculator, study planner and exam countdown tools.",
    type: "website",
    siteName: "Student Toolkit"
  },
  twitter: {
    card: "summary_large_image",
    title: "Student Toolkit - CGPA Calculator, Attendance Tracker & Study Planner",
    description:
      "Free student toolkit featuring CGPA calculator, attendance tracker, percentage calculator, study planner and exam countdown tools."
  },
  keywords: [
    "CGPA calculator",
    "attendance tracker",
    "percentage calculator",
    "study planner",
    "exam countdown",
    "student toolkit"
  ],
  authors: [{ name: "Aryan Mandavgode", url: "mailto:aryanmandavgode@gmail.com" }],
  creator: "Aryan Mandavgode",
  metadataBase: new URL("https://student-toolkit.vercel.app")
};

export const viewport: Viewport = {
  themeColor: "#07100f",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
