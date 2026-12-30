
import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CLINIC_INFO } from "../../../data/clinic";
import ServiceDetailView, {
  ServiceDetailFallback,
  type RelatedServiceLink,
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
    homeCareTip:
      "Brush gently twice daily with a soft-bristled brush and fluoride toothpaste, clean between teeth daily, and rinse with water after tea, coffee, or snacks.",
    faqs: [
      {
        q: "How often should adults visit for a dental check-up and cleaning?",
        a: "Most adults benefit from a check-up and professional scaling every 6 months. If you have gum bleeding, diabetes, or heavy tartar buildup, your dentist may recommend shorter intervals.",
      },
      {
        q: "Does ultrasonic teeth cleaning loosen teeth or damage enamel?",
        a: "No. Ultrasonic scaling gently vibrates away hardened plaque and tartar without scratching enamel. Teeth only feel slightly different briefly because thick tartar around the gums has been removed.",
      },
      {
        q: "Can bleeding gums be reversed with early preventive care?",
        a: "Yes. Early gum inflammation (gingivitis) typically heals well after professional scaling combined with gentle daily brushing and interdental cleaning.",
      },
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
    homeCareTip:
      "Avoid biting directly onto ice, hard nuts, or bottle caps, and let your dentist know promptly if a filling ever feels high when you chew.",
    faqs: [
      {
        q: "How long does a tooth-coloured composite filling take?",
        a: "Most routine fillings are completed comfortably in a single visit of about 25 to 45 minutes, depending on the cavity size and position.",
      },
      {
        q: "Is getting a cavity filled painful?",
        a: "No. Small surface fillings often need little or no numbing, and for deeper cavities gentle local anaesthesia keeps you completely comfortable.",
      },
      {
        q: "How soon can I eat after a composite filling?",
        a: "Composite fillings harden immediately under a curing light, so you can eat soft foods soon after — just wait until any local numbness wears off before chewing hot or firm meals.",
      },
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
    homeCareTip:
      "Avoid chewing hard or sticky foods on a root-canal-treated tooth until your final protective crown or permanent filling is placed.",
    faqs: [
      {
        q: "Is root canal treatment painful?",
        a: "With effective local anaesthesia and modern rotary instruments, root canal treatment feels similar to getting a routine filling — the procedure is designed to relieve your toothache, not cause it.",
      },
      {
        q: "How many appointments does a root canal usually take?",
        a: "Many uncomplicated root canals are completed in 1 to 2 calm visits. Teeth with deeper infection or complex canals may take an extra short review visit to ensure complete healing.",
      },
      {
        q: "Do I always need a dental crown after a root canal?",
        a: "Back molars and heavily decayed teeth usually need a protective crown so they do not fracture under chewing pressure. Your dentist will advise the safest restoration for your exact tooth.",
      },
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
    homeCareTip:
      "Brush carefully along the gumline around crowns and use floss threaders or interdental brushes daily under bridges to keep supporting gums healthy.",
    faqs: [
      {
        q: "What is the difference between zirconia and ceramic crowns?",
        a: "Zirconia crowns offer exceptional strength for back chewing teeth with metal-free aesthetics, while layered ceramic crowns provide lifelike translucency ideal for visible front teeth.",
      },
      {
        q: "How long do crowns and bridges typically last?",
        a: "With good brushing, gum care, and routine 6-month check-ups, well-fitted crowns and bridges commonly last 10 to 15 years or longer.",
      },
      {
        q: "Will a crown look noticeably different from my natural teeth?",
        a: "No. We match the tooth shade, contour, and bite carefully so your crown or bridge blends naturally when you speak and smile.",
      },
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
    homeCareTip:
      "Rinse clear aligners with cool water before reinserting after meals, brush before putting trays back in, and wear your retainers faithfully once alignment finishes.",
    faqs: [
      {
        q: "Should I choose clear aligners or fixed braces?",
        a: "Clear aligners are removable and discreet for mild-to-moderate crowding or spacing when worn 20–22 hours daily, while fixed braces work continuously and are often preferred for complex bite movements.",
      },
      {
        q: "Are adults too old for braces or clear aligners?",
        a: "Not at all. Healthy teeth can move safely at almost any adult age as long as gums and supporting bone are healthy.",
      },
      {
        q: "How long does orthodontic treatment usually take?",
        a: "Minor alignment may take 6 to 12 months, whereas full bite correction typically takes 12 to 24 months depending on tooth movement and consistency.",
      },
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
    homeCareTip:
      "Limit dark coffee, strong tea, and tobacco for 48 hours after professional whitening, and use a gentle non-abrasive toothpaste to preserve polish.",
    faqs: [
      {
        q: "Is professional teeth whitening safe for enamel?",
        a: "Yes. Supervised in-clinic whitening uses controlled, enamel-safe gels after checking for cavities or gum sensitivity, avoiding the harsh abrasion of DIY whitening scrubs.",
      },
      {
        q: "What is the difference between composite bonding and veneers?",
        a: "Composite bonding shapes tooth-coloured resin directly in one conservative visit for small chips or gaps, while porcelain veneers are custom-crafted shells offering higher stain resistance and durability.",
      },
      {
        q: "How soon before a wedding or event should I plan a smile makeover?",
        a: "Book a consultation at least 3 to 6 weeks ahead for whitening or bonding, and 2 to 3 months earlier if alignment or custom veneers are involved.",
      },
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
    homeCareTip:
      "Brush twice daily around your implant crown just like a natural tooth, clean the gum collar with floss or an interdental brush, and keep regular 6-month check-ups.",
    faqs: [
      {
        q: "Is dental implant placement painful?",
        a: "Implant placement is performed under gentle local anaesthesia so you feel pressure rather than sharp pain. Mild soreness afterward typically settles within a few days with standard aftercare.",
      },
      {
        q: "How long does the complete dental implant process take?",
        a: "After gentle placement, the jawbone typically bonds with the titanium implant over 3 to 4 months before the custom ceramic crown is attached for full chewing strength.",
      },
      {
        q: "Can diabetic patients or seniors get dental implants?",
        a: "Often yes, provided blood sugar and gum health are well controlled. We evaluate your medical history, gum condition, and bone support thoroughly before confirming suitability.",
      },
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
    homeCareTip:
      "Remove and brush dentures daily using a soft denture brush and mild cleanser (never hot boiling water), and soak them overnight to let your gums rest comfortably.",
    faqs: [
      {
        q: "How long does it take to get used to new dentures?",
        a: "Most patients adjust to speaking and chewing within 2 to 4 weeks. Starting with softer foods cut into small pieces and attending short adjustment checks makes the transition smooth.",
      },
      {
        q: "Should dentures be worn while sleeping?",
        a: "Removing dentures at night gives your gums healthy rest, reduces tissue irritation, and keeps your denture clean and fresh.",
      },
      {
        q: "What if my dentures feel loose or create a sore spot?",
        a: "Never try to file dentures at home — visit our Paramathi Velur clinic for a quick, gentle adjustment or reline so they sit comfortably without rubbing.",
      },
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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = ADULT_SERVICES.find((item) => item.slug === slug);

  if (!service) {
    return {
      title: `Adult Dental Services | ${CLINIC_INFO.name}`,
    };
  }

  const title = `${service.title} in ${CLINIC_INFO.city}, ${CLINIC_INFO.district} | ${CLINIC_INFO.name}`;
  const description = `${service.intro} Gentle, modern adult dental care at ${CLINIC_INFO.name}, ${CLINIC_INFO.address}. Book a calm consultation today.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/services/adult/${service.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/services/adult/${service.slug}`,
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

function getRelatedAdultServices(currentSlug: string): RelatedServiceLink[] {
  const idx = ADULT_SERVICES.findIndex((item) => item.slug === currentSlug);
  const others = ADULT_SERVICES.filter((item) => item.slug !== currentSlug);
  const rotated =
    idx >= 0 ? [...others.slice(idx), ...others.slice(0, idx)] : others;

  return rotated.slice(0, 3).map((item) => ({
    title: item.title,
    href: `/services/adult/${item.slug}`,
    summary: item.intro,
  }));
}

async function AdultServiceContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const service = ADULT_SERVICES.find((item) => item.slug === slug);

  if (!service) notFound();

  return (
    <ServiceDetailView
      service={service}
      relatedServices={getRelatedAdultServices(service.slug)}
    />
  );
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
