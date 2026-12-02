import { TSC_MEDIA } from './catalog';

export const COMPANY_INFO = {
  name: 'Trench System Control LLC',
  shortName: 'TSC',
  tagline: 'OSHA-Compliant Aluminum Trench Boxes — Built in Georgia, Shipped Nationwide',
  phoneDisplay: '(678) 332-6381',
  phoneHref: 'tel:+16783326381',
  email: 'sales@shoringusa.com',
  emailHref: 'mailto:sales@shoringusa.com',
  addressLine1: '407 Cedar Creek Rd.',
  addressLine2: 'Winder, GA 30680',
  fullAddress: '407 Cedar Creek Rd., Winder, GA 30680',
  hours: 'Mon–Fri: 9:00 AM – 5:00 PM EST',
  serviceArea: 'Southeastern US Manufacturer • Nationwide Shipping',
  brochureUrl: 'https://www.trenchsystemcontrol.com/s/TSCBrochureuse.pdf',
  oshaGuideUrl: 'https://www.osha.gov/sites/default/files/publications/osha2226.pdf',
  social: {
    instagram: 'https://www.instagram.com/trenchsystemcontrol/',
    facebook: 'https://www.facebook.com/profile.php?id=61571859027184',
    linkedin: 'https://www.linkedin.com/company/trenchsystemcontrol',
  },
};

export const TRUST_METRICS = [
  { value: '20+ YRS', label: 'Shoring Industry Expertise' },
  { value: '100% USA', label: 'Manufactured in Georgia' },
  { value: 'P.E. & OSHA', label: '29 CFR 1926 Subpart P Certified' },
  { value: 'UP TO 12 FT', label: 'Stackable Depth Rating' },
];

export const SERVICES = [
  {
    id: 'custom-aluminum',
    title: 'Custom Designed Aluminum Shoring Products',
    shortTitle: 'Custom Aluminum Shoring',
    badge: 'In-House Engineering',
    summary:
      'When standard panel footprints or spreader clearances do not fit your utility corridor, our Georgia fabrication team engineers custom aluminum collars, panels, and specialty spreaders built to your exact jobsite drawings.',
    bullets: [
      'Custom spreader spans under 12 ft and specialty pipe cutouts',
      'Ultra-lightweight aluminum collars, manhole shields & custom end panels',
      'Fast regional turnaround directly from the manufacturer',
    ],
    image: TSC_MEDIA.customAluminum,
    fallbackImage: TSC_MEDIA.studio4Sided,
  },
  {
    id: 'custom-steel',
    title: 'Custom Designed Steel Shoring Products',
    shortTitle: 'Custom Steel Shoring',
    badge: 'Heavy Civil Grade',
    summary:
      'Need heavy-duty steel trench shields, bedding boxes, or specialty structural excavation enclosures for deep civil infrastructure? We fabricate rugged custom steel shoring products built to withstand brutal jobsite conditions.',
    bullets: [
      'Heavy-wall steel trench boxes, stone/bedding boxes & custom hoppers',
      'High-visibility industrial coatings & reinforced knife-edge bottoms',
      'Built to handle large excavators and severe soil pressures',
    ],
    image: TSC_MEDIA.customSteel,
    fallbackImage: TSC_MEDIA.studioAluminumBox,
  },
  {
    id: 'shoring-repair',
    title: 'Aluminum & Steel Shoring Product Repair',
    shortTitle: 'Shoring Repair & Refurb',
    badge: 'Extend Fleet Life',
    summary:
      'Extend the working life of your existing shoring fleet without paying full replacement cost. Our certified welders inspect, straighten, re-weld, and restore damaged aluminum and steel trench boxes back to safe working order.',
    bullets: [
      'Certified TIG/MIG aluminum & structural steel welding repairs',
      'Socket replacements, spreader rebuilds, pin-hole restoration & panel patching',
      'Fast shop turnaround in Winder, GA to minimize fleet downtime',
    ],
    image: TSC_MEDIA.shopWelder,
    fallbackImage: TSC_MEDIA.studioAccessories,
  },
];

export const INDUSTRIES_SERVED = [
  {
    title: 'Municipalities & Public Works',
    desc: 'Rapid-response water main breaks and sewer tap repairs with equipment a two-person crew can load in a pickup.',
  },
  {
    title: 'Plumbers & Mechanical Contractors',
    desc: 'Protect crews on deep residential and commercial lateral lines without tearing up lawns with heavy steel cranes.',
  },
  {
    title: 'Utility & Telecom Crews',
    desc: 'Navigate tight urban easements, fiber vaults, and gas lines with 4-sided Shorlock protection and 24" pipe clearance.',
  },
  {
    title: 'Underground Civil Contractors',
    desc: 'Stackable aluminum shields up to 12 ft plus custom steel fabrication and in-house repair from one trusted partner.',
  },
];

export const FAQ_ITEMS = [
  {
    category: 'Equipment & Sizing',
    question: 'What sizes of aluminum trench boxes does Trench System Control manufacture?',
    answer:
      "We manufacture five core ultra-lightweight panel sizes: 2' × 5', 2' × 7', 4' × 5', 4' × 7' (our popular S48-84 model), and 4' × 10'. Fixed spreaders range from 20\" to 96\", adjustable spreader assemblies span 20\"–26\" up to 72\"–90\", and we also fabricate custom spreaders under 12 feet.",
  },
  {
    category: 'OSHA & Safety',
    question: 'Are TSC aluminum trench boxes OSHA compliant and engineer certified?',
    answer:
      'Yes. Every TSC aluminum trench box is manufactured in the USA to meet or exceed OSHA 29 CFR 1926 Subpart P excavation safety regulations and comes with Professional Engineer (P.E.) certified tabulated data for trenches up to 12 feet deep.',
  },
  {
    category: 'Equipment & Sizing',
    question: 'Why choose an aluminum trench box over a traditional steel box?',
    answer:
      'Corrugated aluminum trench boxes deliver exceptional structural strength at a fraction of the weight of steel. You can transport a disassembled TSC box in a standard pickup truck bed, assemble it with minimal crew in minutes, and place it with a mini-excavator or rubber-tire backhoe—eliminating expensive flatbed hauling and heavy crane mobilization.',
  },
  {
    category: 'OSHA & Safety',
    question: 'Can I stack TSC aluminum trench boxes for deeper trenches?',
    answer:
      'Yes. Two or more TSC corrugated aluminum panels can be stacked vertically for deeper excavations up to 12 feet deep (subject to soil class and P.E. tabulated data). Panels can also be stood vertically on end or combined with Shorlock End Panels for 4-sided protection.',
  },
  {
    category: 'Equipment & Sizing',
    question: 'How do I choose the right panel size and spreader width for my excavation?',
    answer:
      'Measure your trench depth, required clear inside width (pipe OD + working clearance), soil type (Type A, B, or C), and lifting equipment capacity. Use our interactive Trench Box Configurator & OSHA Depth Helper on this site, or call our Winder, GA team at (678) 332-6381 for free sizing guidance.',
  },
  {
    category: 'Ordering & Shipping',
    question: 'How does the Quote Cart process work, and do you ship outside Georgia?',
    answer:
      'Simply configure your aluminum trench box and add any accessories (Shorlock end panels, 24" support legs, wheel kits, lifting slings, or spare pins) to your Quote Cart, then submit your project details. As the only Southeastern regional manufacturer of underground shoring products, we provide fast turnaround locally in Georgia and ship nationwide across the United States.',
  },
  {
    category: 'Services & Repair',
    question: 'Do you fabricate custom steel boxes or repair damaged trench shields?',
    answer:
      'Yes! Beyond our standard ultra-lightweight aluminum trench boxes, we offer custom-designed aluminum shoring products, custom-designed steel shoring products, and full in-house aluminum and steel shoring repair at our Winder, GA facility.',
  },
];

export interface ClassroomArticle {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  excerpt: string;
  image: string;
  fallbackImage: string;
  sections: { heading: string; body: string }[];
  keyTakeaways: string[];
}

export const CLASSROOM_ARTICLES: ClassroomArticle[] = [
  {
    slug: 'aluminum-trench-box-essential-role',
    title: 'The Essential Role of the Aluminum Trench Box in Modern Excavation Safety',
    date: 'January 16, 2025',
    readTime: '4 min read',
    category: 'Field Engineering',
    excerpt:
      'Why utility contractors, plumbers, and municipalities are replacing heavy steel boxes with P.E.-certified corrugated aluminum shields that deploy in minutes.',
    image: TSC_MEDIA.boxThreeQuarter,
    fallbackImage: TSC_MEDIA.studioAluminumBox,
    sections: [
      {
        heading: 'Speed Saves Lives—and Eliminates Shortcuts',
        body: 'Cave-ins rarely happen because crews do not care about safety; they happen when heavy steel shoring takes too long to haul, rig, and set for a "quick" utility repair. Because TSC corrugated aluminum trench boxes ride in a standard pickup truck bed and set with a mini-excavator, crews deploy compliant protection on every dig—even emergency midnight water-main repairs.',
      },
      {
        heading: 'Engineered Strength Without Crane Overhead',
        body: 'Modern corrugated aluminum extrusion geometry delivers impressive lateral earth-pressure resistance while slashing lifting weights by up to 60–70% compared to comparable steel boxes. That protects both your workers inside the trench and your crew handling panels on the surface.',
      },
      {
        heading: 'Modular Versatility Across Every Utility Job',
        body: 'With interchangeable fixed and adjustable spreaders, 24-inch OSHA-compliant support legs for crossing live conduits, and Shorlock end panels for 4-sided valve vaults, one modular aluminum box system adapts across dozens of jobsite profiles.',
      },
    ],
    keyTakeaways: [
      'A single cubic yard of soil can weigh up to 3,000 lbs—the weight of a compact car.',
      'Pickup-portable aluminum boxes remove transport friction so crews use protection 100% of the time.',
      'Stackable panels + Shorlock end panels handle depths up to 12 ft and 4-sided tie-ins.',
    ],
  },
  {
    slug: 'choose-the-right-equipment',
    title: 'How to Choose the Right Trench Safety Equipment for Your Jobsite',
    date: 'January 15, 2025',
    readTime: '5 min read',
    category: 'Buyer Guide',
    excerpt:
      'A practical 5-point checklist covering trench depth, soil classification, pipe clearance, excavator lifting limits, and transport logistics.',
    image: TSC_MEDIA.truckBed,
    fallbackImage: TSC_MEDIA.studio4Sided,
    sections: [
      {
        heading: '1. Start with Trench Depth & Soil Classification',
        body: 'OSHA requires a protective system for any excavation 5 feet or deeper (unless cut entirely in stable rock), and shallower trenches whenever a Competent Person identifies hazard indicators. Determine whether you are working in Type A, Type B, or Type C soil—and verify depth ratings on the manufacturer\'s P.E. tabulated data.',
      },
      {
        heading: '2. Match Spreader Width to Pipe OD & Working Space',
        body: 'Measure the outside diameter of your pipe or vault plus comfortable working clearance on both sides. If your crew digs different widths week to week, Adjustable Spreader Assemblies (20"–26", 30"–42", 36"–60", 40"–54", or 72"–90") eliminate the need to haul multiple fixed sets.',
      },
      {
        heading: '3. Plan Pipe Clearance & Mobility Ahead of Time',
        body: 'Crossing live utilities? Pair your shield with 24" Adjustable Support Legs so you maintain bottom clearance while remaining OSHA compliant. Running long pipeline stretches? Add a 60" or 72" Wheel Kit Assembly to roll your shield smoothly down the trench.',
      },
    ],
    keyTakeaways: [
      'Always match box weight to the smallest excavator or backhoe your crew regularly dispatches.',
      'Adjustable spreaders deliver the highest ROI for multi-purpose plumbing and utility fleets.',
      'Keep spare spreader pins and a lifting sling dedicated to every box to prevent jobsite delays.',
    ],
  },
  {
    slug: 'the-importance-of-trench-safety',
    title: 'The True Cost of Skipping Trench Protection—and Building a Zero-Incident Culture',
    date: 'January 14, 2025',
    readTime: '4 min read',
    category: 'Safety Culture',
    excerpt:
      'Beyond tragic crew injuries, unshored excavations expose contractors to willful OSHA citations, project shutdowns, and crippling legal liability.',
    image: TSC_MEDIA.facilityTrailer,
    fallbackImage: TSC_MEDIA.heroStudio,
    sections: [
      {
        heading: 'Cave-Ins Happen Without Warning',
        body: 'Trench walls look solid right up until the second they collapse. Vibration from nearby traffic, recent rainfall, previously disturbed backfill, and spoil piles placed too close to the trench edge can trigger an instantaneous collapse faster than any worker can react.',
      },
      {
        heading: 'Protecting Your Crew and Your Company',
        body: 'OSHA enforces excavation standards aggressively under its National Emphasis Program on Trenching and Excavations. Investing once in a P.E.-certified American-made aluminum trench box costs a fraction of a single serious OSHA citation—and guarantees your crew goes home safely every evening.',
      },
    ],
    keyTakeaways: [
      'Never enter an unprotected trench 5 feet or deeper—even "just for a minute."',
      'Keep spoil piles and equipment at least 2 feet back from the trench lip.',
      'Perform daily Competent Person inspections and re-inspect after every rainstorm.',
    ],
  },
  {
    slug: 'understanding-trench-safety',
    title: 'Understanding OSHA 29 CFR 1926 Subpart P Trench Safety Regulations',
    date: 'January 10, 2025',
    readTime: '6 min read',
    category: 'OSHA Compliance',
    excerpt:
      'Plain-English breakdown of the 5-foot rule, 25-foot ladder egress standard, Competent Person duties, and protective system options.',
    image: TSC_MEDIA.stackedBox,
    fallbackImage: TSC_MEDIA.studioAccessories,
    sections: [
      {
        heading: 'The Core Thresholds Every Foreman Must Know',
        body: 'Under OSHA 29 CFR 1926 Subpart P: (1) Safe means of egress—such as a ladder or ramp—must be provided in trenches 4 feet or deeper so workers never travel more than 25 feet laterally. (2) Protective systems (sloping, shoring, or shielding) are mandatory at 5 feet and deeper unless the excavation is entirely in stable rock. (3) Excavations deeper than 20 feet require a Registered Professional Engineer design.',
      },
      {
        heading: 'Sloping vs. Shoring vs. Shielding (Trench Boxes)',
        body: 'Sloping and benching require massive horizontal space—often impossible next to roads, buildings, or parallel utilities. Trench shields (trench boxes) protect workers inside vertical trench walls in tight corridors while minimizing excavation width, backfill volume, and pavement restoration cost.',
      },
      {
        heading: 'Tabulated Data On-Site',
        body: 'OSHA requires the manufacturer\'s P.E.-certified tabulated data to be available at the jobsite during shield construction and use. Always verify your shield configuration, stacking height, and spreader type match the certified chart.',
      },
    ],
    keyTakeaways: [
      '4 ft depth: safe ladder/egress required within 25 ft of lateral travel.',
      '5 ft depth: mandatory protective system (shielding, shoring, or sloping).',
      '2 ft rule: keep spoil piles and tools at least 2 ft back from the excavation edge.',
    ],
  },
];
