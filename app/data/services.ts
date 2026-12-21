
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
  // ==========================================
  // KIDS & SPECIALITY CARE
  // ==========================================

  {
    slug: "pediatric-preventive-care",
    category: "kids",
    categoryLabel: "Kids & Speciality Care",
    theme: "preventive",
    title: "Pediatric Preventive Care",

    shortDesc:
      "Regular dental check-ups, fluoride varnish and protective sealants to support healthy growing smiles.",

    specialities: [
      {
        name: "Pediatric Check-ups & Fluoride Care",
        summary:
          "Regular dental check-ups to monitor your child's oral health and growth, with fluoride varnish recommended based on age and cavity risk.",
      },
      {
        name: "Pit & Fissure Sealants",
        summary:
          "Thin protective coatings applied to the grooves of back teeth to help prevent tooth decay.",
      },
    ],

    image: "/assets/treatments/kids-preventive.webp",
    imageWidth: 829,
    imageHeight: 691,
    alt: "Child-sized pastel dental toothbrush and pediatric mouth mirror",

    overview:
      "Preventive pediatric care supports healthy tooth development and helps identify dental concerns early. Regular check-ups, fluoride toothpaste, fluoride varnish and sealants may help reduce the risk of cavities.",

    whoItHelps: [
      "Infants and children due for their first dental visit",
      "Children needing routine oral health monitoring",
      "Children with newly erupted permanent molars",
      "Children at higher risk of cavities",
    ],

    careSteps: [
      {
        title: "Friendly Tell-Show-Do Introduction",
        detail:
          "We introduce dental instruments gently and help children become familiar with the dental environment.",
      },
      {
        title: "Gentle Cleaning & Enamel Check",
        detail:
          "The dentist assesses oral health, tooth development and cavity risk, with cleaning when appropriate.",
      },
      {
        title: "Fluoride & Sealant Protection",
        detail:
          "Fluoride varnish or protective fissure sealants may be recommended based on the child's individual needs.",
      },
    ],

    benefits: [
      "Helps reduce the risk of childhood cavities",
      "Supports early identification of dental concerns",
      "Encourages healthy oral care habits",
    ],
  },

  {
    slug: "kids-restorative-pulp-care",
    category: "kids",
    categoryLabel: "Kids & Speciality Care",
    theme: "restorative",
    title: "Kids Restorative & Pulp Care",

    shortDesc:
      "Pediatric fillings, crowns and pulp therapy to restore and retain affected baby teeth when appropriate.",

    specialities: [
      {
        name: "Pediatric Fillings & Crowns",
        summary:
          "Restoring damaged or decayed baby teeth to support comfortable chewing, natural function and space for permanent teeth.",
      },
      {
        name: "Pulp Therapy for Baby Teeth (Pulpotomy & Pulpectomy)",
        summary:
          "Specialized care for baby teeth affected by deep decay or injury, helping relieve pain and retain the tooth when appropriate.",
      },
    ],

    image: "/assets/treatments/kids-restorative.webp",
    imageWidth: 696,
    imageHeight: 553,
    alt: "Glossy baby molar tooth and smooth pediatric ceramic crown",

    overview:
      "Healthy baby teeth support chewing, speech and appearance, and hold space for permanent teeth. Depending on the extent of decay or injury, fillings, crowns, pulpotomy or pulpectomy may be recommended. Some badly damaged teeth may need extraction.",

    whoItHelps: [
      "Children with cavities in baby teeth that need restoration",
      "Children with chipped, broken or weakened baby teeth",
      "Children with deep decay involving or close to the pulp",
      "Children with toothache, swelling or injury where the tooth can still be saved",
    ],

    careSteps: [
      {
        title: "Gentle Dental Assessment",
        detail:
          "The dentist evaluates the affected tooth and discusses suitable treatment options with parents.",
      },
      {
        title: "Comfort-Focused Treatment",
        detail:
          "Decay removal or pulp therapy is carried out when appropriate, using local anaesthesia as needed.",
      },
      {
        title: "Tooth Restoration",
        detail:
          "A suitable filling or pediatric crown may be placed to restore and protect the treated tooth.",
      },
    ],

    benefits: [
      "May help relieve dental pain and sensitivity",
      "Supports chewing and natural tooth function",
      "Helps retain baby teeth and preserve space for permanent teeth",
    ],
  },

  {
    slug: "early-orthodontics-habits",
    category: "kids",
    categoryLabel: "Kids & Speciality Care",
    theme: "cosmetic",
    title: "Early Orthodontics & Habits",

    shortDesc:
      "Space maintainers, growth monitoring and positive oral habit guidance for children.",

    specialities: [
      {
        name: "Space Maintainers & Growth Guidance",
        summary:
          "Monitoring tooth eruption and jaw growth, with custom space maintainers when needed to support healthy dental development.",
      },
      {
        name: "Oral Habit Guidance & Appliances",
        summary:
          "Positive coaching and suitable appliances when needed to address persistent oral habits affecting dental development.",
      },
    ],

    image: "/assets/treatments/kids-orthodontics.webp",
    imageWidth: 778,
    imageHeight: 614,
    alt: "Translucent pediatric orthodontic dental arch trainer",

    overview:
      "Monitoring tooth eruption and jaw growth helps identify crowding and bite concerns early. Space maintainers may be recommended after early baby tooth loss. Persistent oral habits are assessed and managed through positive coaching, with appliances when appropriate. Mouth breathing may require assessment by an ENT specialist.",

    whoItHelps: [
      "Children who have lost a baby molar or canine early",
      "Children with developing crowding or bite concerns",
      "Children still sucking a thumb, finger or pacifier beyond age 3",
      "Children with tongue-thrust or mouth-breathing habits",
    ],

    careSteps: [
      {
        title: "Growth & Bite Assessment",
        detail:
          "The dentist assesses tooth eruption, jaw development, spacing and persistent oral habits.",
      },
      {
        title: "Personalised Guidance",
        detail:
          "Positive coaching and suitable custom appliances may be recommended based on the child's needs.",
      },
      {
        title: "Periodic Growth Monitoring",
        detail:
          "Regular follow-up visits help monitor progress, tooth eruption and appliance suitability.",
      },
    ],

    benefits: [
      "Helps identify developing crowding and bite concerns",
      "Supports appropriate space management for permanent teeth",
      "Encourages positive oral habit changes",
    ],
  },

  {
    slug: "laser-speciality-care",
    category: "kids",
    categoryLabel: "Kids & Speciality Care",
    theme: "replacement",
    title: "Laser & Speciality Care",

    shortDesc:
      "Function-based tongue-tie assessment, behaviour support, sedation and individualised special care dentistry.",

    specialities: [
      {
        name: "Tongue-Tie Assessment & Release",
        summary:
          "Function-based assessment of restricted tongue movement and feeding difficulties, with release considered when appropriate.",
      },
      {
        name: "Behaviour Support, Sedation & Special Care Dentistry",
        summary:
          "Individualised dental care for children with dental anxiety, sensory sensitivities or special healthcare needs.",
      },
    ],

    image: "/assets/treatments/kids-laser.webp",
    imageWidth: 880,
    imageHeight: 560,
    alt: "Modern soft-tissue pediatric dental laser handpiece",

    overview:
      "Not every tongue-tie needs release. Functional assessment and coordination with pediatricians or lactation consultants help determine appropriate care. Children with dental anxiety, sensory sensitivities or special healthcare needs may benefit from individualised behaviour guidance. Sedation or general anaesthesia may be discussed after medical assessment when appropriate.",

    whoItHelps: [
      "Infants with persistent feeding difficulties despite lactation support",
      "Children whose tongue restriction affects function after specialist assessment",
      "Children with significant dental fear or anxiety",
      "Children with special healthcare needs or sensory sensitivities",
      "Very young children needing extensive treatment",
    ],

    careSteps: [
      {
        title: "Specialist Evaluation",
        detail:
          "The dental team reviews functional concerns, medical history and the child's individual support needs.",
      },
      {
        title: "Individualised Care Planning",
        detail:
          "Suitable care options are discussed with parents, including non-surgical support, release or behaviour guidance when appropriate.",
      },
      {
        title: "Supportive Follow-up",
        detail:
          "Parents receive appropriate aftercare guidance and follow-up recommendations based on the treatment provided.",
      },
    ],

    benefits: [
      "Supports function-based treatment decisions",
      "Provides individualised sensory-aware care",
      "Encourages informed parental involvement and specialist coordination",
    ],
  },

  // ==========================================
  // ADULT & FAMILY SERVICES
  // UPDATED CLIENT CONTENT
  // ==========================================

  {
    slug: "general-preventive-care",
    category: "adult",
    categoryLabel: "Adult & Family",
    theme: "preventive",
    title: "General & Preventive Care",

    shortDesc:
      "Routine examinations, professional cleaning and tooth-coloured restorations to support lifelong oral health.",

    specialities: [
      {
        name: "General & Preventive Dentistry",
        summary:
          "Supporting lifelong oral health through routine examinations, professional cleaning and personalised home-care advice.",
      },
      {
        name: "Restorative Dentistry",
        summary:
          "Repairing decayed, chipped or worn teeth with tooth-coloured restorations.",
      },
    ],

    image: "/assets/treatments/kids-preventive.webp",
    imageWidth: 829,
    imageHeight: 691,
    alt: "Child-sized pastel dental toothbrush and pediatric mouth mirror",

    overview:
      "Regular check-ups help detect tooth decay, gum disease and tooth wear early, often before they cause discomfort. Restorative care rebuilds damaged tooth structure while preserving as much healthy tooth as possible. Fillings are shade-matched to blend closely with your natural teeth. Your dentist will advise how often to return, based on your oral health and risk.",

    whoItHelps: [
      "Adults needing routine check-ups and professional cleaning",
      "People with bleeding gums, tartar or tooth stains",
      "People with a higher risk of decay or gum disease",
      "People with cavities or chipped edges",
      "People with worn, broken or leaking fillings",
      "People with weakened or sensitive teeth, after assessment",
    ],

    careSteps: [
      {
        title: "Comprehensive Oral Screening",
        detail:
          "Assessment of teeth, gums and existing restorations to identify oral health concerns.",
      },
      {
        title: "Professional Cleaning",
        detail:
          "Professional cleaning and personalised home-care advice based on individual oral health needs.",
      },
      {
        title: "Tooth-Coloured Restoration",
        detail:
          "Suitable shade-matched restorations to repair damaged teeth when required.",
      },
    ],

    benefits: [
      "Supports early detection of dental concerns",
      "Helps preserve healthy tooth structure",
      "Supports lifelong oral health",
    ],
  },

  {
    slug: "restorative-root-canal-care",
    category: "adult",
    categoryLabel: "Adult & Family",
    theme: "restorative",
    title: "Restorative & Root Canal Care",

    shortDesc:
      "Root canal treatment, crowns and bridges to help retain damaged teeth and replace missing ones.",

    specialities: [
      {
        name: "Root Canal Treatment",
        summary:
          "Treatment for infected or irreversibly inflamed pulp that helps save your natural tooth.",
      },
      {
        name: "Crowns & Bridges",
        summary:
          "Custom restorations to protect weak teeth or replace missing ones.",
      },
    ],

    image: "/assets/treatments/kids-restorative.webp",
    imageWidth: 696,
    imageHeight: 553,
    alt: "Glossy baby molar tooth and smooth pediatric ceramic crown",

    overview:
      "When deep decay or injury damages the pulp (nerve), root canal treatment cleans, disinfects and seals the root canals under local anaesthesia. Some soreness after treatment is normal. Many treated teeth also need a crown or other restoration for protection. A crown covers a damaged tooth to restore its strength and shape. A bridge replaces missing teeth, and a conventional bridge usually requires reshaping the supporting teeth. Materials such as zirconia or ceramic are chosen according to the position of the tooth and your bite.",

    whoItHelps: [
      "People with lingering sensitivity to hot or cold, or throbbing toothache",
      "People with swelling or infection arising from a tooth",
      "People with pulp damaged by deep decay, a crack or injury",
      "People with root-treated or heavily filled teeth",
      "People with cracked or fractured teeth",
      "Adults missing one or more teeth, with suitable supporting teeth",
    ],

    careSteps: [
      {
        title: "Clinical Assessment",
        detail:
          "Clinical tests and X-ray assessment help determine the appropriate treatment.",
      },
      {
        title: "Root Canal Cleaning & Sealing",
        detail:
          "Affected root canals are cleaned, disinfected and sealed under local anaesthesia when root canal treatment is indicated.",
      },
      {
        title: "Suitable Tooth Restoration",
        detail:
          "A crown, bridge or other suitable restoration may be recommended based on the condition of the teeth and bite.",
      },
    ],

    benefits: [
      "May help retain affected natural teeth",
      "Helps manage dental pain and infection",
      "Supports restoration of tooth strength and function",
    ],
  },

  {
    slug: "orthodontics-smile-design",
    category: "adult",
    categoryLabel: "Adult & Family",
    theme: "cosmetic",
    title: "Orthodontics & Smile Design",

    shortDesc:
      "Braces, clear aligners, teeth whitening, bonding and veneers planned around your individual smile.",

    specialities: [
      {
        name: "Orthodontics & Aligners",
        summary:
          "Braces and clear aligners to improve crowding, spacing and bite.",
      },
      {
        name: "Smile Makeover & Cosmetic Dentistry",
        summary:
          "Teeth whitening, bonding and veneers planned around your smile.",
      },
    ],

    image: "/assets/treatments/cosmetic-dentistry.webp",
    imageWidth: 900,
    imageHeight: 612,
    alt: "Crystal-clear orthodontic aligner and teeth whitening tray",

    overview:
      "Orthodontic treatment gradually moves teeth into better positions, which can improve function, appearance and ease of cleaning. Aligners must be worn as advised, usually 20 to 22 hours a day. Retainers are needed after treatment to hold the result. Cosmetic treatment can improve tooth shade, shape and proportion. An oral health check comes first. Whitening may cause temporary sensitivity and does not change the colour of crowns or fillings. Veneers may require permanent removal of some enamel.",

    whoItHelps: [
      "Teens and adults with crowded, spaced or rotated teeth",
      "People with bite problems such as overbite or crossbite",
      "Suitable cases preferring discreet, removable aligners",
      "People with stained or discoloured teeth",
      "People with small gaps, chips or uneven edges",
      "Adults preparing for weddings or other special occasions",
    ],

    careSteps: [
      {
        title: "Smile & Oral Health Assessment",
        detail:
          "Assessment of tooth alignment, bite, tooth shade and overall oral health.",
      },
      {
        title: "Personalised Treatment Plan",
        detail:
          "Suitable braces, aligners, whitening, bonding or veneer options are discussed according to individual needs.",
      },
      {
        title: "Follow-up & Retention",
        detail:
          "Regular reviews and appropriate aftercare guidance, including retainers after orthodontic treatment.",
      },
    ],

    benefits: [
      "May improve tooth alignment and bite",
      "Can improve tooth shade, shape and appearance",
      "Supports informed and personalised treatment decisions",
    ],
  },

  {
    slug: "implants-tooth-replacement",
    category: "adult",
    categoryLabel: "Adult & Family",
    theme: "replacement",
    title: "Implants & Tooth Replacement",

    shortDesc:
      "Dental implants and removable dentures to replace missing teeth and support chewing, speech and appearance.",

    specialities: [
      {
        name: "Dental Implants",
        summary:
          "Artificial roots that support crowns, bridges or dentures to replace missing teeth.",
      },
      {
        name: "Dentures & Removable Prosthodontics",
        summary:
          "Full and partial dentures to support chewing, speech and appearance.",
      },
    ],

    image: "/assets/treatments/tooth-replacement.webp",
    imageWidth: 655,
    imageHeight: 860,
    alt: "Modern titanium dental implant with white ceramic crown",

    overview:
      "An implant is placed in the jawbone and allowed to heal before or while it supports a replacement tooth. It does not require trimming the neighbouring teeth and helps limit bone loss. Implants need good daily cleaning and regular reviews. Removable dentures replace several or all missing teeth, using acrylic, metal or flexible bases as suited to your mouth. An adjustment period is normal. Follow-up visits help correct sore spots and improve fit.",

    whoItHelps: [
      "Adults with one or more missing teeth",
      "People wanting better support for a loose denture",
      "Adults whose jaw growth is complete, with healthy gums",
      "People missing several teeth",
      "People missing all upper or lower teeth",
      "Patients needing a temporary replacement during other treatment",
    ],

    careSteps: [
      {
        title: "Bone, Gum & Health Assessment",
        detail:
          "Suitability is confirmed by assessing bone, gums and general health, including smoking.",
      },
      {
        title: "Implant Placement or Denture Impressions",
        detail:
          "Appropriate implant treatment or denture impressions are planned based on individual suitability.",
      },
      {
        title: "Restoration & Follow-up",
        detail:
          "Replacement teeth are fitted at the appropriate stage, with regular reviews and daily cleaning guidance.",
      },
    ],

    benefits: [
      "Supports chewing, speech and appearance",
      "Implants may help limit bone loss",
      "Provides suitable fixed or removable tooth replacement options",
    ],
  },
];

// ==========================================
// FIND SERVICE BY SLUG
// ==========================================

export function getServiceBySlug(
  slug: string
): ServiceDetail | undefined {
  return ALL_SERVICES.find(
    (service) => service.slug === slug
  );
}
