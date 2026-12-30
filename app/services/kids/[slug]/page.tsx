
import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CLINIC_INFO } from "../../../data/clinic";
import ServiceDetailView, {
  ServiceDetailFallback,
  type RelatedServiceLink,
  type ServiceDetailData,
} from "../../ServiceDetailView";

interface KidsServiceEntry extends ServiceDetailData {
  slug: string;
}

const KIDS_SERVICE_DETAILS: KidsServiceEntry[] = [
  {
    slug: "pediatric-checkups-fluoride-care",
    categoryLabel: "Kids & Pediatric Dentistry",
    title: "Pediatric Check-ups & Fluoride Care",
    subtitle: "Building Healthy Smiles from the Beginning",

    intro:
      "Regular dental check-ups help monitor your child's oral health and growth. Fluoride varnish may be recommended based on your child's age and risk of tooth decay.",

    overview: [
      "A child's first dental visit should be when the first tooth appears, and no later than the first birthday. At routine visits, we check tooth development, assess cavity risk, guide you on diet and brushing, and identify concerns early in a gentle, child-friendly environment.",

      "Fluoride varnish is a quick coating painted on the teeth to strengthen enamel and help prevent cavities. It is usually repeated every 3–6 months for children at higher risk.",
    ],

    reassuranceNote:
      "Every child's needs are different. Your dentist will explain the recommended care after an assessment.",

    whoTitle: "Who May Benefit?",

    who: [
      "Infants and children due for their first dental visit",
      "Children needing routine oral health monitoring",
      "Children at higher risk of cavities",
      "Parents seeking guidance on diet, brushing and cavity prevention",
    ],

    homeCareTip:
      "Brush twice daily with fluoride toothpaste (at least 1000 ppm): a rice-grain smear under 3 years, and a pea-sized amount from 3 to 6 years.",

    steps: [
      {
        title: "Gentle Dental Assessment",
        detail:
          "The dentist reviews your child's history and checks teeth, gums, and overall oral comfort.",
      },
      {
        title: "Oral Hygiene Coaching",
        detail:
          "Parents and children receive age-appropriate tips on brushing, diet, and daily habits.",
      },
      {
        title: "Fluoride Protection",
        detail:
          "When clinically appropriate, a gentle professional fluoride enamel shield is applied.",
      },
      {
        title: "Follow-up Roadmap",
        detail:
          "Your team suggests comfortable follow-up check-up intervals tailored for your child.",
      },
    ],

    benefits: [
      "Supports regular tracking of baby and permanent tooth growth.",
      "Helps families understand everyday preventive oral care.",
      "Identifies early enamel wear or cavities before pain develops.",
      "Builds cheerful, lifelong comfort at the clinic.",
    ],

    faqs: [
      {
        q: "When should my child first visit a dentist?",
        a: "A child's first dental visit is recommended by their first birthday or within six months after the first baby tooth appears.",
      },
      {
        q: "Is fluoride care suitable for every child?",
        a: "The dentist assesses your child's age, cavity risk, and daily fluoride habits before recommending a varnish application.",
      },
      {
        q: "How often should children have routine check-ups?",
        a: "Most children benefit from check-ups every six months so tooth eruption and hygiene stay on track.",
      },
    ],

    image: "/assets/treatments/kids-1-checkup.webp",
    imageAlt: "Smiling Indian child receiving gentle fluoride checkup",
  },

  {
    slug: "pit-and-fissure-sealants",
    categoryLabel: "Kids & Pediatric Dentistry",
    title: "Pit & Fissure Sealants",
    subtitle: "Extra Protection for Hard-to-Clean Grooves",

    intro:
      "Sealants are thin protective coatings applied to the grooves of back teeth to help prevent decay.",

    overview: [
      "Placement is usually quick and needs no drilling or injection. Sealants can wear or chip, so they are checked at routine visits. Brushing with fluoride toothpaste is still essential.",
    ],

    reassuranceNote: "",

    whoTitle: "Who May Benefit?",

    who: [
      "Children with newly erupted permanent molars",
      "Children with deep grooves or higher cavity risk, including in baby molars",
      "Teeth with early, non-cavitated decay in the grooves",
    ],

    steps: [
      {
        title: "Molar Examination",
        detail:
          "The dentist checks deep grooves on newly erupted back molars to confirm suitability.",
      },
      {
        title: "Gentle Cleaning",
        detail:
          "The chewing surface is thoroughly brushed clean and dried without any drilling.",
      },
      {
        title: "Sealant Application",
        detail:
          "A thin protective resin flows smoothly into grooves and sets rapidly with a gentle light.",
      },
      {
        title: "Bite & Review Check",
        detail:
          "The surface is checked for comfort and monitored cleanly during future routine visits.",
      },
    ],

    benefits: [
      "Creates a smooth barrier over cavity-prone molar grooves.",
      "Makes everyday brushing much more effective on back teeth.",
      "Completely painless, quick, and needle-free preventive care.",
      "Checked easily during regular 6-month dental visits.",
    ],

    faqs: [
      {
        q: "Do sealants replace daily brushing?",
        a: "No. Brushing twice daily, rinsing after snacks, and routine check-ups remain essential alongside sealants.",
      },
      {
        q: "Is applying a sealant painful?",
        a: "Not at all — it is a non-invasive, drill-free brushing process.",
      },
      {
        q: "How long do sealants typically protect molars?",
        a: "Sealants wear gradually over years; our team inspects them at every 6-month visit and tops them up if needed.",
      },
    ],

    image: "/assets/treatments/kids-2-sealants.webp",
    imageAlt:
      "Indian pediatric dentist checking young girl teeth for fissure sealants",
  },

  {
    slug: "pediatric-fillings-and-crowns",
    categoryLabel: "Kids & Pediatric Dentistry",
    title: "Pediatric Fillings & Crowns",
    subtitle: "Restoring Little Teeth with Thoughtful Care",

    intro:
      "When a baby tooth is damaged by decay or injury, a filling or pediatric crown can restore its shape and function, relieve sensitivity and help maintain space for the permanent tooth.",

    overview: [
      "Healthy baby teeth support chewing, speech and appearance, and hold space for permanent teeth. Depending on the extent of damage, your dentist may recommend a tooth-coloured filling or a crown. Crowns, either stainless steel or tooth-coloured zirconia, are often preferred when decay involves several surfaces or after pulp (nerve) treatment.",
    ],

    reassuranceNote:
      "Treatment is carried out gently, at your child's pace, with attention to comfort.",

    whoTitle: "Who May Benefit?",

    who: [
      "Children with cavities in baby teeth that need restoration",
      "Children with chipped, broken or weakened baby teeth",
      "Children with large, multi-surface decay or after pulp treatment",
      "Children with enamel defects, such as hypoplasia",
    ],

    steps: [
      {
        title: "Gentle Evaluation",
        detail:
          "The tooth is examined carefully, with minimal digital imaging only if needed.",
      },
      {
        title: "Clear Parent Discussion",
        detail:
          "Options between tooth-colored fillings and kid crowns are explained openly.",
      },
      {
        title: "Comfort Restoration",
        detail:
          "Decayed enamel is cleaned softly and restored with natural-looking material.",
      },
      {
        title: "Aftercare Guidance",
        detail:
          "Simple home care tips and routine follow-up intervals keep healed teeth strong.",
      },
    ],

    benefits: [
      "Stops decay from reaching the sensitive nerve inside milk teeth.",
      "Supports pain-free eating and comfortable chewing.",
      "Preserves natural arch space for permanent teeth underneath.",
      "Blends seamlessly with natural tooth shade where possible.",
    ],

    faqs: [
      {
        q: "Do baby teeth really need fillings?",
        a: "Yes — untreated cavities in baby teeth can spread, cause toothache, or affect the adult tooth developing underneath.",
      },
      {
        q: "When might a pediatric crown be recommended?",
        a: "When decay weakens multiple walls of a molar or follows pulp care, a crown seals and protects the entire tooth reliably.",
      },
      {
        q: "Is every child's treatment identical?",
        a: "Treatment is always individualized based on the child's comfort level and the tooth's condition.",
      },
    ],

    image: "/assets/treatments/kids-3-fillings.webp",
    imageAlt:
      "Happy Indian boy smiling with healthy bright teeth in dental chair",
  },

  {
    slug: "baby-tooth-pulp-therapy",
    categoryLabel: "Kids & Pediatric Dentistry",
    title: "Pulp Therapy for Baby Teeth (Pulpotomy & Pulpectomy)",
    subtitle: "Saving Deeply Affected Baby Teeth",

    intro:
      "When decay or injury affects the pulp (nerve), pulp therapy can help relieve pain and retain the tooth.",

    overview: [
      "A pulpotomy removes the affected pulp in the crown. A pulpectomy also cleans and fills the root canals when the pulp is irreversibly inflamed or infected. A crown is often placed afterwards. Treatment is done under local anaesthesia as needed. Some badly damaged teeth may need extraction.",
    ],

    reassuranceNote: "",

    whoTitle: "Who May Benefit?",

    who: [
      "Children with deep decay involving or close to the pulp",
      "Children with toothache, swelling or injury, where the tooth can still be saved",
    ],

    steps: [
      {
        title: "Clinical & X-Ray Check",
        detail:
          "The dentist checks root formation and evaluates whether pulp therapy is appropriate.",
      },
      {
        title: "Parent Walkthrough",
        detail:
          "Every step and expected healing timeline is shared transparently with parents.",
      },
      {
        title: "Gentle Pulp Care",
        detail:
          "Inflamed inner tissue is cleaned carefully, sealed with resorbable material, and capped.",
      },
      {
        title: "Growth Monitoring",
        detail:
          "Routine check-ups confirm healthy healing until the permanent tooth emerges.",
      },
    ],

    benefits: [
      "Relieves painful sensitivity calmly and quickly.",
      "Avoids early loss of essential baby back molars.",
      "Maintains natural space for erupting adult teeth.",
      "Uses child-safe materials that resorb naturally over time.",
    ],

    faqs: [
      {
        q: "Is pulpectomy suitable for every baby tooth?",
        a: "Our team checks root health first; if the permanent tooth is nearly ready to erupt, simpler monitoring may be advised.",
      },
      {
        q: "Does the tooth need a crown afterward?",
        a: "Typically a protective crown is advised to shield the treated molar from chewing fracture.",
      },
      {
        q: "Does every childhood toothache need pulp therapy?",
        a: "No — food trapping or shallow decay only needs simple care. An exam identifies the exact cause.",
      },
    ],

    image: "/assets/treatments/kids-4-pulpectomy.webp",
    imageAlt:
      "Calm Indian child resting comfortably during pediatric care",
  },

  {
    slug: "space-maintainers-growth-guidance",
    categoryLabel: "Kids & Pediatric Dentistry",
    title: "Space Maintainers & Growth Guidance",
    subtitle: "Supporting Healthy Development of Your Child's Bite",

    intro:
      "When a baby tooth, especially a molar, is lost early, neighboring teeth can drift into the gap. A custom space maintainer may help hold that space for the permanent tooth.",

    overview: [
      "Monitoring tooth eruption and jaw growth helps identify crowding and bite problems early. Timely care may reduce the complexity of later orthodontic treatment, though some children will still need it.",

      "Not every early tooth loss needs a space maintainer. The decision depends on which tooth is lost, your child's dental age and the development of the permanent tooth, usually assessed with an X-ray.",
    ],

    reassuranceNote:
      "Appliances need regular check-ups and good cleaning, and are removed or adjusted as the permanent tooth erupts.",

    whoTitle: "Who May Benefit?",

    who: [
      "Children who have lost a baby molar or canine early",
      "Children whose baby molar needs extraction before its natural shedding time",
      "Children with teeth already drifting into a gap, who may need space regaining",
      "Children with developing crowding or bite concerns",
    ],

    steps: [
      {
        title: "Growth & Space Check",
        detail:
          "Measuring arch spacing and checking unerupted permanent tooth buds.",
      },
      {
        title: "Custom Appliance Choice",
        detail:
          "Selecting a sleek fixed or removable maintainer sized gently for your child.",
      },
      {
        title: "Comfortable Fitting",
        detail:
          "Smooth, polished fitting checked carefully for effortless speech and meals.",
      },
      {
        title: "Eruption Follow-ups",
        detail:
          "Monitored every few months and removed cleanly once the permanent tooth arrives.",
      },
    ],

    benefits: [
      "Prevents unwanted shifting of surrounding teeth.",
      "Supports balanced eruption of adult teeth.",
      "Spots early crowding or crossbite signs promptly.",
      "Compact, kid-comfortable custom fitting.",
    ],

    faqs: [
      {
        q: "Does every lost baby tooth need a space maintainer?",
        a: "No — front baby incisors rarely require one, while back molars lost early often benefit from keeping space open.",
      },
      {
        q: "Does a space maintainer push or move teeth?",
        a: "No, it gently holds existing natural space while adult teeth grow in properly.",
      },
      {
        q: "When is it taken off?",
        a: "It is removed effortlessly in clinic once the permanent tooth underneath begins emerging.",
      },
    ],

    image: "/assets/treatments/kids-5-space-maintainer.webp",
    imageAlt:
      "Indian orthodontist guiding preteen boy on tooth alignment model",
  },

  {
    slug: "habit-breaking-appliances",
    categoryLabel: "Kids & Pediatric Dentistry",
    title: "Oral Habit Guidance & Appliances",
    subtitle: "Supportive Care for Growing Smiles",

    intro:
      "Persistent habits such as thumb-sucking, tongue-thrusting or mouth breathing may be linked with changes in the palate and bite.",

    overview: [
      "We begin by finding the cause, then use positive coaching. A custom appliance may be advised when the child is ready and other measures haven't worked. Mouth breathing needs assessment for a blocked airway, often by an ENT specialist.",
    ],

    reassuranceNote: "",

    whoTitle: "Who May Benefit?",

    who: [
      "Children still sucking a thumb, finger or pacifier beyond age 3",
      "Children with tongue-thrust or mouth-breathing habits",
      "Children with an open bite, crossbite or narrow arch linked to a habit",
    ],

    steps: [
      {
        title: "Habit Assessment",
        detail:
          "Reviewing habit frequency and evaluating any subtle effects on front tooth position.",
      },
      {
        title: "Positive Coaching",
        detail:
          "Practical home strategies designed so parents encourage children gently.",
      },
      {
        title: "Gentle Appliance Fit",
        detail:
          "If needed, a smooth reminder appliance acts as a painless physical cue.",
      },
      {
        title: "Progress Tracking",
        detail:
          "Follow-up visits monitor habit cessation and natural bite self-correction.",
      },
    ],

    benefits: [
      "Helps avoid worsening open-bite or flared front teeth.",
      "Uses non-punitive, child-encouraging reminders.",
      "Supports healthy nasal breathing and palate growth.",
      "Allows gradual, steady progress monitored calmly.",
    ],

    faqs: [
      {
        q: "Do all thumb-sucking habits require an appliance?",
        a: "No — many children stop naturally with gentle clinic reassurance and parent support.",
      },
      {
        q: "When should parents ask about oral habits?",
        a: "Anytime during check-ups, especially as permanent front teeth start erupting around ages 5–7.",
      },
      {
        q: "Is the appliance uncomfortable for eating?",
        a: "Kids typically adapt within a few days with soft foods and gentle encouragement.",
      },
    ],

    image: "/assets/treatments/kids-6-habit-care.webp",
    imageAlt:
      "Smiling Indian child with mother and pediatric dentist",
  },

  {
    slug: "laser-tongue-lip-tie-release",
    categoryLabel: "Kids & Pediatric Dentistry",
    title: "Tongue-Tie Assessment & Release",
    subtitle: "Gentle, Function-Based Evaluation",

    intro:
      "A tight band under the tongue can limit movement and, in some infants, affect breastfeeding. An assessment helps decide whether treatment is needed.",

    overview: [
      "Not every tongue-tie needs release. We assess tongue movement and feeding, working with your pediatrician or lactation consultant. When non-surgical support isn't enough, a release using scissors or laser may be advised.",
    ],

    reassuranceNote: "",

    whoTitle: "Who May Benefit?",

    who: [
      "Infants with latching difficulty or painful feeding that persists despite lactation support",
      "Children whose tongue restriction affects function, after specialist assessment",
    ],

    steps: [
      {
        title: "Functional Evaluation",
        detail:
          "Assessing tongue mobility, lip lift, and parent feeding or speech observations.",
      },
      {
        title: "Transparent Discussion",
        detail:
          "Explaining whether gentle observation, stretches, or release suits your child.",
      },
      {
        title: "Quick Laser Release",
        detail:
          "Precision soft-tissue laser completes quickly with minimal discomfort.",
      },
      {
        title: "Aftercare & Review",
        detail:
          "Clear soothing exercises and gentle follow-up check ensure smooth healing.",
      },
    ],

    benefits: [
      "Pinpoints whether tissue restriction truly affects function.",
      "Gentle laser minimizes bleeding and avoids stitches.",
      "Fast recovery supporting immediate breastfeeding or meals.",
      "Thoughtful coordination with feeding or speech specialists when helpful.",
    ],

    faqs: [
      {
        q: "Does every tongue-tie need to be released?",
        a: "No — only ties causing genuine functional difficulty with feeding, speech, or hygiene benefit from release.",
      },
      {
        q: "Does laser treatment hurt babies or kids?",
        a: "Topical soothing care makes the brief laser procedure very gentle, with soothing feeds encouraged right afterward.",
      },
      {
        q: "How long does healing take?",
        a: "Soft mouth tissues heal rapidly over 1–2 weeks with gentle guided mobility care.",
      },
    ],

    image: "/assets/treatments/kids-7-laser-release.webp",
    imageAlt:
      "Indian pediatric dentist gently examining happy toddler held by mother",
  },

  {
    slug: "sedation-special-needs-dentistry",
    categoryLabel: "Kids & Pediatric Dentistry",
    title: "Behaviour Support, Sedation & Special Care Dentistry",
    subtitle: "Care Tailored Around Your Child",

    intro:
      "Children with dental anxiety, sensory sensitivities or special healthcare needs may benefit from a calm, individualised approach.",

    overview: [
      "We use familiarisation visits and child-friendly behaviour guidance. If these aren't enough, sedation or general anaesthesia may be discussed after medical assessment. It is provided only by trained personnel, with monitoring and informed parental consent.",
    ],

    reassuranceNote: "",

    whoTitle: "Who May Benefit?",

    who: [
      "Children with significant dental fear or anxiety",
      "Neurodivergent children or those needing sensory adjustments",
      "Children with special healthcare needs",
      "Very young children needing extensive treatment",
    ],

    steps: [
      {
        title: "Pre-Visit Planning",
        detail:
          "Reviewing sensory sensitivities, medical history, and favorite comforting cues.",
      },
      {
        title: "Sensory-Calm Approach",
        detail:
          "Introducing sights and gentle sounds slowly with Tell-Show-Do pacing.",
      },
      {
        title: "Comfort Assessment",
        detail:
          "Evaluating mild comfort aids safely only when clinically suitable.",
      },
      {
        title: "Supportive Follow-up",
        detail:
          "Consistent familiar care team building trust visit by visit.",
      },
    ],

    benefits: [
      "Respects each child's unique sensory and communication style.",
      "Eliminates rushed chair time and clinical overwhelm.",
      "Keeps parents comfortably involved alongside their child.",
      "Builds gradual, genuine confidence for future care.",
    ],

    faqs: [
      {
        q: "Does every anxious child need sedation?",
        a: "Not at all — most children respond wonderfully to unhurried patience, warm hospitality, and Tell-Show-Do.",
      },
      {
        q: "Can we visit the clinic first just to look around?",
        a: "Yes, gentle desensitization or meet-and-greet check-ins are warmly welcomed.",
      },
      {
        q: "How do you plan for children with medical needs?",
        a: "We carefully review medical history and coordinate cleanly with your pediatrician whenever helpful.",
      },
    ],

    image: "/assets/treatments/kids-8-sedation.webp",
    imageAlt:
      "Joyful Indian child relaxed in calm pastel pediatric suite",
  },
];

export function generateStaticParams() {
  return KIDS_SERVICE_DETAILS.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = KIDS_SERVICE_DETAILS.find((item) => item.slug === slug);

  if (!service) {
    return {
      title: `Kids Dental Services | ${CLINIC_INFO.name}`,
    };
  }

  const title = `${service.title} in ${CLINIC_INFO.city}, ${CLINIC_INFO.district} | ${CLINIC_INFO.name}`;
  const description = `${service.intro} Gentle pediatric care by ${CLINIC_INFO.doctor.name} (${CLINIC_INFO.doctor.qualification}) at ${CLINIC_INFO.name}, ${CLINIC_INFO.city}, ${CLINIC_INFO.district}.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/services/kids/${service.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/services/kids/${service.slug}`,
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: service.image,
          alt: service.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [service.image],
    },
  };
}

function getRelatedKidsServices(currentSlug: string): RelatedServiceLink[] {
  const idx = KIDS_SERVICE_DETAILS.findIndex(
    (item) => item.slug === currentSlug
  );
  const others = KIDS_SERVICE_DETAILS.filter(
    (item) => item.slug !== currentSlug
  );
  const rotated =
    idx >= 0 ? [...others.slice(idx), ...others.slice(0, idx)] : others;

  return rotated.slice(0, 3).map((item) => ({
    title: item.title,
    href: `/services/kids/${item.slug}`,
    summary: item.intro,
  }));
}

async function KidsServiceContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const service = KIDS_SERVICE_DETAILS.find((item) => item.slug === slug);

  if (!service) notFound();

  return (
    <ServiceDetailView
      service={service}
      relatedServices={getRelatedKidsServices(service.slug)}
    />
  );
}

export default function KidsServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ServiceDetailFallback />}>
      <KidsServiceContent params={params} />
    </Suspense>
  );
}
