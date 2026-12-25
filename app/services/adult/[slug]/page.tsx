
import { Suspense } from "react";
import { notFound } from "next/navigation";
import ServiceDetailView, {
  ServiceDetailFallback,
  type ServiceDetailData,
} from "../../ServiceDetailView";

interface AdultServiceEntry extends ServiceDetailData {
  slug: string;
}

const ADULT_SERVICES: AdultServiceEntry[] = [
  {
    slug: "general-and-preventive-dentistry",
    categoryLabel: "Adult & Family Dentistry",
    title: "General & Preventive Dentistry",
    intro:
      "Supporting lifelong oral health through routine examinations, professional cleaning and personalised home-care advice.",
    overview:
      "Regular check-ups help detect tooth decay, gum disease and tooth wear early, often before they cause discomfort.",
    reassuranceNote:
      "Your dentist will advise how often to return, based on your oral health and risk.",
    whoTitle: "Who Can Benefit?",
    whoIntro:
      "Preventive visits are useful for adults and seniors alike.",
    who: [
      "Adults needing routine check-ups and professional cleaning",
      "People with bleeding gums, tartar or tooth stains",
      "People with a higher risk of decay or gum disease",
    ],
    steps: [
      {
        title: "Comprehensive Exam",
        detail:
          "Reviewing dental history and examining teeth, gums, and existing fillings comfortably.",
      },
      {
        title: "Ultrasonic Cleaning",
        detail:
          "Gentle scaling and polishing to lift plaque, tartar, and everyday surface stains.",
      },
      {
        title: "Preventive Care Plan",
        detail:
          "Clear guidance on brushing tools, flossing, and timely follow-up intervals.",
      },
    ],
    benefits: [
      "Keeps gums healthy and prevents bad breath and tartar buildup.",
      "Detects early hairline cracks or cavities conservatively.",
      "Supports bright, clean natural enamel.",
      "Predictable, stress-free preventive maintenance.",
    ],
    image: "/assets/treatments/adult-1-preventive.webp",
    imageAlt:
      "Smiling Indian woman consulting gently during routine checkup",
  },
  {
    slug: "restorative-dentistry",
    categoryLabel: "Adult & Family Dentistry",
    title: "Restorative Dentistry",
    intro:
      "Repairing decayed, chipped or worn teeth with tooth-coloured restorations.",
    overview:
      "Restorative care rebuilds damaged tooth structure while preserving as much healthy tooth as possible.",
    reassuranceNote:
      "Fillings are shade-matched to blend closely with your natural teeth.",
    whoTitle: "Who Can Benefit?",
    whoIntro:
      "Recommended when cavities, fractures or failing fillings need repair.",
    who: [
      "People with cavities or chipped edges",
      "People with worn, broken or leaking fillings",
      "People with weakened or sensitive teeth, after assessment",
    ],
    steps: [
      {
        title: "Tooth Evaluation",
        detail:
          "Inspecting depth of decay or fracture and checking surrounding enamel.",
      },
      {
        title: "Shade & Option Review",
        detail:
          "Matching exact natural enamel shade and walking through the repair plan.",
      },
      {
        title: "Precision Restoration",
        detail:
          "Layering durable tooth-colored resin and polishing cleanly for natural bite.",
      },
    ],
    benefits: [
      "Blends seamlessly with surrounding natural tooth enamel.",
      "Minimally invasive — preserves healthy tooth walls.",
      "Typically completed comfortably in a single appointment.",
      "Restores smooth chewing and sensitivity relief.",
    ],
    image: "/assets/treatments/adult-2-restorative.webp",
    imageAlt:
      "Confident Indian man smiling warmly with restored natural teeth",
  },
  {
    slug: "root-canal-treatment",
    categoryLabel: "Adult & Family Dentistry",
    title: "Root Canal Treatment",
    intro:
      "Treatment for infected or irreversibly inflamed pulp that helps save your natural tooth.",
    overview:
      "When deep decay or injury damages the pulp (nerve), root canal treatment cleans, disinfects and seals the root canals under local anaesthesia.",
    reassuranceNote:
      "Some soreness after treatment is normal. Many treated teeth also need a crown or other restoration for protection.",
    whoTitle: "Who May Need This Treatment?",
    whoIntro:
      "It is advised after clinical tests and X-ray assessment.",
    who: [
      "Lingering sensitivity to hot or cold, or throbbing toothache",
      "Swelling or infection arising from a tooth",
      "Pulp damaged by deep decay, a crack or injury",
    ],
    steps: [
      {
        title: "Digital Diagnosis",
        detail:
          "Careful tooth testing and low-dose digital imaging to map root canals accurately.",
      },
      {
        title: "Comfortable Cleaning",
        detail:
          "Removing inflamed nerve tissue and disinfecting canals cleanly with rotary files.",
      },
      {
        title: "Sealing & Crown Shield",
        detail:
          "Biocompatible sealing followed by a custom protective crown for long-term strength.",
      },
    ],
    benefits: [
      "Stops severe toothache calmly while keeping your own natural tooth.",
      "Prevents surrounding teeth from shifting after extraction.",
      "High precision rotary endodontics completed in 1–2 visits.",
      "Full chewing strength restored once crowned.",
    ],
    image: "/assets/treatments/adult-3-root-canal.webp",
    imageAlt:
      "Indian adult patient relaxed while dentist explains root canal care",
  },
  {
    slug: "crowns-and-bridges",
    categoryLabel: "Adult & Family Dentistry",
    title: "Crowns & Bridges",
    intro:
      "Custom restorations to protect weak teeth or replace missing ones.",
    overview:
      "A crown covers a damaged tooth to restore its strength and shape. A bridge replaces missing teeth, and a conventional bridge usually requires reshaping the supporting teeth.",
    reassuranceNote:
      "Materials such as zirconia or ceramic are chosen according to the position of the tooth and your bite.",
    whoTitle: "Who Can Benefit?",
    whoIntro:
      "Fixed options for damaged or missing teeth.",
    who: [
      "People with root-treated or heavily filled teeth",
      "People with cracked or fractured teeth",
      "Adults missing one or more teeth, with suitable supporting teeth",
    ],
    steps: [
      {
        title: "Assessment & Shade Check",
        detail:
          "Evaluating tooth support and selecting ceramic shades matching your smile.",
      },
      {
        title: "Precision Impressions",
        detail:
          "Shaping gently and capturing exact bite impressions for custom fabrication.",
      },
      {
        title: "Custom Bonding",
        detail:
          "Checking fit, comfort, and bite balance carefully before permanent cementation.",
      },
    ],
    benefits: [
      "Metal-free zirconia and ceramic clarity with natural lustre.",
      "Shields root-canal teeth from future vertical cracks.",
      "Restores confident chewing and clear speech.",
      "Fixed comfort that stays cleanly in place.",
    ],
    image: "/assets/treatments/adult-4-crowns.webp",
    imageAlt:
      "Poised Indian woman smiling with natural ceramic crowns",
  },
  {
    slug: "orthodontics-and-aligners",
    categoryLabel: "Adult & Family Dentistry",
    title: "Orthodontics & Aligners",
    intro:
      "Braces and clear aligners to improve crowding, spacing and bite.",
    overview:
      "Orthodontic treatment gradually moves teeth into better positions, which can improve function, appearance and ease of cleaning.",
    reassuranceNote:
      "Aligners must be worn as advised, usually 20 to 22 hours a day. Retainers are needed after treatment to hold the result.",
    whoTitle: "Who Can Benefit?",
    whoIntro:
      "Suitability for braces or aligners depends on your case.",
    who: [
      "Teens and adults with crowded, spaced or rotated teeth",
      "People with bite problems such as overbite or crossbite",
      "Suitable cases preferring discreet, removable aligners",
    ],
    steps: [
      {
        title: "Smile & Bite Evaluation",
        detail:
          "Assessing crowding, jaw alignment, and facial smile balance.",
      },
      {
        title: "Customized Alignment Plan",
        detail:
          "Choosing between discreet clear aligners or braces with realistic timelines.",
      },
      {
        title: "Steady Progress Checks",
        detail:
          "Periodic comfortable adjustments and retainers to lock in straight smiles.",
      },
    ],
    benefits: [
      "Virtually invisible aligner options removable for meals and brushing.",
      "Corrects both smile aesthetics and functional bite wear.",
      "Makes crowded teeth much easier to keep cavity-free.",
      "Planned gently around adult and teen schedules.",
    ],
    image: "/assets/treatments/adult-5-aligners.webp",
    imageAlt:
      "Smiling Indian woman holding clear orthodontic aligner",
  },
  {
    slug: "smile-makeover-and-cosmetic-dentistry",
    categoryLabel: "Adult & Family Dentistry",
    title: "Smile Makeover & Cosmetic Dentistry",
    intro:
      "Teeth whitening, bonding and veneers planned around your smile.",
    overview:
      "Cosmetic treatment can improve tooth shade, shape and proportion. An oral health check comes first.",
    reassuranceNote:
      "Whitening may cause temporary sensitivity and does not change the colour of crowns or fillings. Veneers may require permanent removal of some enamel.",
    whoTitle: "Who Can Benefit?",
    whoIntro:
      "For adults wishing to improve the appearance of their front teeth.",
    who: [
      "People with stained or discoloured teeth",
      "People with small gaps, chips or uneven edges",
      "Adults preparing for weddings or other special occasions",
    ],
    steps: [
      {
        title: "Aesthetic Consultation",
        detail:
          "Discussing your smile preferences and checking enamel and gum readiness.",
      },
      {
        title: "Shade & Shape Design",
        detail:
          "Reviewing conservative bonding, whitening, or veneer combinations.",
      },
      {
        title: "Refined Smile Finish",
        detail:
          "Completing gentle brightening or artistic composite shaping smoothly.",
      },
    ],
    benefits: [
      "Natural-looking brightness tailored to complement your complexion.",
      "Conservative composite options often complete in a single visit.",
      "Preserves natural enamel health as priority.",
      "Boosts everyday confidence effortlessly.",
    ],
    image: "/assets/treatments/adult-6-smile-makeover.webp",
    imageAlt:
      "Dentist performing cosmetic smile makeover treatment at JP Dental Care",
  },
  {
    slug: "dental-implants",
    categoryLabel: "Adult & Family Dentistry",
    title: "Dental Implants",
    intro:
      "Artificial roots that support crowns, bridges or dentures to replace missing teeth.",
    overview:
      "An implant is placed in the jawbone and allowed to heal before or while it supports a replacement tooth. It does not require trimming the neighbouring teeth and helps limit bone loss.",
    reassuranceNote:
      "Implants need good daily cleaning and regular reviews.",
    whoTitle: "Who May Be Suitable?",
    whoIntro:
      "Suitability is confirmed by assessing bone, gums and general health, including smoking.",
    who: [
      "Adults with one or more missing teeth",
      "People wanting better support for a loose denture",
      "Adults whose jaw growth is complete, with healthy gums",
    ],
    steps: [
      {
        title: "Implant Evaluation",
        detail:
          "Reviewing bone density, gum health, and restoration goals clearly.",
      },
      {
        title: "Precision Placement Plan",
        detail:
          "Mapping ideal positioning gently for stable long-term integration.",
      },
      {
        title: "Healing & Final Crown",
        detail:
          "Monitoring peaceful bone healing before fitting your custom ceramic tooth.",
      },
    ],
    benefits: [
      "Leaves neighboring healthy teeth completely untouched.",
      "Feels fixed, stable, and indistinguishable during meals.",
      "Helps prevent gradual jawbone shrinkage at missing sites.",
      "Built for long-term durability with standard brushing care.",
    ],
    image: "/assets/treatments/tooth-replacement.webp",
    imageAlt:
      "Modern dental implant crown restoration preview",
  },
  {
    slug: "dentures-and-removable-prosthodontics",
    categoryLabel: "Adult & Family Dentistry",
    title: "Dentures & Removable Prosthodontics",
    intro:
      "Full and partial dentures to support chewing, speech and appearance.",
    overview:
      "Removable dentures replace several or all missing teeth, using acrylic, metal or flexible bases as suited to your mouth.",
    reassuranceNote:
      "An adjustment period is normal. Follow-up visits help correct sore spots and improve fit.",
    whoTitle: "Who Can Benefit?",
    whoIntro:
      "A non-surgical option for replacing missing teeth.",
    who: [
      "People missing several teeth",
      "People missing all upper or lower teeth",
      "Patients needing a temporary replacement during other treatment",
    ],
    steps: [
      {
        title: "Arch & Tissue Exam",
        detail:
          "Inspecting gum contours and reviewing daily comfort priorities.",
      },
      {
        title: "Custom Impressions",
        detail:
          "Taking accurate bite records and natural tooth shade measurements.",
      },
      {
        title: "Fitting & Adjustments",
        detail:
          "Fine-tuning bite balance and follow-up comfort adjustments calmly.",
      },
    ],
    benefits: [
      "Restores clear speech and comfortable everyday dining.",
      "Lightweight, smooth-edged bases shaped for gentle gum support.",
      "Natural-shade teeth arranged for balanced facial fullness.",
      "Easy daily cleaning and supportive follow-up care.",
    ],
    image: "/assets/treatments/adult-8-dentures.webp",
    imageAlt:
      "Smiling senior patient holding dentures at JP Dental Care",
  },
];

export function generateStaticParams() {
  return ADULT_SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

async function AdultServiceContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const service = ADULT_SERVICES.find(
    (item) => item.slug === slug
  );

  if (!service) notFound();

  return <ServiceDetailView service={service} />;
}

export default function AdultServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ServiceDetailFallback />}>
      <AdultServiceContent params={params} />
    </Suspense>
  );
}
