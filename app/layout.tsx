
import type { Metadata } from "next";
import { DM_Sans, Fredoka } from "next/font/google";
import SiteChrome from "./components/SiteChrome";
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
  metadataBase: new URL("https://jpdentalcare.in"),
  title:
    "JP Dental Care | Pediatric & Family Dentist in Paramathi Velur, Namakkal",
  description:
    "Gentle pediatric and family dental clinic in Paramathi Velur, Namakkal. Kids dentistry, fluoride care, sealants, painless root canal, braces, aligners & dental implants by Dr. J. Parthipann, MDS.",
  openGraph: {
    siteName: "JP Dental Care",
    title:
      "JP Dental Care | Pediatric & Family Dentist in Paramathi Velur, Namakkal",
    description:
      "Trusted pediatric & family dental care in Paramathi Velur, Namakkal — kids check-ups, painless root canal, braces, aligners & implants.",
    url: "https://jpdentalcare.in",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/assets/hero-clinic-reception.webp",
        alt: "JP Dental Care clinic reception in Paramathi Velur, Namakkal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "JP Dental Care | Pediatric & Family Dentist in Paramathi Velur, Namakkal",
    description:
      "Family and pediatric dental clinic in Paramathi Velur, Namakkal led by Dr. J. Parthipann, MDS.",
    images: ["/assets/hero-clinic-reception.webp"],
  },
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
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
