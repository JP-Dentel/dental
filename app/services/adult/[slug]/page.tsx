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
      "Supporting lifelong oral wellness through routine dental examinations, ultrasonic scaling, and tailored hygiene plans.",
    overview:
      "Preventive check-ups detect small enamel wear or early gum inflammation long before discomfort begins, preserving strong natural teeth for decades.",
    reassuranceNote:
      "Every appointment includes transparent feedback and gentle home-care advice customized to your daily routine.",
    whoTitle: "Who Can Benefit?",
    whoIntro:
      "Routine preventive visits keep adults, parents, and seniors comfortable and cavity-free year-round.",
    who: [
      "Adults seeking thorough 6-month check-ups and ultrasonic cleaning.",
      "Patients looking for personalized gum care and stain removal.",
      "Families prioritizing preventive dentistry over emergency repairs.",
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
    image: "/assets/treatments/adult-1-preventive.jpg",
    imageAlt: "Smiling Indian woman consulting gently during routine checkup",
  },
  {
    slug: "restorative-dentistry",
    categoryLabel: "Adult & Family Dentistry",
    title: "Restorative Dentistry",
    intro:
      "Repairing decayed, chipped, or worn teeth comfortably with natural shade-matched composite restorations.",
    overview:
      "Conservative restorative dentistry rebuilds damaged tooth structure while preserving maximum healthy enamel, restoring effortless biting and seamless aesthetics.",
    reassuranceNote:
      "Every filling is color-matched carefully to blend invisibly with surrounding natural teeth.",
    whoTitle: "Who Can Benefit?",
    whoIntro:
      "Recommended whenever cavities, minor fractures, or old worn fillings need clean renewal.",
    who: [
      "Patients with early cavities, chipped edges, or tooth sensitivity.",
      "Adults replacing darkened or worn metal fillings cleanly.",
      "Anyone advised to reinforce structurally weakened teeth early.",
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
    image: "/assets/treatments/adult-2-restorative.jpg",
    imageAlt: "Confident Indian man smiling warmly with restored natural teeth",
  },
  {
    slug: "root-canal-treatment",
    categoryLabel: "Adult & Family Dentistry",
    title: "Root Canal Treatment",
    intro:
      "Gentle, precise endodontic therapy that relieves deep toothache calmly and saves your natural tooth.",
    overview:
      "When deep decay or trauma reaches a tooth's inner nerve, modern rotary root canal therapy cleans and seals the canal comfortably under targeted local anaesthesia — avoiding tooth extraction.",
    reassuranceNote:
      "Modern rotary instruments and soothing anaesthesia make root canals calm, quick, and virtually pain-free.",
    whoTitle: "Who May Need This Treatment?",
    whoIntro:
      "Recommended after careful clinical testing and X-ray assessment when pulp inflammation is present.",
    who: [
      "Patients with lingering hot/cold sensitivity or throbbing toothache.",
      "Teeth with deep cavities approaching or involving the inner nerve.",
      "Teeth needing strong foundation before placing a protective ceramic crown.",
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
    image: "/assets/treatments/adult-3-root-canal.jpg",
    imageAlt: "Indian adult patient relaxed while dentist explains root canal care",
  },
  {
    slug: "crowns-and-bridges",
    categoryLabel: "Adult & Family Dentistry",
    title: "Crowns & Bridges",
    intro:
      "Custom shade-matched zirconia and ceramic restorations designed to strengthen weak teeth or bridge missing gaps.",
    overview:
      "Crowns encase weakened or root-canal-treated teeth for lasting chewing protection, while dental bridges span spaces smoothly to restore balanced bite symmetry.",
    reassuranceNote:
      "Every restoration is customized for natural translucency, smooth margins, and effortless bite feel.",
    whoTitle: "Who Can Benefit?",
    whoIntro:
      "Versatile fixed options tailored for cracked teeth, post-root-canal teeth, or missing teeth.",
    who: [
      "Patients protecting teeth after root canal therapy or large fillings.",
      "Individuals with fractured cusps needing structural reinforcement.",
      "Adults seeking fixed, natural-looking replacement for one or more missing teeth.",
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
    image: "/assets/treatments/adult-4-crowns.jpg",
    imageAlt: "Poised Indian woman smiling with natural ceramic crowns",
  },
  {
    slug: "orthodontics-and-aligners",
    categoryLabel: "Adult & Family Dentistry",
    title: "Orthodontics & Aligners",
    intro:
      "Discreet removable clear aligners and modern braces tailored smoothly to straighten crowded smiles and align bites.",
    overview:
      "Orthodontic care gradually moves teeth into healthy alignment, improving both facial harmony and long-term gum cleansability using either clear removable aligners or precision brackets.",
    reassuranceNote:
      "Every plan maps expected tooth movement milestones clearly before starting.",
    whoTitle: "Who Can Benefit?",
    whoIntro:
      "Modern alignment options suit teenagers, working professionals, and adults comfortably.",
    who: [
      "Patients with crowded front teeth, spacing gaps, or rotations.",
      "Teens and adults seeking bite alignment (overbite or crossbite).",
      "Working adults preferring virtually invisible removable aligners.",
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
    image: "/assets/treatments/adult-5-aligners.jpg",
    imageAlt: "Smiling Indian woman holding clear orthodontic aligner",
  },
  {
    slug: "smile-makeover-and-cosmetic-dentistry",
    categoryLabel: "Adult & Family Dentistry",
    title: "Smile Makeover & Cosmetic Dentistry",
    intro:
      "Conservative teeth brightening, gap closure bonding, and custom veneers designed for balanced natural radiance.",
    overview:
      "Cosmetic dentistry harmonizes tooth shade, proportions, and edge symmetry using enamel-conscious methods that look naturally bright without appearing artificial.",
    reassuranceNote:
      "We tailor subtle conservative enhancements around healthy teeth and natural facial features.",
    whoTitle: "Who Can Benefit?",
    whoIntro:
      "Ideal for adults looking to refresh stained, gapped, chipped, or uneven front teeth.",
    who: [
      "Patients wanting safe in-clinic brightening for yellowed enamel.",
      "Individuals seeking quick gap closure or worn-edge reshaping.",
      "Adults preparing for weddings, milestones, or a confident smile refresh.",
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
    image: "/assets/before-after/case1-after.jpg",
    imageAlt: "Bright natural smile after cosmetic brightening and gap closure",
  },
  {
    slug: "dental-implants",
    categoryLabel: "Adult & Family Dentistry",
    title: "Dental Implants",
    intro:
      "Fixed, biocompatible tooth replacements engineered to look, feel, and bite just like natural teeth.",
    overview:
      "Dental implants act as sturdy artificial roots anchoring lifelike ceramic crowns independently without trimming neighboring healthy teeth while supporting natural jawbone density.",
    reassuranceNote:
      "Full clinical and bone health imaging guides every single implant plan safely.",
    whoTitle: "Who May Be Suitable?",
    whoIntro:
      "Suitability is confirmed carefully through bone evaluation and overall health review.",
    who: [
      "Adults seeking a fixed permanent replacement for single or multiple missing teeth.",
      "Patients wanting strong natural chewing force without loose partials.",
      "Individuals wishing to preserve jawbone contour and adjacent teeth.",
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
    image: "/assets/treatments/tooth-replacement.png",
    imageAlt: "Modern dental implant crown restoration preview",
  },
  {
    slug: "dentures-and-removable-prosthodontics",
    categoryLabel: "Adult & Family Dentistry",
    title: "Dentures & Removable Prosthodontics",
    intro:
      "Lightweight, precision-contoured full and partial dentures crafted for comfortable meals, speech, and senior smiles.",
    overview:
      "Modern removable dentures combine natural tooth aesthetics with gentle gum-adapted acrylic or flexible bases so seniors and multi-tooth patients eat and converse comfortably.",
    reassuranceNote:
      "Follow-up comfort checks ensure soft tissue adaptation without sore spots.",
    whoTitle: "Who Can Benefit?",
    whoIntro:
      "Practical, non-surgical tooth replacement options designed for everyday senior comfort.",
    who: [
      "Patients missing several back or front teeth across an arch.",
      "Seniors seeking well-cushioned, stable full upper or lower dentures.",
      "Adults needing comfortable transitional or flexible partial prosthetics.",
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
    image: "/assets/clinic-4.jpg",
    imageAlt: "Sterile modern dental treatment suite for restorative care",
  },
];

export function generateStaticParams() {
  return ADULT_SERVICES.map((service) => ({ slug: service.slug }));
}

async function AdultServiceContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = ADULT_SERVICES.find((item) => item.slug === slug);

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
