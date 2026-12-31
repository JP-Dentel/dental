import type { Metadata } from "next";
import ContactSection from "../components/ContactSection";
import { CLINIC_INFO } from "../data/clinic";

export const metadata: Metadata = {
  title: `Contact & Book Appointment | ${CLINIC_INFO.name}, Paramathi Velur, Namakkal`,
  description:
    `Visit or call ${CLINIC_INFO.name} in ${CLINIC_INFO.fullLocation}. Call ${CLINIC_INFO.phone}, chat on WhatsApp, check directions, and book a pediatric or family dental appointment.`,
  alternates: {
    canonical: "/contact",
  },
};

const CONTACT_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: `Contact ${CLINIC_INFO.name}`,
  url: `${CLINIC_INFO.siteUrl}/contact`,
  mainEntity: {
    "@id": `${CLINIC_INFO.siteUrl}/#dentist`,
    "@type": "Dentist",
    name: CLINIC_INFO.name,
    telephone: "+917810018012",
    email: CLINIC_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC_INFO.streetAddress,
      addressLocality: CLINIC_INFO.locality,
      addressRegion: CLINIC_INFO.state,
      postalCode: CLINIC_INFO.postalCode,
      addressCountry: CLINIC_INFO.country,
    },
    hasMap: CLINIC_INFO.googleProfileUrl,
  },
};

export default function ContactPage() {
  return (
    <main className="flex w-full flex-1 flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(CONTACT_PAGE_SCHEMA),
        }}
      />
      <h1 className="sr-only">
        Contact {CLINIC_INFO.name} in {CLINIC_INFO.city}, {CLINIC_INFO.district}
      </h1>
      <ContactSection />
    </main>
  );
}
