
import type { Metadata } from "next";
import { DM_Sans, Fredoka } from "next/font/google";
import Script from "next/script";
import SiteChrome from "./components/SiteChrome";
import "./globals.css";

const GTM_ID = "GTM-5M4W8WJD";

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
  verification: {
    google: "cIImOZMwtzgVHY9Ua5mZi0JyEQi_dXiyK3FAldnwD94",
  },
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
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <SiteChrome>{children}</SiteChrome>
      </body>
      <Script id="google-tag-manager" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
    </html>
  );
}
