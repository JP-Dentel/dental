import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CLINIC_INFO } from "../data/clinic";
import BookAppointmentButton from "../components/BookAppointmentButton";
import SiteFooter from "../components/SiteFooter";

export const metadata: Metadata = {
  title: `Dental Treatments & Services in Paramathi Velur, Namakkal | ${CLINIC_INFO.name}`,
  description:
    "Explore all 16 pediatric and adult dental treatments at JP Dental Care in Paramathi Velur, Namakkal — kids check-ups, fluoride, sealants, painless root canals, crowns, braces, clear aligners, implants & dentures.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: `Kids & Adult Dental Services in Paramathi Velur, Namakkal | ${CLINIC_INFO.name}`,
    description:
      "Gentle pediatric and family dental care under one roof at Sakthi Nagar St, Paramathi, Velur, Tamil Nadu 638182.",
    url: "/services",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/assets/clinic-reception-wide.webp",
        alt: "JP Dental Care treatment suites in Paramathi Velur, Namakkal",
      },
    ],
  },
};

const KIDS_DIRECTORY = [
  {
    slug: "pediatric-checkups-fluoride-care",
    title: "Pediatric Check-ups & Fluoride Care",
    summary:
      "First tooth check-ups, cavity risk monitoring, and gentle enamel-strengthening fluoride varnish.",
    image: "/assets/treatments/kids-1-checkup.webp",
  },
  {
    slug: "pit-and-fissure-sealants",
    title: "Pit & Fissure Sealants",
    summary:
      "Painless protective coatings over deep back molar grooves to block decay-causing plaque.",
    image: "/assets/treatments/kids-2-sealants.webp",
  },
  {
    slug: "pediatric-fillings-and-crowns",
    title: "Pediatric Fillings & Crowns",
    summary:
      "Gentle restorations for decayed baby teeth to support comfortable chewing and permanent tooth space.",
    image: "/assets/treatments/kids-3-fillings.webp",
  },
  {
    slug: "baby-tooth-pulp-therapy",
    title: "Pulp Therapy for Baby Teeth",
    summary:
      "Pulpotomy and pulpectomy care to relieve deep baby-tooth pain and save primary teeth safely.",
    image: "/assets/treatments/kids-4-pulpectomy.webp",
  },
  {
    slug: "space-maintainers-growth-guidance",
    title: "Space Maintainers & Growth Guidance",
    summary:
      "Early jaw monitoring and custom space maintainers to guide straight incoming adult teeth.",
    image: "/assets/treatments/kids-5-space-maintainer.webp",
  },
  {
    slug: "habit-breaking-appliances",
    title: "Oral Habit Guidance & Appliances",
    summary:
      "Encouraging guidance for thumb sucking, tongue thrusting, and mouth breathing in children.",
    image: "/assets/treatments/kids-6-habit-care.webp",
  },
  {
    slug: "laser-tongue-lip-tie-release",
    title: "Tongue-Tie Assessment & Release",
    summary:
      "Function-based infant and child tongue-tie evaluation with gentle laser release when indicated.",
    image: "/assets/treatments/kids-laser.webp",
  },
  {
    slug: "sedation-special-needs-dentistry",
    title: "Behaviour Support, Sedation & Special Care",
    summary:
      "Patient, unhurried dental care tailored for anxious kids and children with special healthcare needs.",
    image: "/assets/treatments/kids-8-sedation.webp",
  },
];

const ADULT_DIRECTORY = [
  {
    slug: "general-and-preventive-dentistry",
    title: "General & Preventive Dentistry",
    summary:
      "Routine oral exams, ultrasonic scaling, polishing, and personalized gum-health prevention.",
    image: "/assets/treatments/adult-1-preventive.webp",
  },
  {
    slug: "restorative-dentistry",
    title: "Restorative Dentistry",
    summary:
      "Natural shade-matched tooth-coloured fillings to repair cavities, chips, and worn enamel.",
    image: "/assets/treatments/adult-2-restorative.webp",
  },
  {
    slug: "root-canal-treatment",
    title: "Root Canal Treatment",
    summary:
      "Modern rotary endodontics under local anaesthesia to relieve toothache and save natural teeth.",
    image: "/assets/treatments/adult-3-root-canal.webp",
  },
  {
    slug: "crowns-and-bridges",
    title: "Crowns & Bridges",
    summary:
      "Custom zirconia and ceramic crowns to shield weak teeth or bridge missing gaps comfortably.",
    image: "/assets/treatments/adult-4-crowns.webp",
  },
  {
    slug: "orthodontics-and-aligners",
    title: "Orthodontics & Aligners",
    summary:
      "Braces and removable clear aligners planned around teen and adult bite alignment goals.",
    image: "/assets/treatments/adult-5-aligners.webp",
  },
  {
    slug: "smile-makeover-and-cosmetic-dentistry",
    title: "Smile Makeover & Cosmetic Dentistry",
    summary:
      "Teeth whitening, artistic bonding, and veneers tailored for natural, confident smiles.",
    image: "/assets/treatments/adult-6-smile-makeover.webp",
  },
  {
    slug: "dental-implants",
    title: "Dental Implants",
    summary:
      "Fixed, natural-feeling artificial tooth roots that protect bone and leave neighbouring teeth untouched.",
    image: "/assets/treatments/tooth-replacement.webp",
  },
  {
    slug: "dentures-and-removable-prosthodontics",
    title: "Dentures & Removable Prosthodontics",
    summary:
      "Comfortable full and partial dentures crafted for natural appearance, chewing, and clear speech.",
    image: "/assets/treatments/adult-8-dentures.webp",
  },
];

const SERVICES_DIRECTORY_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${CLINIC_INFO.siteUrl}/services#collection`,
      url: `${CLINIC_INFO.siteUrl}/services`,
      name: `Dental Treatments & Services in ${CLINIC_INFO.city}, ${CLINIC_INFO.district}`,
      description:
        "Complete directory of 16 pediatric and adult dental treatments at JP Dental Care in Paramathi Velur, Namakkal.",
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
          name: "Services",
          item: `${CLINIC_INFO.siteUrl}/services`,
        },
      ],
    },
    {
      "@type": "ItemList",
      name: "Kids & Adult Dental Services at JP Dental Care",
      itemListElement: [
        ...KIDS_DIRECTORY.map((s, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: s.title,
          url: `${CLINIC_INFO.siteUrl}/services/kids/${s.slug}`,
        })),
        ...ADULT_DIRECTORY.map((s, idx) => ({
          "@type": "ListItem",
          position: KIDS_DIRECTORY.length + idx + 1,
          name: s.title,
          url: `${CLINIC_INFO.siteUrl}/services/adult/${s.slug}`,
        })),
      ],
    },
  ],
};

export default function ServicesDirectoryPage() {
  return (
    <>
      <main className="flex w-full flex-1 flex-col bg-[#f7fbfc]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(SERVICES_DIRECTORY_SCHEMA),
          }}
        />

        {/* Hero */}
        <section
          className="w-full px-5 pb-12 pt-14 md:pb-16 md:pt-18"
          style={{
            background:
              "linear-gradient(135deg, #ecf6f7 0%, #fffaf4 55%, #f6f0fa 100%)",
          }}
        >
          <div className="mx-auto max-w-295 text-center">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex items-center justify-center gap-2 text-[13px] font-medium text-[#4b5563]"
            >
              <Link href="/" className="transition hover:text-[#648430]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[#14213D]">Services</span>
            </nav>

            <span className="jp-sec-eyebrow">
              {CLINIC_INFO.name} • {CLINIC_INFO.city}, {CLINIC_INFO.district}
            </span>
            <h1 className="mx-auto mt-3 max-w-3xl font-heading text-[clamp(30px,4.2vw,48px)] font-semibold leading-[1.14] text-[#14213D]">
              Pediatric &amp; Family Dental Treatments in Paramathi Velur
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-[1.7] text-[#4b5563]">
              Calm, evidence-based dental care for children, parents, and
              seniors across {CLINIC_INFO.city}, Velur, and{" "}
              {CLINIC_INFO.district} &mdash; led by{" "}
              <strong className="font-semibold text-[#14213D]">
                {CLINIC_INFO.doctor.name}
              </strong>{" "}
              ({CLINIC_INFO.doctor.qualification}).
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/services/kids"
                className="rounded-full bg-[#0e8e97] px-6 py-2.5 text-[14px] font-bold text-white shadow-sm transition hover:bg-[#0b727a]"
              >
                Kids &amp; Pediatric Care (8)
              </Link>
              <Link
                href="/services/adult"
                className="rounded-full bg-[#14213D] px-6 py-2.5 text-[14px] font-bold text-white shadow-sm transition hover:bg-[#648430]"
              >
                Adult &amp; Family Care (8)
              </Link>
              <BookAppointmentButton className="cursor-pointer rounded-full border border-[#1C2947]/15 bg-white px-6 py-2.5 text-[14px] font-bold text-[#14213D] transition hover:border-[#648430] hover:text-[#648430]">
                Book Consultation
              </BookAppointmentButton>
            </div>
          </div>
        </section>

        {/* Kids Services Section */}
        <section
          id="kids-services"
          className="w-full px-5 py-14"
          aria-labelledby="dir-kids-title"
        >
          <div className="mx-auto max-w-295">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="jp-sec-eyebrow">
                  Specialist Pediatric Dentistry
                </span>
                <h2
                  id="dir-kids-title"
                  className="mt-1 font-heading text-[28px] font-semibold text-[#14213D] md:text-[32px]"
                >
                  Kids &amp; Pediatric Dental Care
                </h2>
              </div>
              <Link
                href="/services/kids"
                className="text-[14px] font-bold text-[#0e8e97] hover:text-[#14213D]"
              >
                Open Kids Care Page →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {KIDS_DIRECTORY.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/kids/${item.slug}`}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#1C2947]/8 bg-white shadow-[0_8px_22px_rgba(28,41,71,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(28,41,71,0.1)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#edf6f7]">
                    <Image
                      src={item.image}
                      alt={`${item.title} at JP Dental Care, Paramathi Velur`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-heading text-[18px] font-semibold leading-[1.3] text-[#14213D] group-hover:text-[#0e8e97]">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[13.5px] leading-[1.6] text-[#4b5563]">
                      {item.summary}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-[13.5px] font-bold text-[#0e8e97]">
                      Explore Treatment →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Adult Services Section */}
        <section
          id="adult-services"
          className="w-full bg-white px-5 py-14"
          aria-labelledby="dir-adult-title"
        >
          <div className="mx-auto max-w-295">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="jp-sec-eyebrow">Complete Family Dentistry</span>
                <h2
                  id="dir-adult-title"
                  className="mt-1 font-heading text-[28px] font-semibold text-[#14213D] md:text-[32px]"
                >
                  Adult &amp; Senior Dental Treatments
                </h2>
              </div>
              <Link
                href="/services/adult"
                className="text-[14px] font-bold text-[#0e8e97] hover:text-[#14213D]"
              >
                Open Adult Care Page →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {ADULT_DIRECTORY.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/adult/${item.slug}`}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#1C2947]/8 bg-[#f8fbfc] shadow-[0_8px_22px_rgba(28,41,71,0.05)] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_16px_32px_rgba(28,41,71,0.1)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#edf6f7]">
                    <Image
                      src={item.image}
                      alt={`${item.title} at JP Dental Care, Paramathi Velur`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-heading text-[18px] font-semibold leading-[1.3] text-[#14213D] group-hover:text-[#648430]">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[13.5px] leading-[1.6] text-[#4b5563]">
                      {item.summary}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-[13.5px] font-bold text-[#0e8e97]">
                      Explore Treatment →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Local Consultation CTA */}
        <section className="w-full px-5 py-14">
          <div className="mx-auto flex max-w-295 flex-col items-center justify-between gap-6 rounded-3xl bg-[#14213D] px-7 py-10 text-center text-white md:flex-row md:px-12 md:text-left">
            <div className="max-w-xl">
              <h2 className="font-heading text-[26px] font-semibold leading-tight">
                Not Sure Which Treatment Fits Your Needs?
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-white/85">
                Visit {CLINIC_INFO.name} at {CLINIC_INFO.address} (
                {CLINIC_INFO.timings}) for an unhurried exam and clear treatment
                plan before anything begins.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <BookAppointmentButton className="cursor-pointer rounded-full bg-[#648430] px-6 py-3 text-[14px] font-bold text-white transition hover:bg-[#789040]">
                Book Appointment
              </BookAppointmentButton>
              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#25D366] px-6 py-3 text-[14px] font-bold text-white transition hover:bg-[#1ebe5d]"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
