export interface ProductVariantGroup {
  name: string;
  options: string[];
  helperText?: string;
}

export interface Product {
  slug: string;
  sku: string;
  name: string;
  shortName: string;
  category: 'trench-boxes' | 'spreaders' | 'accessories';
  categoryLabel: string;
  badge?: string;
  tagline: string;
  description: string;
  highlights: string[];
  image: string;
  fallbackImage: string;
  gallery: string[];
  compatibleWith: string[];
  variants?: ProductVariantGroup[];
  specs: { label: string; value: string }[];
  safetyNotes: string[];
  applications: string[];
  featured?: boolean;
}

const BASE = import.meta.env.BASE_URL;
export const assetPath = (p: string) => `${BASE}${p.replace(/^\/+/, '')}`;

export const TSC_MEDIA = {
  heroStudio: assetPath('images/hero-trench-box.jpg'),
  studioAluminumBox: assetPath('images/studio-aluminum-box.jpg'),
  studio4Sided: assetPath('images/studio-4sided-shorlock.jpg'),
  studioAccessories: assetPath('images/studio-accessories-kit.jpg'),
  realHeroBox: assetPath('images/tsc/real-hero-box.jpg'),
  truckBed: assetPath('images/tsc/truck-bed.jpg'),
  boxFront: assetPath('images/tsc/box-front.jpg'),
  boxBack: assetPath('images/tsc/box-back.jpg'),
  boxThreeQuarter: assetPath('images/tsc/box-3quarter.jpg'),
  brochurePreview: assetPath('images/tsc/brochure-preview.jpg'),
  facilityTrailer: assetPath('images/tsc/facility-trailer.jpg'),
  stackedBox: assetPath('images/tsc/stacked-box.jpg'),
  customAluminum: assetPath('images/tsc/custom-aluminum.jpg'),
  customSteel: assetPath('images/tsc/custom-steel.jpg'),
  shopWelder: assetPath('images/tsc/shop-welder.jpg'),
  shorlockPanel: assetPath('images/tsc/shorlock-panel.jpg'),
  supportLegs: assetPath('images/tsc/support-legs.jpg'),
  liftingSling: assetPath('images/tsc/lifting-sling.jpg'),
  spreaderPin: assetPath('images/tsc/spreader-pin.jpg'),
  wheelKit: assetPath('images/tsc/wheel-kit.jpg'),
  spreaders: assetPath('images/tsc/spreaders.jpg'),
  adjustableSpreader: assetPath('images/tsc/adjustable-spreader.jpg'),
};

export const PANEL_SIZE_SPECS = [
  {
    size: "2' × 5'",
    code: 'TSC-2460',
    height: '2 ft (24")',
    length: '5 ft (60")',
    approxPanelWeight: 'Ultra-Light / 1-Person Carry',
    transport: 'Pickup Truck Bed',
    depthRating: 'Up to 12 ft (Stackable)',
    bestFor: 'Tight utility repairs, plumbers, residential water/sewer taps',
  },
  {
    size: "2' × 7'",
    code: 'TSC-2484',
    height: '2 ft (24")',
    length: '7 ft (84")',
    approxPanelWeight: 'Lightweight / 1–2 Crew',
    transport: 'Pickup Bed or Utility Trailer',
    depthRating: 'Up to 12 ft (Stackable)',
    bestFor: 'Stacking extensions, shallow valve replacements, narrow alleys',
  },
  {
    size: "4' × 5'",
    code: 'TSC-4860',
    height: '4 ft (48")',
    length: '5 ft (60")',
    approxPanelWeight: 'Lightweight / Mini-Excavator',
    transport: 'Standard Pickup Bed',
    depthRating: 'Up to 12 ft (Stackable)',
    bestFor: 'Spot repairs, municipal service drops, rapid emergency digs',
  },
  {
    size: "4' × 7'",
    code: 'TSC-4884 (S48-84)',
    height: '4 ft (48")',
    length: '7 ft (84")',
    approxPanelWeight: 'High Strength-to-Weight',
    transport: 'Pickup Bed / Small Trailer',
    depthRating: 'Up to 12 ft (Stackable)',
    bestFor: 'Most popular all-around municipal & utility contractor shield',
  },
  {
    size: "4' × 10'",
    code: 'TSC-48120',
    height: '4 ft (48")',
    length: '10 ft (120")',
    approxPanelWeight: 'Backhoe / Compact Excavator',
    transport: 'Utility Trailer',
    depthRating: 'Up to 12 ft (Stackable)',
    bestFor: 'Mainline pipeline runs, storm drains, commercial conduit trenches',
  },
];

export const FIXED_SPREADER_OPTIONS = [
  '20" Fixed',
  '24" Fixed',
  '30" Fixed',
  '42" Fixed',
  '54" Fixed',
  '72" Fixed',
  '84" Fixed',
  '96" Fixed',
];

export const ADJUSTABLE_SPREADER_OPTIONS = [
  '20"–26" Adjustable (ASA)',
  '30"–42" Adjustable (ASA)',
  '36"–60" Adjustable (ASA)',
  '40"–54" Adjustable (ASA)',
  '72"–90" Adjustable (ASA)',
];

export const PRODUCTS: Product[] = [
  {
    slug: 'aluminum-trench-boxes',
    sku: 'TSC-ALB-PRO',
    name: "TSC's Ultra-Lightweight Aluminum Trench Boxes",
    shortName: 'Ultra-Light Aluminum Trench Box',
    category: 'trench-boxes',
    categoryLabel: 'Aluminum Trench Boxes',
    badge: 'Flagship • P.E. Certified',
    tagline: 'Rapidly Deployable. Incredibly Light. Impressively Strong.',
    description:
      'Proudly manufactured in the USA with over 20 years of underground shoring expertise. Built from heavy-duty corrugated aluminum panels, TSC trench boxes are guaranteed OSHA-compliant and Professional Engineer (P.E.) certified for trenches up to 12 feet deep. Transport disassembled in a standard pickup bed, assemble in minutes, and deploy with a mini-excavator or rubber-tire backhoe.',
    highlights: [
      'OSHA 29 CFR 1926 Subpart P compliant & P.E. certified tabulated data',
      'Corrugated aluminum walls deliver superior strength at a fraction of steel weight',
      'Fits inside a standard pickup truck bed — no flatbed or crane required',
      'Stackable two or more high, or stand vertically on end for spot excavations',
      'Compatible with Shorlock End Panels for complete 4-sided trench protection',
      'Manufactured in Winder, Georgia — shipping nationwide',
    ],
    image: TSC_MEDIA.boxFront,
    fallbackImage: TSC_MEDIA.studioAluminumBox,
    gallery: [
      TSC_MEDIA.boxFront,
      TSC_MEDIA.boxThreeQuarter,
      TSC_MEDIA.truckBed,
      TSC_MEDIA.boxBack,
      TSC_MEDIA.realHeroBox,
    ],
    compatibleWith: [
      'Shorlock End Panel',
      'Fixed & Adjustable Spreaders',
      '24" Support Legs',
      'Wheel Kit Assembly',
      'Lifting Sling',
    ],
    variants: [
      {
        name: 'Panel Size',
        options: ["2' × 5'", "2' × 7'", "4' × 5'", "4' × 7'", "4' × 10'"],
        helperText: 'All panels can be stacked vertically for deeper trenches up to 12 ft.',
      },
      {
        name: 'Spreader Assembly',
        options: [
          ...FIXED_SPREADER_OPTIONS,
          ...ADJUSTABLE_SPREADER_OPTIONS,
          "Custom (< 12')",
          'No Spreaders (Panels Only)',
        ],
        helperText: 'Select trench width or choose adjustable spreaders for multi-job versatility.',
      },
    ],
    specs: [
      { label: 'Material', value: 'Structural Corrugated Aluminum' },
      { label: 'Certification', value: 'OSHA Compliant & P.E. Certified' },
      { label: 'Max Rated Depth', value: 'Up to 12 ft (Single or Stacked)' },
      { label: 'Panel Heights', value: '2 ft & 4 ft' },
      { label: 'Panel Lengths', value: '5 ft, 7 ft, & 10 ft' },
      { label: 'Spreader Range', value: '20" to 96" Fixed / 20"–90" Adjustable / Custom < 12\'' },
      { label: 'Origin', value: 'Made in USA (Winder, GA)' },
      { label: 'Handling', value: 'Pickup Bed Transport • Mini-Excavator or Crew Assembly' },
    ],
    safetyNotes: [
      'Meets or exceeds OSHA 29 CFR 1926 Subpart P protective system requirements for excavations 5 ft and deeper.',
      'Always verify soil classification (Type A, B, or C) with a Competent Person and consult P.E. tabulated data before deployment.',
      'Pair with TSC 24" Support Legs to stay compliant with OSHA\'s maximum 24-inch bottom clearance rule.',
    ],
    applications: [
      'Municipal water & sewer main repairs',
      'Residential & commercial plumbing excavations',
      'Telecom, fiber, gas, and electrical utility vaults',
      'Tight urban streets and backyard access jobsites',
    ],
    featured: true,
  },
  {
    slug: 'shorlock-end-panel',
    sku: 'TSC-SHL-END',
    name: 'Aluminum Trench Box Adjustable Shorlock End Panel',
    shortName: 'Shorlock End Panel',
    category: 'accessories',
    categoryLabel: '4-Sided Protection',
    badge: '4-Sided System',
    tagline: 'Convert any TSC trench box into a complete 4-sided protective enclosure.',
    description:
      'Durable, ultra-lightweight aluminum end protection engineered with an integrated locking mechanism for rapid assembly and rigid structural stability. Ideal for manhole excavations, valve pits, and unstable Type C soils requiring protection on all four walls.',
    highlights: [
      'Locks securely into TSC aluminum trench box sidewalls in minutes',
      'Creates full 360-degree / 4-sided excavation protection',
      'Lightweight corrugated aluminum matches panel strength without heavy crane lifts',
      'Adjustable fit accommodates multiple trench widths cleanly',
    ],
    image: TSC_MEDIA.studio4Sided,
    fallbackImage: TSC_MEDIA.shorlockPanel,
    gallery: [TSC_MEDIA.studio4Sided, TSC_MEDIA.shorlockPanel, TSC_MEDIA.stackedBox],
    compatibleWith: ['All TSC Ultra-Light Aluminum Trench Boxes'],
    variants: [
      {
        name: 'Configuration',
        options: ['Single End Panel (3-Sided)', 'Pair of End Panels (Full 4-Sided)'],
      },
    ],
    specs: [
      { label: 'Material', value: 'High-Strength Aluminum' },
      { label: 'Locking Mechanism', value: 'Integrated Shorlock Quick-Lock' },
      { label: 'Compatibility', value: 'All TSC Aluminum Trench Boxes' },
      { label: 'Protection Type', value: '3-Sided or 4-Sided Box Enclosure' },
    ],
    safetyNotes: [
      'Essential when excavating intersecting utility lines, manholes, or unstable soils where end-wall sloughing poses a hazard.',
    ],
    applications: [
      'Manhole & catch basin installations',
      'Street-intersection utility tie-ins',
      'Valve & meter vault replacements',
    ],
    featured: true,
  },
  {
    slug: 'adjustable-spreader-assembly',
    sku: 'TSC-ASA-SET',
    name: 'Aluminum Trench Box Adjustable Spreader Assembly',
    shortName: 'Adjustable Spreader Assembly',
    category: 'spreaders',
    categoryLabel: 'Spreaders',
    badge: 'Most Versatile',
    tagline: 'One spreader set adapts across multiple trench widths on the fly.',
    description:
      'Quick-adjustment telescoping aluminum spreader assemblies built for contractors who encounter varying trench widths across jobsites. Pin-and-lock adjustment eliminates carrying multiple fixed spreader sets in your truck.',
    highlights: [
      'Fast pin-lock telescoping width adjustment in the field',
      'Five versatile range spans from 20" up to 90" wide',
      'Corrosion-resistant structural aluminum alloy construction',
      'Direct fit for all TSC Ultra-Light Aluminum Trench Box panels',
    ],
    image: TSC_MEDIA.adjustableSpreader,
    fallbackImage: TSC_MEDIA.studioAccessories,
    gallery: [TSC_MEDIA.adjustableSpreader, TSC_MEDIA.spreaders],
    compatibleWith: ['All TSC Aluminum Trench Boxes', 'TSC Spreader Pins'],
    variants: [
      {
        name: 'Adjustment Range',
        options: [
          '20" to 26"',
          '30" to 42"',
          '36" to 60"',
          '40" to 54"',
          '72" to 90"',
        ],
      },
    ],
    specs: [
      { label: 'Available Ranges', value: '20–26", 30–42", 36–60", 40–54", 72–90"' },
      { label: 'Material', value: 'Structural Aluminum Alloy' },
      { label: 'Locking', value: 'Heavy-Duty Pin & Keeper' },
      { label: 'Sold As', value: 'Complete Spreader Assembly Set (4 Spreaders)' },
    ],
    safetyNotes: [
      'Always verify all spreader pins and keepers are fully seated before lowering the box into an excavation.',
    ],
    applications: [
      'Contractors working varied pipe diameters & trench widths',
      'Municipal fleets maximizing equipment flexibility',
    ],
    featured: true,
  },
  {
    slug: 'aluminum-trench-spreaders',
    sku: 'TSC-FSP-IND',
    name: 'Ultra-Light Aluminum Trench Box Spreaders (Fixed)',
    shortName: 'Fixed Aluminum Spreaders',
    category: 'spreaders',
    categoryLabel: 'Spreaders',
    tagline: 'Precision-cut fixed-length aluminum spreaders sold individually or in sets.',
    description:
      'Rigid, lightweight tubular aluminum spreaders for exact, repeatable trench widths. Ideal as spare parts, custom width upgrades, or dedicated municipal configurations from 20 inches up to custom spans under 12 feet.',
    highlights: [
      'Sold individually so you only order the exact count you need',
      'Standard fixed widths from 20" to 96", plus custom widths fabricated in-house',
      'Lightweight single-person handling & quick pin connection',
    ],
    image: TSC_MEDIA.spreaders,
    fallbackImage: TSC_MEDIA.studioAccessories,
    gallery: [TSC_MEDIA.spreaders, TSC_MEDIA.adjustableSpreader],
    compatibleWith: ['All TSC Aluminum Trench Boxes', 'TSC Spreader Pins'],
    variants: [
      {
        name: 'Spreader Width',
        options: ['20"', '24"', '30"', '42"', '54"', '72"', '84"', '96"', "Custom (< 12')"],
      },
    ],
    specs: [
      { label: 'Standard Widths', value: '20", 24", 30", 42", 54", 72", 84", 96"' },
      { label: 'Custom Widths', value: 'Fabricated to order (< 12 ft)' },
      { label: 'Unit', value: 'Sold Individually (4 required per standard box)' },
    ],
    safetyNotes: [
      'Use identical matched spreader lengths across all four sockets to maintain square panel geometry.',
    ],
    applications: [
      'Standardized utility trench widths',
      'Replacement or supplemental jobsite spreaders',
    ],
  },
  {
    slug: 'aluminum-trench-support-legs',
    sku: 'TSC-LEG-24',
    name: 'Adjustable Aluminum Trench Box Support Legs (24")',
    shortName: '24" Adjustable Support Legs',
    category: 'accessories',
    categoryLabel: 'Pipe Clearance & OSHA',
    badge: 'OSHA 24" Rule',
    tagline: 'Elevate your shield up to 24" for unobstructed pipe clearance.',
    description:
      'Engineered to satisfy OSHA regulations allowing the bottom of a trench shield to sit up to 24 inches above the trench floor. Adjust to exact pipe clearance heights or stow securely inside the panel end for rapid deployment.',
    highlights: [
      '24-inch maximum adjustment aligns directly with OSHA bottom-clearance rules',
      'Provides clean under-shield clearance for utility pipes and conduits',
      'Stores neatly inside the panel end when not in use',
      'Fast pin-height adjustment on the jobsite',
    ],
    image: TSC_MEDIA.supportLegs,
    fallbackImage: TSC_MEDIA.studioAccessories,
    gallery: [TSC_MEDIA.supportLegs, TSC_MEDIA.studioAccessories],
    compatibleWith: ['All TSC Aluminum Trench Boxes'],
    variants: [
      {
        name: 'Kit Option',
        options: ['Complete 4-Leg Support Kit (24" Adjustable)'],
      },
    ],
    specs: [
      { label: 'Max Elevation', value: '24 inches (OSHA Compliant)' },
      { label: 'Stowage', value: 'Secures inside panel end' },
      { label: 'Material', value: 'Heavy-Duty Aluminum' },
    ],
    safetyNotes: [
      'Per OSHA 29 CFR 1926 Subpart P, shields may be positioned up to 2 feet above the bottom of the trench only when designed for the full depth and there is no indication of soil loss from behind or below the bottom of the shield.',
    ],
    applications: [
      'Crossing live lateral lines and utility conduits',
      'Pipe bedding and joint assembly at trench floor',
    ],
    featured: true,
  },
  {
    slug: 'wheel-kit-assembly',
    sku: 'TSC-WHL-KIT',
    name: 'Wheel Kit Assembly',
    shortName: 'Wheel Kit Assembly',
    category: 'accessories',
    categoryLabel: 'Mobility & Pipe Clearance',
    tagline: 'Roll your trench box smoothly along the excavation with built-in clearance.',
    description:
      'Attaches directly to any TSC Aluminum Trench Box to provide effortless rolling mobility along long trench runs while simultaneously delivering bottom clearance for pipe placement.',
    highlights: [
      'Direct bolt/pin attachment to any TSC Aluminum Trench Box',
      'Dramatically speeds up repositioning along continuous utility runs',
      'Available in 60" and 72" axle configurations to fit your trench width',
    ],
    image: TSC_MEDIA.wheelKit,
    fallbackImage: TSC_MEDIA.studioAccessories,
    gallery: [TSC_MEDIA.wheelKit, TSC_MEDIA.studioAccessories],
    compatibleWith: ['All TSC Aluminum Trench Boxes'],
    variants: [
      {
        name: 'Axle Width',
        options: ['60" Axle', '72" Axle'],
      },
    ],
    specs: [
      { label: 'Axle Options', value: '60" Axle or 72" Axle' },
      { label: 'Mounting', value: 'Direct-attach to TSC Aluminum Trench Box' },
      { label: 'Benefit', value: 'In-trench mobility + bottom pipe clearance' },
    ],
    safetyNotes: [
      'Clear workers from the trench prior to rolling or dragging the shield to the next station.',
    ],
    applications: [
      'Continuous pipeline installation',
      'Long-run utility conduit & drainage trenches',
    ],
  },
  {
    slug: 'aluminum-trench-box-lifting-sling',
    sku: 'TSC-SLG-PRO',
    name: 'Ultra-Light Aluminum Trench Box Lifting Sling',
    shortName: 'Trench Box Lifting Sling',
    category: 'accessories',
    categoryLabel: 'Rigging & Handling',
    tagline: 'Balanced, controlled lifting and placement for your aluminum shield.',
    description:
      'Purpose-built heavy-duty lifting sling engineered to wrap securely around TSC spreader nipples for balanced hoisting, lowering, and extraction without stressing panel edges.',
    highlights: [
      'Wraps directly around spreader nipples for balanced 4-point load distribution',
      'Protects aluminum panel rails from chain gouging and edge damage',
      'High-visibility industrial webbing for instant rigging inspection',
    ],
    image: TSC_MEDIA.liftingSling,
    fallbackImage: TSC_MEDIA.studioAccessories,
    gallery: [TSC_MEDIA.liftingSling, TSC_MEDIA.realHeroBox],
    compatibleWith: ['All TSC Aluminum Trench Boxes'],
    variants: [
      {
        name: 'Package',
        options: ['Complete Lifting Sling Set'],
      },
    ],
    specs: [
      { label: 'Attachment Point', value: 'Spreader Nipples (Balanced Lift)' },
      { label: 'Visibility', value: 'Hi-Vis Safety Yellow Webbing' },
      { label: 'Use Case', value: 'Placement & extraction with backhoe/excavator' },
    ],
    safetyNotes: [
      'Inspect webbing and hardware before every lift. Never exceed rated working load limits.',
    ],
    applications: [
      'Fast mini-excavator & backhoe deployment',
      'Protecting aluminum finish during daily jobsite moves',
    ],
  },
  {
    slug: 'aluminum-trench-box-spreader-pin',
    sku: 'TSC-PIN-REP',
    name: 'Ultra-Light Aluminum Trench Box Spreader Pin',
    shortName: 'Spreader Pin & Keeper',
    category: 'accessories',
    categoryLabel: 'Hardware & Spares',
    tagline: 'Heavy-duty replacement pins & keepers to keep your crew moving.',
    description:
      'Genuine OEM replacement pins engineered to lock TSC aluminum spreaders firmly into Ultra-Light Aluminum Trench Box panel sockets. Keep a spare set in every service truck to eliminate costly jobsite delays.',
    highlights: [
      'Exact OEM fit for TSC spreader sockets and adjustable spreaders',
      'Includes secure keeper clip to prevent accidental vibration walk-out',
      'Recommended to keep 4–8 spare pins in every jobsite toolbox',
    ],
    image: TSC_MEDIA.spreaderPin,
    fallbackImage: TSC_MEDIA.studioAccessories,
    gallery: [TSC_MEDIA.spreaderPin, TSC_MEDIA.studioAccessories],
    compatibleWith: ['All TSC Aluminum Trench Boxes', 'Fixed & Adjustable Spreaders'],
    variants: [
      {
        name: 'Pack Size',
        options: ['Single Pin', '4-Pack Spare Kit', '8-Pack Crew Kit'],
      },
    ],
    specs: [
      { label: 'Compatibility', value: 'All TSC Fixed & Adjustable Spreaders' },
      { label: 'Retention', value: 'Spring Keeper Clip Included' },
      { label: 'Finish', value: 'Corrosion-Resistant Plated Steel' },
    ],
    safetyNotes: [
      'Never substitute non-rated bolts or rebar for certified shoring spreader pins.',
    ],
    applications: [
      'Routine replacement hardware',
      'Service truck spare kits to prevent downtime',
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
