import { Suspense } from "react";
import { notFound } from "next/navigation";
import ServiceDetailView, {
  ServiceDetailFallback,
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
      "Regular dental check-ups help parents understand their child's oral health and support healthy dental development. Fluoride care may be recommended depending on the child's age and individual needs.",
    overview:
      "Children's teeth and oral health change as they grow. Routine dental visits allow our team to monitor tooth development, discuss daily oral hygiene, and identify concerns early in a gentle, fear-free environment.",
    reassuranceNote:
      "Every child's dental needs are different. Your dentist explains each option clearly after a relaxed assessment.",
    whoTitle: "Who May Benefit?",
    who: [
      "Children attending their first dental visit.",
      "Children who need routine oral health monitoring.",
      "Parents seeking practical guidance on brushing and cavity prevention.",
    ],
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
    image: "/assets/treatments/kids-1-checkup.jpg",
    imageAlt: "Smiling Indian child receiving gentle fluoride checkup",
  },
  {
    slug: "pit-and-fissure-sealants",
    categoryLabel: "Kids & Pediatric Dentistry",
    title: "Pit & Fissure Sealants",
    subtitle: "Extra Protection for Hard-to-Clean Tooth Grooves",
    intro:
      "Pit and fissure sealants are thin, smooth protective coatings brushed over the chewing surfaces of back molars to help prevent tooth decay.",
    overview:
      "Deep grooves on children's back teeth easily trap sticky food and bacteria. Placing a smooth sealant acts as an invisible shield as part of your child's preventive dental care.",
    reassuranceNote:
      "Sealant placement is drill-free and tailored comfortably around your child's newly erupted back teeth.",
    whoTitle: "Who May Benefit?",
    who: [
      "Children with newly erupted 6-year and 12-year permanent molars.",
      "Children whose back teeth have deep chewing grooves.",
      "Kids assessed as having higher susceptibility to molar cavities.",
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
    image: "/assets/treatments/kids-2-sealants.jpg",
    imageAlt: "Indian pediatric dentist checking young girl teeth for fissure sealants",
  },
  {
    slug: "pediatric-fillings-and-crowns",
    categoryLabel: "Kids & Pediatric Dentistry",
    title: "Pediatric Fillings & Crowns",
    subtitle: "Restoring Little Teeth with Thoughtful Care",
    intro:
      "When a baby tooth is affected by decay or injury, a tooth-colored filling or protective pediatric crown restores comfortable chewing and keeps natural space intact.",
    overview:
      "Healthy baby teeth guide permanent teeth into place and support confident chewing and speech. Depending on the size of decay, your dentist recommends a smooth filling or durable pediatric crown.",
    reassuranceNote:
      "Treatment is carried out gently at a child-calm pace, prioritizing comfort at every moment.",
    whoTitle: "Who May Benefit?",
    who: [
      "Children with early or moderate cavities in baby teeth.",
      "Children with chipped or structurally weakened milk molars.",
      "Kids whose dentist recommends restoring a milk tooth until natural shedding.",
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
    image: "/assets/treatments/kids-3-fillings.jpg",
    imageAlt: "Happy Indian boy smiling with healthy bright teeth in dental chair",
  },
  {
    slug: "baby-tooth-pulp-therapy",
    categoryLabel: "Kids & Pediatric Dentistry",
    title: "Baby Tooth Pulp Therapy (Pulpectomy)",
    subtitle: "Gentle Care for Deeply Affected Baby Teeth",
    intro:
      "Pediatric pulp therapy (pulpectomy) relieves discomfort and saves baby teeth when deep cavities reach the inner nerve tissue.",
    overview:
      "Preserving an infected baby molar prevents swelling, stops toothache, and maintains natural jaw spacing until the permanent tooth is ready to erupt naturally.",
    reassuranceNote:
      "Your child's comfort comes first — we use gentle numbing gels and calm communication before starting.",
    whoTitle: "Who May Benefit?",
    who: [
      "Children with deep cavities approaching the tooth nerve.",
      "Children experiencing lingering sensitivity or chewing pain.",
      "Kids needing milk tooth preservation rather than early extraction.",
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
    image: "/assets/treatments/kids-4-pulpectomy.jpg",
    imageAlt: "Calm Indian child resting comfortably during pediatric care",
  },
  {
    slug: "space-maintainers-growth-guidance",
    categoryLabel: "Kids & Pediatric Dentistry",
    title: "Space Maintainers & Growth Guidance",
    subtitle: "Guiding Healthy Jaw & Permanent Tooth Alignment",
    intro:
      "When a baby tooth is lost early, adjacent teeth can slowly drift inward — a lightweight custom space maintainer keeps room open for the permanent tooth underneath.",
    overview:
      "Monitoring tooth eruption and jaw alignment throughout childhood helps catch crowding trends early, often simplifying or avoiding complex orthodontics later.",
    reassuranceNote:
      "We track growing bites gently across routine check-ups before advising any appliance.",
    whoTitle: "Who May Benefit?",
    who: [
      "Children who lost a baby molar earlier than expected.",
      "Kids whose dentist observes neighboring teeth tilting into gaps.",
      "Children aged 6–12 undergoing active jaw growth assessment.",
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
    image: "/assets/treatments/kids-5-space-maintainer.jpg",
    imageAlt: "Indian orthodontist guiding preteen boy on tooth alignment model",
  },
  {
    slug: "habit-breaking-appliances",
    categoryLabel: "Kids & Pediatric Dentistry",
    title: "Habit-Breaking Appliances",
    subtitle: "Gentle Coaching for Natural Growing Smiles",
    intro:
      "Persistent oral habits like thumb-sucking, tongue-thrusting, or mouth breathing can gradually shape a child's palate and bite — supportive guidance makes stopping easy.",
    overview:
      "Our approach combines encouraging positive habit coaching for parents and children with smooth custom appliances only when extra support helps guide healthy alignment.",
    reassuranceNote:
      "We always prioritize warm encouragement and gentle pacing over stressful interventions.",
    whoTitle: "Who May Benefit?",
    who: [
      "Children with ongoing thumb or finger sucking past age four.",
      "Children showing tongue-thrust habits affecting front tooth spacing.",
      "Kids with early open-bite or narrow-arch changes noticed at check-ups.",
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
    image: "/assets/treatments/kids-6-habit-care.jpg",
    imageAlt: "Smiling Indian child with mother and pediatric dentist",
  },
  {
    slug: "laser-tongue-lip-tie-release",
    categoryLabel: "Kids & Pediatric Dentistry",
    title: "Laser Tongue-Tie & Lip-Tie Release",
    subtitle: "Gentle Assessment & Comfort-Focused Oral Mobility Care",
    intro:
      "Restricted frenum attachments under the tongue or upper lip can sometimes limit comfortable infant feeding or speech clarity — gentle evaluation confirms if care helps.",
    overview:
      "Not every visible attachment needs treatment. Our team carefully evaluates tongue lift, feeding comfort, and speech articulation alongside functional milestones before recommending soft-tissue laser release.",
    reassuranceNote:
      "When indicated, laser release minimizes bleeding, avoids sutures, and allows immediate comfort feeds.",
    whoTitle: "Who May Benefit?",
    who: [
      "Infants experiencing restricted latch or prolonged feeding fatigue.",
      "Toddlers or school-age children with restricted tongue mobility.",
      "Families seeking an honest, unhurried functional evaluation.",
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
    image: "/assets/treatments/kids-7-laser-release.jpg",
    imageAlt: "Indian pediatric dentist gently examining happy toddler held by mother",
  },
  {
    slug: "sedation-special-needs-dentistry",
    categoryLabel: "Kids & Pediatric Dentistry",
    title: "Sedation & Special Needs Dentistry",
    subtitle: "Sensory-Aware Care Tailored Around Your Child",
    intro:
      "Children with dental anxiety, sensory sensitivities, or special healthcare needs thrive when given calm pacing, quiet understanding, and supportive care options.",
    overview:
      "From gentle familiarization visits and sensory-friendly lighting to carefully assessed comfort options when multiple treatments are needed, we plan every detail around your child's ease.",
    reassuranceNote:
      "We encourage parents to share preferences ahead of time so the room and schedule feel welcoming from arrival.",
    whoTitle: "Who May Benefit?",
    who: [
      "Children feeling anxious or fearful after previous experiences.",
      "Neurodiverse children or kids needing sensory accommodations.",
      "Young patients needing calm assistance for extended dental care.",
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
    image: "/assets/treatments/kids-8-sedation.jpg",
    imageAlt: "Joyful Indian child relaxed in calm pastel pediatric suite",
  },
];

export function generateStaticParams() {
  return KIDS_SERVICE_DETAILS.map((service) => ({ slug: service.slug }));
}

async function KidsServiceContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = KIDS_SERVICE_DETAILS.find((item) => item.slug === slug);

  if (!service) notFound();

  return <ServiceDetailView service={service} />;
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
