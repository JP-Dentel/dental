import Link from "next/link";
import { notFound } from "next/navigation";
import "./page.css";

const ADULT_SERVICES = [
  {
    slug: "general-and-preventive-dentistry",
    title: "General & Preventive Dentistry",
    intro:
      "Supporting healthy smiles through regular dental examinations, preventive care and personalized oral hygiene guidance.",
    overview:
      "General and preventive dentistry is the foundation of lifelong oral health. Regular dental visits allow your dentist to understand your unique needs, identify any concerns early and recommend the most suitable care — keeping your smile healthy for years to come.",
    overviewImage: "/assets/treatments/preventive-care.png",
    heroImage: "/assets/clinic-1.jpg",
    whoTitle: "Who can benefit?",
    whoIntro:
      "Preventive care is for everyone. Regular check-ups benefit patients at every stage of adult life.",
    who: [
      "Adults seeking routine dental check-ups and professional cleaning.",
      "People who want personalized guidance on daily oral hygiene.",
      "Patients who need ongoing monitoring of their overall oral health.",
    ],
    steps: [
      {
        title: "Dental Examination",
        detail:
          "Your dentist reviews your dental history and carefully examines your teeth, gums and overall oral condition.",
      },
      {
        title: "Oral Hygiene Guidance",
        detail:
          "You receive practical, personalized advice on brushing techniques, flossing and everyday dental care habits.",
      },
      {
        title: "Personalized Care Plan",
        detail:
          "Your dentist discusses suitable preventive measures and any further care or follow-up you may benefit from.",
      },
    ],
    noteEmoji: "🦷",
  },
  {
    slug: "restorative-dentistry",
    title: "Restorative Dentistry",
    intro:
      "Restoring damaged teeth and supporting everyday comfort through carefully planned, patient-focused dental treatments.",
    overview:
      "Restorative dentistry focuses on repairing teeth affected by decay, damage or wear. Your dentist will assess each tooth thoroughly and discuss the most suitable treatment options — helping you regain function, comfort and confidence in your smile.",
    overviewImage: "/assets/treatments/restorative-care.png",
    heroImage: "/assets/clinic-4.jpg",
    whoTitle: "Who can benefit?",
    whoIntro:
      "Restorative treatment is recommended when a tooth's structure or function needs to be repaired or supported.",
    who: [
      "People with decayed, fractured or damaged teeth.",
      "Patients with heavily worn or structurally weakened teeth.",
      "Anyone advised by their dentist to have a tooth restored.",
    ],
    steps: [
      {
        title: "Dental Assessment",
        detail:
          "Your dentist examines the affected tooth and determines the nature and extent of the concern.",
      },
      {
        title: "Treatment Discussion",
        detail:
          "Suitable restorative options are clearly explained so you can make an informed decision about your care.",
      },
      {
        title: "Tooth Restoration",
        detail:
          "The chosen treatment is carried out with precision to restore the tooth's function, structure and appearance.",
      },
    ],
    noteEmoji: "✦",
  },
  {
    slug: "root-canal-treatment",
    title: "Root Canal Treatment",
    intro:
      "A precise, tooth-preserving treatment for teeth affected by infection or inflammation deep inside the tooth.",
    overview:
      "Root canal treatment is recommended when the soft tissue inside a tooth becomes inflamed or infected. With modern techniques and local anaesthesia, the procedure is carried out carefully to remove the affected tissue, clean the canal and seal the tooth — preserving it for the long term.",
    overviewImage: "/assets/clinic-2.jpg",
    heroImage: "/assets/clinic-3.jpg",
    whoTitle: "Who may need this treatment?",
    whoIntro:
      "Your dentist will recommend root canal treatment after a thorough clinical assessment and, where appropriate, dental X-rays.",
    who: [
      "Patients with deep tooth decay that has reached the inner pulp.",
      "People experiencing persistent toothache or sensitivity.",
      "Patients whose dental examination indicates pulp involvement or infection.",
    ],
    steps: [
      {
        title: "Tooth Examination",
        detail:
          "The dentist carefully assesses the tooth and may take dental X-rays to understand the extent of the concern.",
      },
      {
        title: "Root Canal Procedure",
        detail:
          "The affected tissue is removed, the root canal is cleaned and shaped, then sealed to prevent re-infection.",
      },
      {
        title: "Final Restoration",
        detail:
          "A crown or suitable restoration is recommended to protect and strengthen the treated tooth.",
      },
    ],
    noteEmoji: "🌿",
  },
  {
    slug: "crowns-and-bridges",
    title: "Crowns & Bridges",
    intro:
      "Custom-made restorations designed to protect weakened teeth and confidently replace missing ones.",
    overview:
      "Dental crowns are tooth-shaped caps that cover and protect a damaged or weakened tooth, restoring its shape, strength and appearance. Bridges replace one or more missing teeth by anchoring an artificial tooth to adjacent teeth or implant supports, completing your smile with a natural result.",
    overviewImage: "/assets/treatments/tooth-replacement.png",
    heroImage: "/assets/clinic-5.jpg",
    whoTitle: "Who can benefit?",
    whoIntro:
      "Crowns and bridges are versatile restorations suited to a wide range of dental needs.",
    who: [
      "People with weakened, heavily restored or fractured teeth.",
      "Patients who need protection following root canal treatment or significant decay.",
      "People exploring fixed options for replacing one or more missing teeth.",
    ],
    steps: [
      {
        title: "Consultation & Assessment",
        detail:
          "Your dentist examines the tooth or gap and discusses the most suitable restoration option for your needs.",
      },
      {
        title: "Treatment Planning",
        detail:
          "The tooth is prepared and impressions are taken. A custom restoration is fabricated to match your smile.",
      },
      {
        title: "Restoration Placement",
        detail:
          "The crown or bridge is carefully fitted, adjusted for comfort and checked to ensure a natural bite.",
      },
    ],
    noteEmoji: "✦",
  },
  {
    slug: "orthodontics-and-aligners",
    title: "Orthodontics & Aligners",
    intro:
      "Modern orthodontic solutions that gently guide teeth into their correct positions for a healthier, more aligned smile.",
    overview:
      "Orthodontic care corrects tooth positioning and bite concerns through carefully planned treatment. Depending on your clinical needs, your dentist or orthodontist may recommend traditional braces or modern clear aligners — both offering effective, discreet results with minimal impact on daily life.",
    overviewImage: "/assets/clinic-2.jpg",
    heroImage: "/assets/banner-1.jpg",
    whoTitle: "Who can benefit?",
    whoIntro:
      "Orthodontic treatment can benefit adults of all ages with a range of alignment and bite concerns.",
    who: [
      "People with crowded, spaced or unevenly positioned teeth.",
      "Patients with bite concerns such as overbite, underbite or crossbite.",
      "Adults interested in discreet orthodontic options including clear aligners.",
    ],
    steps: [
      {
        title: "Alignment Assessment",
        detail:
          "The dental team evaluates your tooth positions, bite relationship and overall orthodontic needs.",
      },
      {
        title: "Treatment Planning",
        detail:
          "Suitable orthodontic options, expected timelines and each stage of treatment are clearly discussed.",
      },
      {
        title: "Progress Reviews",
        detail:
          "Regular appointments monitor tooth movement, make necessary adjustments and track your progress.",
      },
    ],
    noteEmoji: "😊",
  },
  {
    slug: "smile-makeover-and-cosmetic-dentistry",
    title: "Smile Makeover & Cosmetic Dentistry",
    intro:
      "Personalized cosmetic treatments designed to enhance the appearance of your smile with elegance and precision.",
    overview:
      "Cosmetic dentistry brings together a range of carefully selected treatments to improve the colour, shape, symmetry and overall appearance of your teeth. Each smile makeover is planned around your individual oral health, aesthetic goals and clinical suitability — delivering natural, lasting results.",
    overviewImage: "/assets/treatments/cosmetic-dentistry.png",
    heroImage: "/assets/clinic-3.jpg",
    whoTitle: "Who can benefit?",
    whoIntro:
      "Cosmetic dental treatments are suitable for adults whose oral health is in good condition and who wish to improve their smile.",
    who: [
      "People concerned about tooth discolouration or uneven shading.",
      "Patients exploring options for chipped, worn or uneven teeth.",
      "Adults interested in discussing a full smile makeover assessment.",
    ],
    steps: [
      {
        title: "Smile Consultation",
        detail:
          "Your dentist listens carefully to your concerns and carries out a thorough examination of your oral health.",
      },
      {
        title: "Treatment Options",
        detail:
          "Available cosmetic treatments are explained along with their suitability, expected outcomes and limitations.",
      },
      {
        title: "Personalized Treatment Plan",
        detail:
          "A tailored plan is prepared based on your clinical assessment, aesthetic goals and personal preferences.",
      },
    ],
    noteEmoji: "✨",
  },
  {
    slug: "dental-implants",
    title: "Dental Implants",
    intro:
      "A long-term tooth-replacement solution that closely replicates the look, feel and function of natural teeth.",
    overview:
      "Dental implants are titanium fixtures placed into the jawbone to support a custom-made crown, bridge or denture. After a thorough assessment of your oral health and bone structure, your dentist will advise whether implant treatment is suitable and walk you through every step of the journey.",
    overviewImage: "/assets/clinic-4.jpg",
    heroImage: "/assets/clinic-5.jpg",
    whoTitle: "Who may be suitable?",
    whoIntro:
      "Implant suitability depends on several clinical factors. Your dentist will carry out a full assessment before advising on the best approach.",
    who: [
      "Adults with one or more missing teeth who are looking for a fixed solution.",
      "Patients with sufficient jawbone density or who may be suitable for bone grafting.",
      "People in good general health who want a long-term tooth-replacement option.",
    ],
    steps: [
      {
        title: "Implant Consultation",
        detail:
          "Your dentist evaluates your oral health, reviews your bone structure and discusses your tooth-replacement goals.",
      },
      {
        title: "Personalized Planning",
        detail:
          "A detailed treatment plan is prepared, taking into account all relevant clinical factors and your preferences.",
      },
      {
        title: "Healing & Follow-Up",
        detail:
          "Healing progress is carefully monitored through scheduled reviews before the final restoration is placed.",
      },
    ],
    noteEmoji: "🌟",
  },
  {
    slug: "dentures-and-removable-prosthodontics",
    title: "Dentures & Removable Prosthodontics",
    intro:
      "Comfortable, well-fitted removable prosthetic options that restore everyday oral function and confidence.",
    overview:
      "Dentures are custom-made removable appliances used to replace some or all missing teeth in an arch. Modern dentures are designed to fit securely, look natural and support daily oral function. The type and design that suits you best will be determined through a careful clinical assessment.",
    overviewImage: "/assets/treatments/tooth-replacement.png",
    heroImage: "/assets/clinic-2.jpg",
    whoTitle: "Who can benefit?",
    whoIntro:
      "Dentures provide a practical, non-surgical option for people missing multiple or all teeth.",
    who: [
      "People missing several teeth across one or both arches.",
      "Patients who need complete replacement of all teeth in an arch.",
      "Adults exploring comfortable removable tooth-replacement solutions.",
    ],
    steps: [
      {
        title: "Oral Assessment",
        detail:
          "Your dentist examines your mouth, reviews your oral health and discusses your tooth-replacement needs.",
      },
      {
        title: "Denture Planning",
        detail:
          "Measurements and impressions are taken to design a denture that fits well and matches your natural appearance.",
      },
      {
        title: "Fitting & Review",
        detail:
          "The denture is fitted and reviewed at follow-up appointments, with adjustments made as needed for comfort.",
      },
    ],
    noteEmoji: "🦷",
  },
];

export function generateStaticParams() {
  return ADULT_SERVICES.map((service) => ({ slug: service.slug }));
}

export default async function AdultServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = ADULT_SERVICES.find((item) => item.slug === slug);

  if (!service) notFound();

  return (
    <main className="adult-detail-page">

      {/* ── Hero ── */}
      <section className="adult-detail-hero">
        <div className="adult-detail-hero-text">
          <p className="adult-detail-eyebrow">Adult &amp; Family Dentistry</p>
          <h1>{service.title}</h1>
          <p className="adult-detail-intro">{service.intro}</p>
          <Link href="/#contact-us" className="adult-hero-cta-link">
            Book a Consultation
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"
              strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
        <div className="adult-detail-hero-image">
          <img src={service.heroImage} alt={service.title} />
        </div>
      </section>

      {/* ── Breadcrumb ── */}
      <nav className="adult-detail-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/services/adult">Adult &amp; Family Dentistry</Link>
        <span>/</span>
        <span>{service.title}</span>
      </nav>

      {/* ── Overview ── */}
      <section className="adult-detail-overview">
        <div className="adult-detail-overview-text">
          <span className="adult-detail-label">Overview</span>
          <h2>Understanding {service.title}</h2>
          <p>{service.overview}</p>
        </div>
        <div className="adult-detail-overview-visual">
          <img src={service.overviewImage} alt={`${service.title} treatment`} />
        </div>
      </section>

      {/* ── Who benefits ── */}
      <section className="adult-detail-who-section">
        <div className="adult-detail-who-inner">
          <div className="adult-detail-who-text">
            <span className="adult-detail-label">Patient Guide</span>
            <h2>{service.whoTitle}</h2>
            <p>{service.whoIntro}</p>
          </div>
          <ul className="adult-detail-who-list">
            {service.who.map((item) => (
              <li key={item}>
                <span className="adult-who-tick" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="3" strokeLinecap="round"
                    strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5"/>
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Steps ── */}
      <section className="adult-detail-steps-section">
        <div className="adult-detail-steps-inner">
          <div className="adult-detail-steps-heading">
            <span className="adult-detail-label">Your Dental Visit</span>
            <h2>What to expect</h2>
          </div>
          <div className="adult-detail-steps-grid">
            {service.steps.map((step, index) => (
              <div className="adult-detail-step-card" key={step.title}>
                <div className="adult-step-number">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Note / CTA ── */}
      <section className="adult-detail-note-section">
        <div className="adult-detail-note-text">
          <span className="adult-detail-label">Your Next Step</span>
          <h2>
            Your smile deserves <em>thoughtful care</em>
          </h2>
          <p>
            Every smile is different. Our team is here to listen, assess your
            needs and guide you towards the most suitable treatment — at a pace
            that feels right for you.
          </p>
          <Link href="/#contact-us" className="adult-note-cta">
            Book an Appointment
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"
              strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
        <div className="adult-detail-note-deco" aria-hidden="true">
          {service.noteEmoji}
        </div>
      </section>

      {/* ── Back link ── */}
      <div className="adult-detail-back">
        <Link href="/services/adult">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"
            strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Back to Adult &amp; Family Dentistry
        </Link>
      </div>

    </main>
  );
}
