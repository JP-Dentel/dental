
import type { Metadata } from "next";
import { DM_Sans, Fredoka } from "next/font/google";
import Header from "./components/Header";
import AppointmentModal from "./components/AppointmentModal";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${fredoka.variable} ${dmSans.variable} min-h-screen antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-[#f3f9fb] text-[#11243e]"
      >
        <Header />
        {children}
        <AppointmentModal />
      </body>
    </html>
  );
}
