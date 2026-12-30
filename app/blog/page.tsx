import type { Metadata } from "next";
import Link from "next/link";
import BlogListClient from "../components/BlogListClient";
import BookAppointmentButton from "../components/BookAppointmentButton";
import SectionWave from "../components/SectionWave";
import SiteFooter from "../components/SiteFooter";
import { CLINIC_INFO } from "../data/clinic";
import { fetchSanityPostsSafe } from "../lib/sanity";

export const metadata: Metadata = {
  title:
    "Dental Blogs & Smile Guides | JP Dental Care, Paramathi Velur, Namakkal",
  description:
    "Explore dentist-reviewed blogs on children's dental care, cavity prevention, painless root canals, braces, aligners, and implants from JP Dental Care in Paramathi Velur, Namakkal.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Dental Blogs & Smile Guides | JP Dental Care",
    description:
      "Practical dental tips and parent guides reviewed by Dr. J. Parthipann, MDS (Pediatric and Preventive Dentistry).",
    type: "website",
  },
};

const COLLECTION_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Blog",
      name: "JP Dental Care Blogs",
      url: `${CLINIC_INFO.siteUrl}/blog`,
      description:
        "Patient-friendly dental care blogs and preventive guides for families and children in Paramathi Velur, Namakkal.",
      publisher: {
        "@id": `${CLINIC_INFO.siteUrl}/#dentist`,
        "@type": "Dentist",
        name: CLINIC_INFO.name,
        url: CLINIC_INFO.siteUrl,
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${CLINIC_INFO.siteUrl}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blogs",
          item: `${CLINIC_INFO.siteUrl}/blog`,
        },
      ],
    },
  ],
};

export default async function BlogIndexPage() {
  const initialPosts = await fetchSanityPostsSafe();

  return (
    <>
      <main className="flex w-full flex-1 flex-col bg-[#f6f3fc]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(COLLECTION_SCHEMA),
          }}
        />

        {/* Hero Header */}
        <section
          className="w-full px-5 pb-12 pt-14 md:pb-14 md:pt-18"
          style={{
            background:
              "linear-gradient(135deg, #ecf6f7 0%, #f6f3fc 52%, #fefcf5 100%)",
          }}
          aria-labelledby="blog-index-title"
        >
          <div className="mx-auto max-w-295 text-center">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex items-center justify-center gap-2 text-[13px] font-medium text-[#4b5563]"
            >
              <Link href="/" className="transition-colors hover:text-[#648430]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[#1C2947]">Blogs</span>
            </nav>

            <span className="jp-sec-eyebrow">JP Dental Care Blogs</span>
            <h1
              id="blog-index-title"
              className="mx-auto mt-3 max-w-3xl font-heading text-[clamp(32px,4.4vw,52px)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#14213D]"
            >
              Smile Tips, Parent Guides &amp; Dental Blogs
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-[1.7] text-[#4b5563]">
              Clear, reassuring articles reviewed by{" "}
              <strong className="font-semibold text-[#1C2947]">
                {CLINIC_INFO.doctor.name}
              </strong>{" "}
              ({CLINIC_INFO.doctor.qualification}) to help families in{" "}
              {CLINIC_INFO.city} make confident oral health choices.
            </p>
          </div>
        </section>

        <SectionWave topBg="#f6f3fc" bottomBg="#f6f3fc" />

        {/* Blog Listing */}
        <section className="w-full px-5 pb-16 pt-6 md:pb-20">
          <div className="mx-auto max-w-295">
            <BlogListClient initialPosts={initialPosts} />
          </div>
        </section>

        {/* Friendly Consultation CTA */}
        <section className="w-full px-5 pb-16">
          <div className="mx-auto flex max-w-295 flex-col items-center justify-between gap-6 rounded-3xl bg-[#14213D] px-7 py-10 text-center text-white shadow-[0_18px_40px_rgba(20,33,61,0.18)] md:flex-row md:px-12 md:text-left">
            <div className="max-w-xl">
              <h2 className="font-heading text-[26px] font-semibold leading-tight md:text-[30px]">
                Have a Question About Your Child&apos;s or Family&apos;s Smile?
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-white/85">
                Articles are for general education. Book a calm consultation at{" "}
                {CLINIC_INFO.name}, {CLINIC_INFO.city} for personalised dental
                advice.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <BookAppointmentButton className="cursor-pointer rounded-full bg-[#648430] px-6 py-3 text-[14px] font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#789040]">
                Book Appointment
              </BookAppointmentButton>
              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-[14px] font-bold text-white transition hover:bg-white/20"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
