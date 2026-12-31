import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BookAppointmentButton from "../components/BookAppointmentButton";
import SectionWave from "../components/SectionWave";
import SiteFooter from "../components/SiteFooter";
import { CLINIC_INFO } from "../data/clinic";
import "./about.css";

export const metadata: Metadata = {
  title:
    "About Us | JP Dental Care — Pediatric & Family Dentist in Paramathi Velur, Namakkal",
  description:
    "Learn about JP Dental Care at Sakthi Nagar St, Paramathi, Velur, Tamil Nadu 638182. Led by Dr. J. Parthipann (MDS, Pediatric and Preventive Dentist), caring for kids, adults, and seniors across Paramathi Velur and Namakkal.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title:
      "About JP Dental Care | Pediatric & Family Dentist in Paramathi Velur, Namakkal",
    description:
      "Meet Dr. J. Parthipann (MDS, Pediatric and Preventive Dentist) and explore JP Dental Care's gentle, modern clinic in Paramathi Velur, Namakkal.",
    url: "/about",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/assets/clinic-reception-wide.webp",
        alt: "JP Dental Care reception lounge in Paramathi Velur, Namakkal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "About JP Dental Care | Pediatric & Family Dentist in Paramathi Velur, Namakkal",
    description:
      "Family and pediatric dental care in Paramathi Velur, Namakkal led by Dr. J. Parthipann, MDS.",
    images: ["/assets/clinic-reception-wide.webp"],
  },
};

const ABOUT_FAQS = [
  {
    question: "Who is the lead dentist at JP Dental Care in Paramathi Velur?",
    answer:
      "JP Dental Care is led by Dr. J. Parthipann, a Dental Council Registered specialist holding an MDS in Pediatric and Preventive Dentistry, providing gentle care for infants, children, adults, and seniors across Paramathi Velur and Namakkal.",
  },
  {
    question: "Does JP Dental Care treat adults as well as children?",
    answer:
      "Yes. While we specialize in child-friendly pediatric dentistry (check-ups, fluoride, sealants, pulp therapy, and tongue-tie assessment), we also provide complete adult and senior treatments including cleanings, painless root canals, crowns, braces, clear aligners, implants, and dentures.",
  },
  {
    question: "Where is JP Dental Care located in Paramathi Velur, Namakkal?",
    answer:
      "JP Dental Care is located at Sakthi Nagar St, Paramathi, Velur, Tamil Nadu 638182 in Namakkal district, welcoming families from Paramathi Velur, Velur, and nearby Namakkal communities.",
  },
  {
    question: "What are the clinic timings and how can I book an appointment?",
    answer:
      "JP Dental Care is open Monday to Saturday from 9:30 AM to 8:30 PM. You can book an appointment online on our website, call +91 7810018012 directly, or message us on WhatsApp for quick slot confirmation.",
  },
] as const;

const ABOUT_SCHEMA_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${CLINIC_INFO.siteUrl}/about#aboutpage`,
      url: `${CLINIC_INFO.siteUrl}/about`,
      name: `About ${CLINIC_INFO.name} — Pediatric & Family Dentist in ${CLINIC_INFO.city}, ${CLINIC_INFO.district}`,
      description:
        "Clinic story, mission, vision, and clinical leadership of JP Dental Care in Paramathi Velur, Namakkal.",
      inLanguage: "en-IN",
      mainEntity: {
        "@id": `${CLINIC_INFO.siteUrl}/#dentist`,
      },
    },
    {
      "@type": "Dentist",
      "@id": `${CLINIC_INFO.siteUrl}/#dentist`,
      name: CLINIC_INFO.name,
      url: CLINIC_INFO.siteUrl,
      telephone: "+917810018012",
      email: CLINIC_INFO.email,
      image: `${CLINIC_INFO.siteUrl}/assets/clinic-reception-wide.webp`,
      logo: `${CLINIC_INFO.siteUrl}/assets/jp-dental-logo.webp`,
      medicalSpecialty: ["Pediatric", "Dentistry"],
      address: {
        "@type": "PostalAddress",
        streetAddress: CLINIC_INFO.streetAddress,
        addressLocality: CLINIC_INFO.locality,
        addressRegion: CLINIC_INFO.state,
        postalCode: CLINIC_INFO.postalCode,
        addressCountry: CLINIC_INFO.country,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 11.110743589059243,
        longitude: 78.00452567504671,
      },
      hasMap: CLINIC_INFO.googleProfileUrl,
      areaServed: [
        { "@type": "City", name: CLINIC_INFO.city },
        { "@type": "AdministrativeArea", name: CLINIC_INFO.district },
        { "@type": "State", name: CLINIC_INFO.state },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "09:30",
          closes: "20:30",
        },
      ],
      sameAs: [
        CLINIC_INFO.social.instagram,
        CLINIC_INFO.social.youtube,
        CLINIC_INFO.social.facebook,
        CLINIC_INFO.googleProfileUrl,
      ],
      founder: {
        "@id": `${CLINIC_INFO.siteUrl}/#doctor`,
      },
    },
    {
      "@type": "Person",
      "@id": `${CLINIC_INFO.siteUrl}/#doctor`,
      name: CLINIC_INFO.doctor.name,
      jobTitle: "Pediatric and Preventive Dentist (MDS)",
      worksFor: {
        "@id": `${CLINIC_INFO.siteUrl}/#dentist`,
      },
      image: `${CLINIC_INFO.siteUrl}/assets/hero-doctor-suite.webp`,
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${CLINIC_INFO.siteUrl}/about#breadcrumb`,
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
          name: "About Us",
          item: `${CLINIC_INFO.siteUrl}/about`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${CLINIC_INFO.siteUrl}/about#faq`,
      mainEntity: ABOUT_FAQS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

function ToothIcon() {
  return (
    <svg
      viewBox="0 0 500 440"
      fill="none"
      stroke="currentColor"
      strokeWidth="28"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        d="M250 58
           C214 28 160 18 112 24
           C50 32 24 84 30 144
           C35 186 56 218 72 264
           C88 312 96 382 118 408
           C138 430 168 416 184 374
           C198 338 214 278 250 278
           C286 278 302 338 316 374
           C332 416 362 430 382 408
           C404 382 412 312 428 264
           C444 218 465 186 470 144
           C476 84 450 32 388 24
           C340 18 286 28 250 58Z"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <span className="jp-about-check" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 6L9 17l-5-5" />
      </svg>
    </span>
  );
}

export default function AboutPage() {
  return (
    <>
      <main className="jp-about-page">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ABOUT_SCHEMA_GRAPH),
          }}
        />

        {/* =====================================
            1. ABOUT HERO
        ===================================== */}

        <section
          id="about-hero"
          className="jp-about-hero"
          aria-labelledby="jp-about-hero-title"
        >
          <div className="jp-about-container">
            <nav aria-label="Breadcrumb" className="jp-about-breadcrumb">
              <Link href="/" className="jp-about-breadcrumb-link">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span>About Us</span>
            </nav>

            <div className="jp-about-hero-grid">
              <div className="jp-about-hero-copy">
                <span className="jp-about-eyebrow">
                  ABOUT {CLINIC_INFO.name} • {CLINIC_INFO.city},{" "}
                  {CLINIC_INFO.district}
                </span>

                <h1
                  id="jp-about-hero-title"
                  className="jp-about-hero-title"
                >
                  Trusted Pediatric &amp; Family Dental Clinic in Paramathi
                  Velur
                </h1>

                <p className="jp-about-hero-desc">
                  Led by{" "}
                  <strong className="font-semibold text-[#11243e]">
                    {CLINIC_INFO.doctor.name}
                  </strong>{" "}
                  ({CLINIC_INFO.doctor.qualification}), {CLINIC_INFO.name} in{" "}
                  {CLINIC_INFO.city}, {CLINIC_INFO.district} makes every dental
                  visit calm, reassuring, and personal &mdash; from a
                  child&apos;s first tooth check-up to preventive and
                  restorative dentistry for parents and seniors.
                </p>

                <div className="jp-about-trust-row">
                  <div className="jp-about-trust-pill">
                    <span
                      className="jp-about-trust-dot"
                      aria-hidden="true"
                    />
                    <span>MDS Pediatric &amp; Family Care</span>
                  </div>

                  <div className="jp-about-trust-pill">
                    <span
                      className="jp-about-trust-dot"
                      aria-hidden="true"
                    />
                    <span>Gentle Pain-Free Treatments</span>
                  </div>

                  <div className="jp-about-trust-pill">
                    <span
                      className="jp-about-trust-dot"
                      aria-hidden="true"
                    />
                    <span>Hospital-Grade Sterilization</span>
                  </div>
                </div>
              </div>

              {/* HERO IMAGE */}

              <div className="jp-about-hero-media">
                <div className="jp-about-hero-frame">
                  <Image
                    src="/assets/clinic-reception-wide.webp"
                    alt="JP Dental Care welcoming reception area in Paramathi Velur, Namakkal"
                    width={1024}
                    height={408}
                    priority
                    quality={100}
                    sizes="(max-width: 960px) 100vw, 50vw"
                    className="jp-about-hero-img"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Playful Splash Wave Bottom Edge */}
          <div className="jp-about-hero-wave" aria-hidden="true">
            <svg
              viewBox="0 0 1440 120"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d="M0 54C75 28 138 78 215 92C308 108 386 44 484 54C578 64 646 98 738 82C830 66 894 26 988 38C1074 49 1138 96 1236 86C1324 77 1386 38 1440 52V120H0V54Z"
                fill="#ffffff"
              />
              <ellipse cx="145" cy="40" rx="22" ry="11" fill="#ffffff" />
              <circle cx="520" cy="42" r="9" fill="#ffffff" />
              <ellipse cx="892" cy="70" rx="18" ry="8" fill="#ffffff" />
              <circle cx="1292" cy="42" r="10" fill="#ffffff" />
            </svg>
          </div>
        </section>

        {/* =====================================
            2. OUR STORY
        ===================================== */}

        <section
          id="our-story"
          className="jp-about-story"
          aria-labelledby="jp-our-story-title"
        >
          <div className="jp-about-container">
            <div className="jp-about-story-grid">
              <div className="jp-about-story-media">
                <div className="jp-about-story-frame">
                  <Image
                    src="/assets/about/our-story.webp"
                    alt="Dr. J. Parthipann beside a modern dental chair at JP Dental Care, Paramathi Velur"
                    width={1043}
                    height={535}
                    quality={100}
                    sizes="(max-width: 960px) 100vw, 48vw"
                    className="jp-about-story-img"
                    style={{
                      width: "100%",
                      objectFit: "cover",
                      objectPosition: "right center",
                    }}
                  />
                </div>

                <div className="jp-about-story-float-card">
                  <span className="jp-about-story-float-label">
                    Built for Comfort
                  </span>

                  <p className="jp-about-story-float-text">
                    Unhurried visits, kid-friendly guidance, and transparent
                    care in {CLINIC_INFO.city}, {CLINIC_INFO.district}.
                  </p>
                </div>
              </div>

              <div className="jp-about-story-copy">
                <span className="jp-about-section-eyebrow">OUR STORY</span>

                <h2
                  id="jp-our-story-title"
                  className="jp-about-section-title"
                >
                  A Calm Dental Home in Paramathi Velur Built on Trust &amp;
                  Compassion
                </h2>

                <p
                  className="jp-about-story-p"
                  style={{
                    textAlign: "justify",
                    textJustify: "inter-word",
                  }}
                >
                  {CLINIC_INFO.name} was founded at {CLINIC_INFO.address} with
                  a simple conviction: positive early dental experiences shape a
                  lifetime of confident oral health. Too many children and
                  adults grow up fearing the dental chair simply because they
                  were rushed or left out of the conversation.
                </p>

                <p
                  className="jp-about-story-p"
                  style={{
                    textAlign: "justify",
                    textJustify: "inter-word",
                  }}
                >
                  Guided by dedicated pediatric and preventive dentistry
                  standards under {CLINIC_INFO.doctor.name}, we created a
                  soothing clinical space serving families across{" "}
                  {CLINIC_INFO.city} and {CLINIC_INFO.district}. By pairing
                  empathetic communication with rotary endodontics, soft-tissue
                  lasers, and hospital-grade sterilization, every check-up and
                  treatment feels gentle and reassuring.
                </p>

                <ul className="jp-about-story-list">
                  <li>
                    <CheckIcon />
                    <span>
                      Dedicated MDS pediatric &amp; complete family care under
                      one roof in Paramathi Velur
                    </span>
                  </li>

                  <li>
                    <CheckIcon />
                    <span>
                      Honest treatment explanations with parent-first
                      transparency
                    </span>
                  </li>

                  <li>
                    <CheckIcon />
                    <span>
                      Calm, child-friendly clinic thoughtfully paced for anxious
                      little smiles and seniors alike
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <SectionWave topBg="#ffffff" bottomBg="#eef7f7" />

        {/* =====================================
            3. PREMIUM MISSION & VISION
        ===================================== */}

        <section
          id="mission-vision"
          className="jp-purpose"
          aria-labelledby="jp-mv-title"
        >
          <div className="jp-purpose-wave-top" aria-hidden="true" />

          <div className="jp-purpose-wave-bottom" aria-hidden="true" />

          <div className="jp-about-container jp-purpose-container">
            {/* SECTION HEADING */}

            <header className="jp-about-section-header jp-purpose-header">
              <span className="jp-about-section-eyebrow">OUR PURPOSE</span>

              <h2 id="jp-mv-title" className="jp-about-section-title">
                Guided by Empathy &amp; Clinical Excellence
              </h2>

              <p className="jp-about-section-subtitle">
                Every treatment plan reflects our commitment to comfort,
                honesty, and lasting oral wellness for families across{" "}
                {CLINIC_INFO.city} and {CLINIC_INFO.district}.
              </p>
            </header>

            {/* =====================================
                OUR MISSION
            ===================================== */}

            <article className="jp-purpose-row jp-purpose-mission">
              <div className="jp-purpose-media">
                <svg
                  viewBox="-14 -14 528 468"
                  className="jp-purpose-image"
                  role="img"
                  aria-label="Pediatric dentist providing gentle dental care to a child at JP Dental Care, Paramathi Velur"
                >
                  <defs>
                    <path
                      id="jp-mission-tooth-shape"
                      d="M250 58
                         C214 28 160 18 112 24
                         C50 32 24 84 30 144
                         C35 186 56 218 72 264
                         C88 312 96 382 118 408
                         C138 430 168 416 184 374
                         C198 338 214 278 250 278
                         C286 278 302 338 316 374
                         C332 416 362 430 382 408
                         C404 382 412 312 428 264
                         C444 218 465 186 470 144
                         C476 84 450 32 388 24
                         C340 18 286 28 250 58Z"
                    />

                    <clipPath id="jp-mission-mask">
                      <use href="#jp-mission-tooth-shape" />
                    </clipPath>

                    <linearGradient
                      id="jp-mission-gradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#92B8A0" />
                      <stop offset="50%" stopColor="#0E8E97" />
                      <stop offset="100%" stopColor="#74903B" />
                    </linearGradient>
                  </defs>

                  <image
                    href="/assets/about/mission.webp"
                    x="0"
                    y="0"
                    width="500"
                    height="440"
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#jp-mission-mask)"
                  />

                  <use
                    href="#jp-mission-tooth-shape"
                    fill="none"
                    stroke="url(#jp-mission-gradient)"
                    strokeWidth="16"
                    strokeLinejoin="round"
                  />

                  <use
                    href="#jp-mission-tooth-shape"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="7"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div className="jp-purpose-copy">
                <div className="jp-purpose-label">
                  <ToothIcon />
                  <span>Our Mission</span>
                </div>

                <h3>Gentle, Preventive-First Care for Every Age</h3>

                <p>
                  To deliver compassionate, anxiety-free dentistry using modern
                  clinical techniques&mdash;helping children grow up cavity-free
                  and fearless while restoring strong, natural smiles for
                  parents and seniors.
                </p>
              </div>
            </article>

            {/* =====================================
                HEART WAVE DIVIDER
            ===================================== */}

            <div className="jp-purpose-divider" aria-hidden="true">
              <svg viewBox="0 0 1200 110" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="jp-purpose-line">
                    <stop offset="0%" stopColor="#92B8A0" stopOpacity="0.2" />
                    <stop offset="50%" stopColor="#0E8E97" />
                    <stop offset="100%" stopColor="#92B8A0" stopOpacity="0.2" />
                  </linearGradient>
                </defs>

                <path
                  d="M0 25
                     C200 25 320 120 570 58
                     M630 58
                     C850 0 1000 0 1200 55"
                  fill="none"
                  stroke="url(#jp-purpose-line)"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              <div className="jp-purpose-heart">
                <svg
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    d="M24 41
                       C20 37 5 26 5 16
                       C5 5 18 3 24 13
                       C30 3 43 5 43 16
                       C43 26 28 37 24 41Z"
                  />
                </svg>
              </div>
            </div>

            {/* =====================================
                OUR VISION
            ===================================== */}

            <article className="jp-purpose-row jp-purpose-vision">
              <div className="jp-purpose-copy">
                <div className="jp-purpose-label">
                  <ToothIcon />
                  <span>Our Vision</span>
                </div>

                <h3>A Lifetime of Confident, Healthy Family Smiles</h3>

                <p>
                  To be {CLINIC_INFO.city} and {CLINIC_INFO.district}&apos;s
                  most trusted family and pediatric dental home&mdash;known for
                  unhurried personal attention, transparent guidance, and joyful
                  visits that span generations.
                </p>
              </div>

              <div className="jp-purpose-media">
                <svg
                  viewBox="-14 -14 528 468"
                  className="jp-purpose-image"
                  role="img"
                  aria-label="Family discussing preventive dental care at JP Dental Care in Namakkal district"
                >
                  <defs>
                    <path
                      id="jp-vision-tooth-shape"
                      d="M250 58
                         C214 28 160 18 112 24
                         C50 32 24 84 30 144
                         C35 186 56 218 72 264
                         C88 312 96 382 118 408
                         C138 430 168 416 184 374
                         C198 338 214 278 250 278
                         C286 278 302 338 316 374
                         C332 416 362 430 382 408
                         C404 382 412 312 428 264
                         C444 218 465 186 470 144
                         C476 84 450 32 388 24
                         C340 18 286 28 250 58Z"
                    />

                    <clipPath id="jp-vision-mask">
                      <use href="#jp-vision-tooth-shape" />
                    </clipPath>

                    <linearGradient
                      id="jp-vision-gradient"
                      x1="0%"
                      y1="100%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#0E8E97" />
                      <stop offset="55%" stopColor="#92B8A0" />
                      <stop offset="100%" stopColor="#9D7BB4" />
                    </linearGradient>
                  </defs>

                  <image
                    href="/assets/about/vision.webp"
                    x="0"
                    y="0"
                    width="500"
                    height="440"
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#jp-vision-mask)"
                  />

                  <use
                    href="#jp-vision-tooth-shape"
                    fill="none"
                    stroke="url(#jp-vision-gradient)"
                    strokeWidth="16"
                    strokeLinejoin="round"
                  />

                  <use
                    href="#jp-vision-tooth-shape"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="7"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </article>
          </div>
        </section>

        <SectionWave topBg="#eef7f7" bottomBg="#ffffff" flip />

        {/* =====================================
            4. CLINICAL LEADERSHIP & LOCAL FACTS
        ===================================== */}

        <section
          id="clinical-leadership"
          className="w-full bg-white py-14 md:py-16"
          aria-labelledby="jp-leadership-title"
        >
          <div className="jp-about-container">
            <header className="jp-about-section-header mb-10">
              <span className="jp-about-section-eyebrow">
                CLINICAL LEADERSHIP &amp; CLINIC INFO
              </span>
              <h2 id="jp-leadership-title" className="jp-about-section-title">
                Meet Your Dentist in {CLINIC_INFO.city}, {CLINIC_INFO.district}
              </h2>
              <p className="jp-about-section-subtitle">
                Specialist pediatric training paired with comprehensive family
                dentistry in one accessible clinic.
              </p>
            </header>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Doctor Credentials Card (E-E-A-T) */}
              <article className="flex flex-col gap-6 rounded-3xl border border-[#1C2947]/10 bg-[#f8fbfc] p-6 shadow-[0_10px_28px_rgba(28,41,71,0.05)] sm:flex-row sm:items-center sm:p-7 lg:col-span-7">
                <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-2xl bg-[#e6f6f7] sm:h-52 sm:w-48">
                  <Image
                    src="/assets/hero-doctor-suite.webp"
                    alt={`${CLINIC_INFO.doctor.name}, ${CLINIC_INFO.doctor.qualification} at ${CLINIC_INFO.name}, ${CLINIC_INFO.city}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 192px"
                    className="object-cover object-center"
                  />
                </div>
                <div className="flex-1">
                  <span className="inline-flex rounded-full bg-[#eef5e4] px-3 py-1 text-[11.5px] font-bold uppercase tracking-wider text-[#486120]">
                    {CLINIC_INFO.doctor.councilBadge}
                  </span>
                  <h3 className="mt-2.5 font-heading text-[24px] font-bold leading-tight text-[#14213D]">
                    {CLINIC_INFO.doctor.name}
                  </h3>
                  <p className="mt-1 text-[14.5px] font-bold text-[#0e8e97]">
                    {CLINIC_INFO.doctor.qualification}
                  </p>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#39435a]">
                    {CLINIC_INFO.doctor.bio}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link
                      href="/services/kids"
                      className="rounded-full bg-[#e6f6f7] px-3.5 py-1.5 text-[12.5px] font-bold text-[#0b6e75] transition hover:bg-[#0e8e97] hover:text-white"
                    >
                      Kids Services →
                    </Link>
                    <Link
                      href="/services/adult"
                      className="rounded-full bg-[#f2edff] px-3.5 py-1.5 text-[12.5px] font-bold text-[#5a2484] transition hover:bg-[#7030a0] hover:text-white"
                    >
                      Adult Services →
                    </Link>
                    <Link
                      href="/blog"
                      className="rounded-full bg-[#eef5e4] px-3.5 py-1.5 text-[12.5px] font-bold text-[#486120] transition hover:bg-[#648430] hover:text-white"
                    >
                      Dental Blogs →
                    </Link>
                  </div>
                </div>
              </article>

              {/* Verified Local Clinic Facts (GEO / AXO NAP Card) */}
              <aside className="flex flex-col justify-between rounded-3xl border border-[#1C2947]/10 bg-[#14213D] p-6 text-white shadow-[0_14px_32px_rgba(20,33,61,0.14)] sm:p-7 lg:col-span-5">
                <div>
                  <span className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#74E8C4]">
                    Clinic Details &amp; Location
                  </span>
                  <h3 className="mt-2 font-heading text-[22px] font-semibold">
                    Visit {CLINIC_INFO.name}
                  </h3>

                  <address className="mt-4 space-y-2.5 not-italic text-[14.5px] leading-[1.6] text-white/90">
                    <p>
                      <strong className="font-semibold text-white">
                        Address:{" "}
                      </strong>
                      {CLINIC_INFO.address}
                    </p>
                    <p>
                      <strong className="font-semibold text-white">
                        Serving:{" "}
                      </strong>
                      {CLINIC_INFO.city}, Velur &amp; {CLINIC_INFO.district}{" "}
                      District
                    </p>
                    <p>
                      <strong className="font-semibold text-white">
                        Timings:{" "}
                      </strong>
                      {CLINIC_INFO.timings}
                    </p>
                    <p>
                      <strong className="font-semibold text-white">
                        Phone:{" "}
                      </strong>
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="underline decoration-white/40 underline-offset-2 hover:text-[#74E8C4]"
                      >
                        {CLINIC_INFO.phone}
                      </a>
                    </p>
                    <p>
                      <strong className="font-semibold text-white">
                        Email:{" "}
                      </strong>
                      <a
                        href={CLINIC_INFO.emailHref}
                        className="underline decoration-white/40 underline-offset-2 hover:text-[#74E8C4]"
                      >
                        {CLINIC_INFO.email}
                      </a>
                    </p>
                  </address>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  <a
                    href={CLINIC_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-white px-4 py-2 text-[13px] font-bold text-[#14213D] transition hover:bg-[#e6f6f7]"
                  >
                    Get Directions →
                  </a>
                  <a
                    href={CLINIC_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#25D366] px-4 py-2 text-[13px] font-bold text-white transition hover:bg-[#1ebe5d]"
                  >
                    WhatsApp
                  </a>
                  <Link
                    href="/contact"
                    className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-[13px] font-bold text-white transition hover:bg-white/20"
                  >
                    Contact Page
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* =====================================
            5. ABOUT QUICK ANSWERS (AEO + FAQPage)
        ===================================== */}

        <section
          id="about-faq"
          className="w-full bg-[#f6f9fb] py-14 md:py-16"
          aria-labelledby="jp-about-faq-title"
        >
          <div className="jp-about-container">
            <header className="jp-about-section-header mb-10">
              <span className="jp-about-section-eyebrow">QUICK ANSWERS</span>
              <h2 id="jp-about-faq-title" className="jp-about-section-title">
                Common Questions About {CLINIC_INFO.name}
              </h2>
            </header>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {ABOUT_FAQS.map((item) => (
                <article
                  key={item.question}
                  className="rounded-2xl border border-[#1C2947]/8 bg-white p-6 shadow-[0_8px_22px_rgba(28,41,71,0.05)]"
                >
                  <h3 className="font-heading text-[18px] font-semibold leading-[1.35] text-[#14213D]">
                    {item.question}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#4b5563]">
                    {item.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================
            6. APPOINTMENT CTA
        ===================================== */}

        <section
          id="appointment"
          className="jp-about-cta-section"
          aria-labelledby="jp-about-cta-title"
        >
          <div className="jp-about-container">
            <div className="jp-about-cta-banner">
              <div className="jp-about-cta-glow" aria-hidden="true" />

              <div className="jp-about-cta-copy">
                <span className="jp-about-cta-eyebrow">BOOK YOUR VISIT</span>

                <h2
                  id="jp-about-cta-title"
                  className="jp-about-cta-title"
                >
                  Ready for a Happier, Gentler Dental Experience?
                </h2>

                <p className="jp-about-cta-desc">
                  Whether it&apos;s your child&apos;s first dental check-up or
                  family preventive care in {CLINIC_INFO.city},{" "}
                  {CLINIC_INFO.district}, our team is ready to welcome you with
                  unhurried warmth.
                </p>
              </div>

              <div className="jp-about-cta-actions">
                <Link
                  href="/services/kids"
                  className="jp-about-cta-btn-light"
                >
                  Explore Treatments
                </Link>

                <BookAppointmentButton className="jp-about-cta-btn-outline">
                  Book Appointment
                </BookAppointmentButton>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =====================================
          7. FOOTER SECTION
      ===================================== */}

      <SiteFooter />
    </>
  );
}
