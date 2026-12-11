export type ServiceCategory = "kids" | "adult";

export type ServiceCardTheme =
  | "preventive"
  | "restorative"
  | "cosmetic"
  | "replacement";

export interface SubSpeciality {
  name: string;
  summary: string;
}

export interface ServiceDetail {
  slug: string;
  category: ServiceCategory;
  categoryLabel: string;
  theme: ServiceCardTheme;
  title: string;
  shortDesc: string;
  specialities: [SubSpeciality, SubSpeciality];
  image: string;
  imageWidth: number;
  imageHeight: number;
  alt: string;
  overview: string;
  whoItHelps: string[];
  careSteps: { title: string; detail: string }[];
  benefits: string[];
}

export const ALL_SERVICES: ServiceDetail[] = [
  // ── KIDS & SPECIALITY CARE (8 Specialities across 4 Cards) ──────────────────
  {
    slug: "pediatric-preventive-care",
    category: "kids",
    categoryLabel: "Kids & Speciality Care",
    theme: "preventive",
    title: "Pediatric Preventive Care",
    shortDesc:
      "Gentle early check-ups, fluoride varnish, and cavity-blocking sealants for growing smiles.",
    specialities: [
      {
        name: "Pediatric Check-ups & Fluoride Care",
        summary:
          "Fear-free first dental visits, gentle cleanings, and enamel-strengthening fluoride applications tailored for children.",
      },
      {
        name: "Pit & Fissure Sealants",
        summary:
          "Quick, painless protective coatings applied over deep molar grooves to block food and bacteria from causing decay.",
      },
    ],
    image: "/assets/treatments/kids-preventive.png",
    imageWidth: 829,
    imageHeight: 691,
    alt: "Child-sized pastel dental toothbrush and pediatric mouth mirror",
    overview:
      "Preventive pediatric care helps children build positive, anxiety-free dental habits early in life. Our kid-friendly approach protects primary and newly erupted permanent teeth before cavities ever start.",
    whoItHelps: [
      "Toddlers and children coming for their first dental visit",
      "School-aged children with newly erupted back molars",
      "Kids prone to early enamel weakness or sugar cavities",
    ],
    careSteps: [
      {
        title: "Friendly Tell-Show-Do Introduction",
        detail:
          "We introduce instruments gently so children feel relaxed and curious rather than nervous.",
      },
      {
        title: "Gentle Cleaning & Enamel Check",
        detail:
          "Soft polishing removes plaque while our specialist checks jaw growth and tooth development.",
      },
      {
        title: "Fluoride & Sealant Shield",
        detail:
          "Fast-setting fluoride varnish or protective fissure sealants lock in long-lasting cavity defense.",
      },
    ],
    benefits: [
      "100% painless and needle-free preventive appointments",
      "Significantly lowers childhood cavity risk",
      "Builds lifelong confidence at the dental clinic",
    ],
  },
  {
    slug: "kids-restorative-pulp-care",
    category: "kids",
    categoryLabel: "Kids & Speciality Care",
    theme: "restorative",
    title: "Kids Restorative & Pulp Care",
    shortDesc:
      "Comfortable cavity fillings, pediatric crowns, and baby tooth pulp therapy to save young teeth.",
    specialities: [
      {
        name: "Pediatric Fillings & Crowns",
        summary:
          "Tooth-colored composite fillings and durable pediatric crowns that restore chewing comfort and natural appearance.",
      },
      {
        name: "Baby Tooth Pulp Therapy (Pulpectomy)",
        summary:
          "Gentle nerve treatment that relieves toothache and preserves primary teeth until permanent teeth are ready.",
      },
    ],
    image: "/assets/treatments/kids-restorative.png",
    imageWidth: 696,
    imageHeight: 553,
    alt: "Glossy baby molar tooth and smooth pediatric ceramic crown",
    overview:
      "Saving primary teeth is essential for proper chewing, speech development, and holding space for permanent teeth. Our child-focused restorative care relieves pain quickly and keeps little patients comfortable.",
    whoItHelps: [
      "Children experiencing sensitivity or toothache in baby molars",
      "Kids with deep cavities requiring gentle nerve protection",
      "Chipped or fractured front teeth from childhood play",
    ],
    careSteps: [
      {
        title: "Comfort-First Numbing",
        detail:
          "Topical soothing gel and gentle techniques keep the child calm and pain-free.",
      },
      {
        title: "Conservative Decay Removal",
        detail:
          "Only affected tooth structure is cleaned while preserving healthy natural enamel.",
      },
      {
        title: "Durable Tooth Restoration",
        detail:
          "A natural-looking filling or protective pediatric crown restores full strength right away.",
      },
    ],
    benefits: [
      "Relieves dental discomfort rapidly and gently",
      "Preserves natural spacing for incoming adult teeth",
      "Safe, biocompatible materials made for children",
    ],
  },
  {
    slug: "early-orthodontics-habits",
    category: "kids",
    categoryLabel: "Kids & Speciality Care",
    theme: "cosmetic",
    title: "Early Orthodontics & Habits",
    shortDesc:
      "Space maintainers, jaw growth guidance, and gentle habit-breaking appliances for children.",
    specialities: [
      {
        name: "Space Maintainers & Growth Guidance",
        summary:
          "Custom retainers that hold space when a baby tooth is lost early so adult teeth erupt in healthy alignment.",
      },
      {
        name: "Habit-Breaking Appliances",
        summary:
          "Kid-comfortable oral appliances that gently discourage thumb sucking, tongue thrusting, and mouth breathing.",
      },
    ],
    image: "/assets/treatments/kids-orthodontics.png",
    imageWidth: 778,
    imageHeight: 614,
    alt: "Translucent pediatric orthodontic dental arch trainer",
    overview:
      "Evaluating jaw growth and tooth spacing early lets us guide erupting teeth smoothly, often reducing or simplifying braces later in adolescence.",
    whoItHelps: [
      "Children who lost a baby molar prematurely",
      "Kids aged 6–12 showing crowding, crossbites, or protruding front teeth",
      "Children struggling to stop thumb-sucking or tongue-thrusting habits",
    ],
    careSteps: [
      {
        title: "Growth & Bite Assessment",
        detail:
          "We evaluate jaw balance, airway posture, and eruption paths gently.",
      },
      {
        title: "Custom Kid-Sized Fit",
        detail:
          "Smooth, lightweight appliances are fabricated for easy speaking and eating.",
      },
      {
        title: "Periodic Growth Monitoring",
        detail:
          "Quick check-ups ensure permanent teeth move smoothly into their ideal positions.",
      },
    ],
    benefits: [
      "Prevents severe crowding before permanent teeth emerge",
      "Supports healthy facial and jaw arch development",
      "Gentle, non-intrusive habit correction",
    ],
  },
  {
    slug: "laser-speciality-care",
    category: "kids",
    categoryLabel: "Kids & Speciality Care",
    theme: "replacement",
    title: "Laser & Speciality Care",
    shortDesc:
      "Precision laser tongue-tie release, gentle sedation, and specialized care for anxious children.",
    specialities: [
      {
        name: "Laser Tongue-Tie & Lip-Tie Release",
        summary:
          "Suture-free, minimal-bleeding soft-tissue laser release that improves infant feeding, speech clarity, and comfort.",
      },
      {
        name: "Sedation & Special Needs Dentistry",
        summary:
          "Calm, tailored behavioral and sedation support so anxious children and patients with special needs receive safe care.",
      },
    ],
    image: "/assets/treatments/kids-laser.png",
    imageWidth: 880,
    imageHeight: 560,
    alt: "Modern soft-tissue pediatric dental laser handpiece",
    overview:
      "Some young patients need specialized clinical support beyond routine care. Using modern soft-tissue laser technology and calm sedation protocols, we deliver safe, stress-free care for infants, kids, and special needs patients.",
    whoItHelps: [
      "Infants and children with tongue-tie or lip-tie affecting feeding or speech",
      "Young children with high dental fear or strong gag reflex",
      "Children with special healthcare or sensory needs",
    ],
    careSteps: [
      {
        title: "Specialist Evaluation",
        detail:
          "Thorough functional check of tongue mobility, comfort, and medical history.",
      },
      {
        title: "Precision Gentle Procedure",
        detail:
          "Modern soft-tissue laser or calm sedation minimizes discomfort and healing time.",
      },
      {
        title: "Guided Recovery Support",
        detail:
          "Clear aftercare exercises and parent follow-up ensure smooth healing.",
      },
    ],
    benefits: [
      "Minimal bleeding, no stitches, and rapid recovery",
      "Compassionate sensory-friendly clinic environment",
      "Safe protocols overseen by experienced pediatric specialists",
    ],
  },

  // ── ADULT & FAMILY (8 Specialities across 4 Cards) ──────────────────────────
  {
    slug: "general-preventive-care",
    category: "adult",
    categoryLabel: "Adult & Family",
    theme: "preventive",
    title: "General & Preventive Care",
    shortDesc:
      "Comprehensive check-ups, ultrasonic cleaning, and everyday restorative care for the whole family.",
    specialities: [
      {
        name: "General & Preventive Dentistry",
        summary:
          "Thorough oral exams, digital diagnostics, ultrasonic scaling, and gum care to stop issues early.",
      },
      {
        name: "Restorative Dentistry",
        summary:
          "Natural tooth-colored composite fillings and conservative repairs that keep teeth strong and cavity-free.",
      },
    ],
    image: "/assets/treatments/kids-preventive.png",
    imageWidth: 829,
    imageHeight: 691,
    alt: "Child-sized pastel dental toothbrush and pediatric mouth mirror",
    overview:
      "Routine preventive visits and timely conservative fillings are the foundation of lifelong oral health. We help adults and seniors protect natural teeth, prevent gum disease, and avoid complex dental emergencies.",
    whoItHelps: [
      "Adults and seniors due for a 6-month dental check-up and scaling",
      "Patients noticing bleeding gums, tartar buildup, or sensitivity",
      "Anyone with small-to-moderate cavities needing natural-looking fillings",
    ],
    careSteps: [
      {
        title: "Comprehensive Oral Screening",
        detail:
          "Careful inspection of teeth, gums, and bite alignment with clear explanations.",
      },
      {
        title: "Ultrasonic Scaling & Polishing",
        detail:
          "Gentle removal of plaque, calculus, and surface stains for fresh, healthy gums.",
      },
      {
        title: "Precision Tooth-Colored Repair",
        detail:
          "Seamless shade-matched composite fillings restore chipped or decayed teeth invisibly.",
      },
    ],
    benefits: [
      "Protects natural teeth and prevents gum recession",
      "Fresh breath and brighter, stain-free teeth",
      "Transparent, preventive-first treatment plans",
    ],
  },
  {
    slug: "restorative-root-canal-care",
    category: "adult",
    categoryLabel: "Adult & Family",
    theme: "restorative",
    title: "Restorative & Root Canal Care",
    shortDesc:
      "Painless single-sitting root canal therapy and custom ceramic crowns & bridges to save damaged teeth.",
    specialities: [
      {
        name: "Root Canal Treatment",
        summary:
          "Modern rotary endodontics under effective anesthesia to eliminate infection, stop pain, and save your natural tooth.",
      },
      {
        name: "Crowns & Bridges",
        summary:
          "Precision-crafted zirconia and porcelain-fused ceramic caps and bridges that restore full biting strength.",
      },
    ],
    image: "/assets/treatments/kids-restorative.png",
    imageWidth: 696,
    imageHeight: 553,
    alt: "Glossy baby molar tooth and smooth pediatric ceramic crown",
    overview:
      "Deep decay or cracked teeth no longer mean extraction or painful procedures. Our modern root canal techniques and lifelike zirconia crowns relieve discomfort comfortably and restore your tooth for years to come.",
    whoItHelps: [
      "Patients with severe toothache, swelling, or hot/cold lingering pain",
      "Teeth weakened by deep decay, cracks, or old large fillings",
      "Patients needing sturdy, natural-looking crowns or bridges to fill gaps",
    ],
    careSteps: [
      {
        title: "Pain-Free Numbing & Isolation",
        detail:
          "Targeted local anesthesia ensures complete comfort before treatment begins.",
      },
      {
        title: "Precision Rotary Cleaning & Sealing",
        detail:
          "Infected canals are gently disinfected and sealed hermetically to prevent reinfection.",
      },
      {
        title: "Custom Crown or Bridge Fit",
        detail:
          "A shade-matched ceramic crown protects the treated tooth for natural chewing.",
      },
    ],
    benefits: [
      "Saves natural teeth comfortably without extraction",
      "Fast relief from acute dental pain and infection",
      "High-strength zirconia ceramics matched to your enamel shade",
    ],
  },
  {
    slug: "orthodontics-smile-design",
    category: "adult",
    categoryLabel: "Adult & Family",
    theme: "cosmetic",
    title: "Orthodontics & Smile Design",
    shortDesc:
      "Clear aligners, modern braces, teeth whitening, and veneers for a confident, balanced smile.",
    specialities: [
      {
        name: "Orthodontics & Aligners",
        summary:
          "Discreet removable clear aligners as well as precision ceramic and metal braces for teens and adults.",
      },
      {
        name: "Smile Makeover & Cosmetic Dentistry",
        summary:
          "Enamel-safe teeth whitening, ultra-thin porcelain veneers, and gap closure crafted to suit your facial features.",
      },
    ],
    image: "/assets/treatments/cosmetic-dentistry.png",
    imageWidth: 900,
    imageHeight: 612,
    alt: "Crystal-clear orthodontic aligner and teeth whitening tray",
    overview:
      "Whether you want straighter teeth without visible brackets or a brighter, more harmonious smile, our orthodontic and aesthetic care combines facial balance with healthy tooth preservation.",
    whoItHelps: [
      "Teens and working adults seeking clear aligners or sleek braces",
      "Patients with crooked teeth, spacing, overbite, or crossbite",
      "Anyone preparing for a confident smile transformation or brightening",
    ],
    careSteps: [
      {
        title: "Digital Smile Consultation",
        detail:
          "We analyze alignment, shade, and symmetry to preview your ideal smile outcome.",
      },
      {
        title: "Tailored Aligner or Aesthetic Plan",
        detail:
          "Choose clear aligner trays, low-profile braces, whitening, or conservative veneers.",
      },
      {
        title: "Guided Finishing & Retention",
        detail:
          "Custom retainers and polish maintain your bright, aligned smile long-term.",
      },
    ],
    benefits: [
      "Virtually invisible aligner options for daily comfort",
      "Conservative enamel-preserving whitening and veneers",
      "Balanced bite alignment that improves long-term gum health",
    ],
  },
  {
    slug: "implants-tooth-replacement",
    category: "adult",
    categoryLabel: "Adult & Family",
    theme: "replacement",
    title: "Implants & Tooth Replacement",
    shortDesc:
      "Biocompatible dental implants and comfortable custom dentures to restore natural bite and confidence.",
    specialities: [
      {
        name: "Dental Implants",
        summary:
          "Permanent titanium tooth roots topped with lifelike ceramic crowns that look, feel, and chew like natural teeth.",
      },
      {
        name: "Dentures & Removable Prosthodontics",
        summary:
          "Lightweight, well-fitting complete and partial dentures engineered for natural speech and comfortable chewing.",
      },
    ],
    image: "/assets/treatments/tooth-replacement.png",
    imageWidth: 655,
    imageHeight: 860,
    alt: "Modern titanium dental implant with white ceramic crown",
    overview:
      "Missing teeth affect chewing efficiency, facial support, and neighboring tooth stability. We offer both single/full-arch dental implants and precision-fitted dentures tailored to your comfort and budget.",
    whoItHelps: [
      "Adults missing one or more teeth who want a fixed permanent replacement",
      "Seniors seeking stable, comfortable dentures without slipping",
      "Patients wanting to prevent jawbone loss and preserve facial contours",
    ],
    careSteps: [
      {
        title: "Bone & Bite Evaluation",
        detail:
          "Careful assessment of jawbone health and gum tissue to plan ideal placement.",
      },
      {
        title: "Gentle Implant Placement or Impression",
        detail:
          "Minimally invasive placement under local anesthesia or precision prosthetic molding.",
      },
      {
        title: "Natural Crown or Denture Delivery",
        detail:
          "Custom-shaded teeth restore effortless chewing, clear speech, and confidence.",
      },
    ],
    benefits: [
      "Restores up to natural biting strength and chewing comfort",
      "Protects adjacent healthy teeth and prevents bone shrinkage",
      "Long-lasting, natural-looking prosthetic craftsmanship",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return ALL_SERVICES.find((service) => service.slug === slug);
}
