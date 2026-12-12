
import Link from "next/link";
import { notFound } from "next/navigation";
import "./page.css";

const KIDS_SERVICE_DETAILS = [
  {
    slug: "pediatric-checkups-fluoride-care",
    title: "Pediatric Check-ups & Fluoride Care",
    subtitle: "Building Healthy Smiles from the Beginning",
    intro: "Regular dental check-ups help parents understand their child's oral health and support healthy dental development. Fluoride care may be recommended by a dentist depending on the child's age and individual needs.",
    overview: "Children's teeth and oral health change as they grow. Routine dental visits allow the dental team to monitor tooth development, discuss daily oral hygiene and identify concerns that may need attention.",
    who: [
      "Children attending their first dental visit.",
      "Children who need routine oral health monitoring.",
      "Children whose parents have questions about brushing or cavity prevention.",
    ],
    steps: [
      { title: "Dental assessment", detail: "The dentist reviews the child's dental history and checks the teeth, gums and overall oral health." },
      { title: "Oral hygiene guidance", detail: "Parents and children receive age-appropriate guidance on brushing, diet and everyday dental care." },
      { title: "Fluoride recommendation", detail: "If appropriate, the dentist may recommend a professional fluoride application based on the child's needs." },
      { title: "Follow-up guidance", detail: "The dental team explains suitable follow-up intervals and home-care recommendations." },
    ],
    benefits: [
      "Supports regular monitoring of dental development.",
      "Helps families understand preventive oral care.",
      "Provides an opportunity to discuss dental concerns early.",
      "Encourages healthy brushing habits.",
    ],
    faqs: [
      { q: "When should my child first visit a dentist?", a: "A child's first dental visit is generally recommended by their first birthday or within six months after the first tooth appears. Ask your dentist for guidance." },
      { q: "Is fluoride care suitable for every child?", a: "Not necessarily. The dentist considers the child's age, cavity risk and fluoride exposure before recommending it." },
      { q: "How often should children have check-ups?", a: "The recommended interval depends on each child's oral health and risk factors. The dentist will suggest an appropriate schedule." },
    ],
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1200",
    imageAlt: "Child receiving a dental check-up",
  },
  {
    slug: "pit-and-fissure-sealants",
    title: "Pit & Fissure Sealants",
    subtitle: "Extra Protection for Hard-to-Clean Tooth Grooves",
    intro: "Pit and fissure sealants are thin protective coatings that may be placed on the chewing surfaces of selected back teeth to help reduce the risk of tooth decay.",
    overview: "The grooves on back teeth can collect food particles and plaque. A dentist may recommend sealants for suitable teeth as one part of a child's preventive dental care plan.",
    who: [
      "Children with newly erupted permanent molars.",
      "Children whose back teeth have deep grooves.",
      "Children assessed as having an increased risk of tooth decay.",
    ],
    steps: [
      { title: "Tooth examination", detail: "The dentist checks whether the tooth is suitable for a sealant." },
      { title: "Tooth preparation", detail: "The chewing surface is cleaned and prepared for the application." },
      { title: "Sealant application", detail: "A suitable sealant material is placed into the grooves according to the product instructions." },
      { title: "Final check", detail: "The dentist checks the coating and explains how it will be monitored during future visits." },
    ],
    benefits: [
      "Creates a protective barrier over selected tooth grooves.",
      "Makes some chewing surfaces easier to keep clean.",
      "Can be part of a preventive dental care plan.",
      "Can be checked during routine dental visits.",
    ],
    faqs: [
      { q: "Do sealants replace brushing?", a: "No. Brushing with fluoride toothpaste, healthy food choices and regular check-ups remain important." },
      { q: "Are sealants painful?", a: "Sealant placement is generally a non-invasive procedure. Your dentist can explain what your child should expect." },
      { q: "How long do sealants last?", a: "Their condition varies. The dentist checks them during routine visits and can advise if repair or replacement is needed." },
    ],
    image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=1200",
    imageAlt: "Dental professional providing preventive dental care",
  },
  {
    slug: "pediatric-fillings-and-crowns",
    title: "Pediatric Fillings & Crowns",
    subtitle: "Restoring Little Teeth with Thoughtful Care",
    intro: "When a child's tooth is affected by decay or damage, a filling or crown may be considered to restore its structure and function.",
    overview: "Baby teeth play an important role in chewing, speech development and maintaining space for permanent teeth. The suitable treatment depends on the tooth, the extent of damage and the child's dental needs.",
    who: [
      "Children with cavities in baby teeth.",
      "Children with teeth affected by damage or wear.",
      "Children whose dentist recommends restorative treatment.",
    ],
    steps: [
      { title: "Dental evaluation", detail: "The dentist examines the tooth and may recommend an X-ray when clinically appropriate." },
      { title: "Treatment planning", detail: "Suitable options are discussed with the parent or guardian." },
      { title: "Tooth restoration", detail: "A filling or crown may be placed depending on the tooth's condition." },
      { title: "Review and home care", detail: "The dentist provides aftercare advice and recommends follow-up when needed." },
    ],
    benefits: [
      "Helps restore the affected tooth.",
      "Supports comfortable chewing when successful.",
      "May help preserve a baby tooth until its natural shedding time.",
      "Supports ongoing oral health monitoring.",
    ],
    faqs: [
      { q: "Do baby teeth really need fillings?", a: "Some cavities in baby teeth need treatment. Your dentist will explain the options based on the tooth and the child's age." },
      { q: "When might a crown be recommended?", a: "A crown may be considered when a tooth needs more coverage or support than a filling can provide." },
      { q: "Will treatment be the same for every child?", a: "No. Treatment is planned according to the child's needs, the tooth involved and their ability to cooperate." },
    ],
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1200",
    imageAlt: "Pediatric dental treatment in a modern clinic",
  },
  {
    slug: "baby-tooth-pulp-therapy",
    title: "Baby Tooth Pulp Therapy (Pulpectomy)",
    subtitle: "Specialised Care for Deeply Affected Baby Teeth",
    intro: "Pulpectomy is a dental procedure that may be recommended when infection or inflammation affects the pulp tissue inside a baby tooth.",
    overview: "When decay reaches the inner part of a baby tooth, the dentist evaluates whether pulp treatment is suitable or whether another option is more appropriate.",
    who: [
      "Children with deep decay affecting a baby tooth.",
      "Children with signs that may indicate infection inside a tooth.",
      "Children whose dentist recommends pulp treatment after an examination.",
    ],
    steps: [
      { title: "Clinical examination", detail: "The dentist examines the tooth and may use dental imaging when necessary." },
      { title: "Treatment discussion", detail: "The dentist explains the condition, possible treatment choices and expected follow-up." },
      { title: "Pulp treatment", detail: "If suitable, the affected pulp tissue is treated and the tooth is restored." },
      { title: "Follow-up monitoring", detail: "The tooth is reviewed as recommended by the dentist." },
    ],
    benefits: [
      "May help retain a suitable baby tooth.",
      "Aims to address the affected pulp tissue.",
      "Can support chewing and normal oral function.",
      "Allows the dentist to monitor healing and development.",
    ],
    faqs: [
      { q: "Is pulpectomy suitable for every baby tooth?", a: "No. The dentist assesses the tooth's condition, root development and overall suitability before recommending treatment." },
      { q: "Will my child need a restoration afterward?", a: "A suitable restoration is often needed to protect the treated tooth. The dentist will explain the choice." },
      { q: "Does every toothache require pulpectomy?", a: "No. Toothache can have different causes. A dental examination is needed to identify the cause and suitable care." },
    ],
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1200",
    imageAlt: "Dentist discussing a child's dental care",
  },
  {
    slug: "space-maintainers-growth-guidance",
    title: "Space Maintainers & Growth Guidance",
    subtitle: "Supporting Healthy Dental Development",
    intro: "When a baby tooth is lost earlier than expected, a space maintainer may sometimes be recommended to help preserve the space for the developing permanent tooth.",
    overview: "Children's jaws and teeth develop over time. The dentist monitors this development and decides whether a space maintainer or other guidance may be useful.",
    who: [
      "Children who lose a baby tooth earlier than expected.",
      "Children whose dentist identifies a risk of neighbouring teeth moving.",
      "Children who need monitoring of developing teeth and bite relationships.",
    ],
    steps: [
      { title: "Growth and space assessment", detail: "The dentist checks the child's teeth, available space and dental development." },
      { title: "Treatment recommendation", detail: "The dentist explains whether monitoring or a space maintainer is appropriate." },
      { title: "Appliance planning", detail: "If recommended, the appliance is selected and prepared to suit the child's needs." },
      { title: "Regular reviews", detail: "The appliance and developing teeth are monitored, with adjustments or removal when appropriate." },
    ],
    benefits: [
      "May help preserve space after early loss of a baby tooth.",
      "Supports monitoring of developing teeth.",
      "Allows early discussion of potential alignment concerns.",
      "Provides an opportunity for timely dental guidance.",
    ],
    faqs: [
      { q: "Does every child who loses a baby tooth need a space maintainer?", a: "No. The decision depends on which tooth was lost, the child's age and the developing teeth." },
      { q: "Does a space maintainer move teeth?", a: "Its main purpose is to preserve space, not to actively straighten teeth." },
      { q: "How often should it be checked?", a: "The dentist recommends review visits to monitor the appliance and dental development." },
    ],
    image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=1200",
    imageAlt: "Dental team monitoring children's dental development",
  },
  {
    slug: "habit-breaking-appliances",
    title: "Habit-Breaking Appliances",
    subtitle: "Guidance for Growing Smiles",
    intro: "Some persistent oral habits may influence the position of teeth or the development of the bite. A dentist can assess whether guidance or an appliance may be appropriate.",
    overview: "Habits such as prolonged thumb sucking or certain tongue habits may affect oral development in some children. Care is planned with consideration for the child's age and individual circumstances.",
    who: [
      "Children with persistent oral habits.",
      "Children whose bite or tooth position may be affected by a habit.",
      "Children whose dentist recommends additional habit guidance.",
    ],
    steps: [
      { title: "Habit assessment", detail: "The dentist discusses the habit, its duration and any effects on oral development." },
      { title: "Guidance and planning", detail: "Age-appropriate habit guidance is discussed with the child and parent." },
      { title: "Appliance consideration", detail: "If appropriate, the dentist explains a suitable appliance and how it works." },
      { title: "Progress review", detail: "Follow-up visits help assess progress and make changes when needed." },
    ],
    benefits: [
      "Encourages awareness of persistent oral habits.",
      "Supports early assessment of developing bite concerns.",
      "Provides families with professional guidance.",
      "Allows progress to be monitored over time.",
    ],
    faqs: [
      { q: "Do all oral habits need an appliance?", a: "No. Many children benefit from guidance alone. An appliance is considered only when appropriate." },
      { q: "At what age should parents seek advice?", a: "Parents can discuss persistent habits during routine dental visits, especially if they continue as permanent teeth begin to develop." },
      { q: "Will the appliance work immediately?", a: "Results vary. The dentist will explain expected progress and the importance of follow-up." },
    ],
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1200",
    imageAlt: "Child-friendly dental consultation",
  },
  {
    slug: "laser-tongue-lip-tie-release",
    title: "Laser Tongue-Tie & Lip-Tie Release",
    subtitle: "Individual Assessment for Oral Mobility",
    intro: "Tongue-tie or lip-tie refers to tissue attachments that may restrict movement in some individuals. A qualified clinician assesses whether the restriction is affecting function before discussing treatment.",
    overview: "Not every visible tongue or lip attachment requires treatment. Assessment considers symptoms, function and relevant feeding, speech or oral concerns. A referral to other specialists may also be appropriate.",
    who: [
      "Children with restricted tongue or lip movement and related concerns.",
      "Children referred for an assessment of oral function.",
      "Families seeking professional advice about a suspected tongue-tie or lip-tie.",
    ],
    steps: [
      { title: "Functional assessment", detail: "The clinician reviews the child's history, symptoms and tongue or lip movement." },
      { title: "Treatment discussion", detail: "The possible benefits, limitations, alternatives and risks are discussed with the parent or guardian." },
      { title: "Procedure planning", detail: "If release is clinically appropriate, the clinician explains the procedure and suitable approach." },
      { title: "Aftercare and review", detail: "The family receives individual aftercare instructions and follow-up recommendations." },
    ],
    benefits: [
      "Provides an opportunity to assess restricted oral movement.",
      "Supports informed discussion of treatment options.",
      "May improve movement when a clinically significant restriction is successfully treated.",
      "Allows follow-up of oral function and recovery.",
    ],
    faqs: [
      { q: "Does every tongue-tie need release?", a: "No. Treatment is considered only when an assessment identifies a meaningful functional concern." },
      { q: "Is laser treatment suitable for every child?", a: "No. The suitable technique depends on the clinical assessment and the treating clinician's judgement." },
      { q: "Will release solve every feeding or speech concern?", a: "No. These concerns can have multiple causes, and additional assessment or support may be needed." },
    ],
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1200",
    imageAlt: "Dental professional providing a child-focused assessment",
  },
  {
    slug: "sedation-special-needs-dentistry",
    title: "Sedation & Special Needs Dentistry",
    subtitle: "Considerate Care Based on Individual Needs",
    intro: "Some children need additional support during dental visits. The dental team can discuss communication, comfort and suitable care arrangements based on the child's individual needs.",
    overview: "Children may experience dental visits differently. A supportive approach considers sensory preferences, communication needs, medical history and the complexity of the treatment.",
    who: [
      "Children who need additional support during dental appointments.",
      "Children with sensory or communication differences.",
      "Children who find dental treatment especially challenging.",
    ],
    steps: [
      { title: "Understanding individual needs", detail: "The team discusses the child's medical history, communication preferences and previous dental experiences." },
      { title: "Personalised care planning", detail: "Suitable appointment arrangements and behaviour-support approaches are discussed." },
      { title: "Sedation assessment when needed", detail: "If sedation is being considered, a qualified clinician assesses suitability, risks and monitoring requirements." },
      { title: "Treatment and follow-up", detail: "Care is provided according to the agreed plan, with appropriate aftercare and review." },
    ],
    benefits: [
      "Recognises each child's individual communication and support needs.",
      "Encourages a more considered dental care experience.",
      "Allows families to discuss suitable treatment arrangements.",
      "Supports coordinated care when other professionals are involved.",
    ],
    faqs: [
      { q: "Does every child with additional needs require sedation?", a: "No. Many children can receive dental care with suitable communication, preparation and support." },
      { q: "Is sedation suitable for every child?", a: "No. It requires an individual clinical assessment and appropriate professional monitoring." },
      { q: "Can parents discuss their child's needs before the visit?", a: "Yes. Sharing relevant information in advance can help the dental team plan suitable support." },
    ],
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1200",
    imageAlt: "Welcoming dental clinic environment",
  },
];

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return KIDS_SERVICE_DETAILS.map((service) => ({
    slug: service.slug,
  }));
}

export default async function KidsServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = KIDS_SERVICE_DETAILS.find((item) => item.slug === slug);

  if (!service) notFound();

  return (
    <main className="kids-detail-page">
      <section className="kids-detail-hero">
        <div className="kids-detail-hero-image">
          <img src={service.image} alt={service.imageAlt} />
        </div>
        <div className="kids-detail-hero-overlay" />
        <div className="kids-detail-hero-content">
          <span className="kids-detail-eyebrow">JP DENTAL CARE · KIDS DENTISTRY</span>
          <h1>{service.title}</h1>
          <p>{service.subtitle}</p>
          <Link href="/#contact-us" className="kids-detail-hero-button">
            Book an Appointment <span>↗</span>
          </Link>
        </div>
      </section>

      <nav className="kids-detail-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/services/kids">Kids & Pediatric Dentistry</Link>
        <span>/</span>
        <span>{service.title}</span>
      </nav>

      <div className="kids-detail-container">
        <section className="kids-detail-intro kids-detail-split">
          <div className="kids-detail-copy">
            <span className="kids-detail-label">01 — INTRODUCTION</span>
            <h2>{service.title}</h2>
            <p>{service.intro}</p>
            <span className="kids-detail-accent-line" />
          </div>
          <div className="kids-detail-image">
            <img src={service.image} alt={service.imageAlt} />
          </div>
        </section>

        <section className="kids-detail-overview kids-detail-split kids-detail-reverse">
          <div className="kids-detail-image kids-detail-image-tall">
            <img src={service.image} alt={service.imageAlt} />
          </div>
          <div className="kids-detail-copy">
            <span className="kids-detail-label">02 — KNOW MORE</span>
            <h2>Understanding the Treatment</h2>
            <p>{service.overview}</p>
            <p className="kids-detail-note">
              Every child's dental needs are different. Your dentist can explain
              the options after an individual assessment.
            </p>
          </div>
        </section>

        <section className="kids-detail-who">
          <div className="kids-detail-who-heading">
            <span className="kids-detail-label">03 — IS THIS RIGHT FOR YOUR CHILD?</span>
            <h2>Who May Benefit?</h2>
          </div>
          <div className="kids-detail-who-content">
            <div className="kids-detail-who-image">
              <img src={service.image} alt={service.imageAlt} />
            </div>
            <ul className="kids-detail-list">
              {service.who.map((item) => (
                <li key={item}><span>✓</span>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="kids-detail-expect">
          <div className="kids-detail-section-heading">
            <span className="kids-detail-label">04 — YOUR CHILD'S VISIT</span>
            <h2>What to Expect</h2>
            <p>A thoughtful approach, with each stage explained to parents and children.</p>
          </div>
          <div className="kids-detail-timeline">
            {service.steps.map((step, index) => (
              <article className="kids-detail-timeline-item" key={step.title}>
                <div className="kids-detail-timeline-number">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="kids-detail-timeline-copy">
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </div>
                <span className="kids-detail-timeline-arrow">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="kids-detail-highlights">
          <span className="kids-detail-label">05 — THE JP DENTAL CARE APPROACH</span>
          <h2>Care Highlights</h2>
          <div className="kids-detail-highlight-list">
            {service.benefits.map((benefit, index) => (
              <div className="kids-detail-highlight" key={benefit}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{benefit}</p>
                <b>✓</b>
              </div>
            ))}
          </div>
        </section>

        <section className="kids-detail-faq-section">
          <div className="kids-detail-faq-heading">
            <span className="kids-detail-label">06 — GOOD TO KNOW</span>
            <h2>Frequently Asked Questions</h2>
            <p>Helpful answers to common questions from parents.</p>
          </div>
          <div className="kids-detail-faqs">
            {service.faqs.map((faq, index) => (
              <details className="kids-detail-faq" key={faq.q}>
                <summary>
                  <span className="kids-detail-faq-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{faq.q}</span>
                  <b>+</b>
                </summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="kids-detail-cta">
          <span className="kids-detail-label">JP DENTAL CARE · LITTLE SMILES, THOUGHTFUL CARE</span>
          <h2>Every Smile Deserves Thoughtful Care</h2>
          <p>
            Speak with our dental team to understand the care options that may
            be suitable for your child.
          </p>
          <Link href="/#contact-us">Book an Appointment <span>↗</span></Link>
        </section>

        <div className="kids-detail-back">
          <Link href="/services/kids">← Back to Kids & Pediatric Dentistry</Link>
        </div>
      </div>
    </main>
  );
}
