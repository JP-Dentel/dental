
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "./components/Header";
import AppointmentModal from "./components/AppointmentModal";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JP Dental Care | Family & Pediatric Dentistry",
  description:
    "JP Dental Care — Caring for smiles across generations. Family and pediatric dental clinic.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#f3f9fb] text-[#11243e]">
        <Header />
        {children}
        <AppointmentModal />
      </body>
    </html>
  );
}
