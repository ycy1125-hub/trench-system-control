import { useState, useMemo } from 'react';
import {
  CheckCircle2,
  Sliders,
  ShieldAlert,
  ShieldCheck,
  Plus,
  Truck,
  Layers,
  ClipboardCheck,
  Sparkles,
} from 'lucide-react';
import {
  ADJUSTABLE_SPREADER_OPTIONS,
  FIXED_SPREADER_OPTIONS,
  TSC_MEDIA,
} from '../data/catalog';
import { useQuoteCart } from '../context/QuoteCartContext';

interface AddOnOption {
  id: string;
  slug: string;
  name: string;
  tag: string;
  desc: string;
  image: string;
  fallbackImage: string;
  variantLabel?: string;
}

const ADD_ONS: AddOnOption[] = [
  {
    id: 'shorlock',
    slug: 'shorlock-end-panel',
    name: 'Shorlock End Panels (Pair)',
    tag: '4-Sided Enclosure',
    desc: 'Locking aluminum end panels for full 4-sided manhole & unstable soil protection.',
    image: TSC_MEDIA.shorlockPanel,
    fallbackImage: TSC_MEDIA.studio4Sided,
    variantLabel: 'Pair of End Panels (Full 4-Sided)',
  },
  {
    id: 'legs',
    slug: 'aluminum-trench-support-legs',
    name: '24" Adjustable Support Legs',
    tag: 'OSHA Pipe Clearance',
    desc: 'Elevate shield up to 24" off trench floor for live utility & pipe clearance.',
    image: TSC_MEDIA.supportLegs,
    fallbackImage: TSC_MEDIA.studioAccessories,
    variantLabel: 'Complete 4-Leg Support Kit (24" Adjustable)',
  },
  {
    id: 'sling',
    slug: 'aluminum-trench-box-lifting-sling',
    name: 'Trench Box Lifting Sling',
    tag: 'Recommended',
    desc: 'Wraps spreader nipples for balanced mini-excavator or backhoe lifts.',
    image: TSC_MEDIA.liftingSling,
    fallbackImage: TSC_MEDIA.studioAccessories,
    variantLabel: 'Complete Lifting Sling Set',
  },
  {
    id: 'wheel-60',
    slug: 'wheel-kit-assembly',
    name: 'Wheel Kit Assembly (60" Axle)',
    tag: 'In-Trench Mobility',
    desc: 'Roll box smoothly along continuous pipe runs with built-in clearance.',
    image: TSC_MEDIA.wheelKit,
    fallbackImage: TSC_MEDIA.studioAccessories,
    variantLabel: '60" Axle',
  },
  {
    id: 'pins',
    slug: 'aluminum-trench-box-spreader-pin',
    name: 'Spare Spreader Pins (4-Pack)',
    tag: 'Zero Downtime',
    desc: 'Keep OEM replacement pins & keepers in your service truck toolbox.',
    image: TSC_MEDIA.spreaderPin,
    fallbackImage: TSC_MEDIA.studioAccessories,
    variantLabel: '4-Pack Spare Kit',
  },
];

const PANEL_SIZES = [
  { label: "2' × 5'", transport: 'Pickup Truck Bed', ideal: 'Tight utility / plumbing' },
  { label: "2' × 7'", transport: 'Pickup Bed / Small Trailer', ideal: 'Stacking / narrow runs' },
  { label: "4' × 5'", transport: 'Pickup Truck Bed', ideal: 'Spot repairs / valves' },
  { label: "4' × 7'", transport: 'Pickup Bed / Utility Trailer', ideal: 'Most popular all-around', popular: true },
  { label: "4' × 10'", transport: 'Utility Trailer', ideal: 'Mainline pipes / drains' },
];

type SoilType = 'A' | 'B' | 'C';

interface TrenchConfiguratorProps {
  compact?: boolean;
}

export function TrenchConfigurator({ compact = false }: TrenchConfiguratorProps) {
  const { addItems } = useQuoteCart();

  // OSHA Depth & Soil Helper State
  const [trenchDepth, setTrenchDepth] = useState<number>(8);
  const [soilType, setSoilType] = useState<SoilType>('B');

  // Box Builder State
  const [panelSize, setPanelSize] = useState<string>("4' × 7'");
  const [stackMode, setStackMode] = useState<'single' | 'stacked'>('single');
  const [spreaderTab, setSpreaderTab] = useState<'adjustable' | 'fixed' | 'custom'>('adjustable');
  const [spreaderOption, setSpreaderOption] = useState<string>('36"–60" Adjustable (ASA)');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(['sling']);
  const [boxQty, setBoxQty] = useState<number>(1);
  const [addedToast, setAddedToast] = useState<boolean>(false);

  const oshaGuidance = useMemo(() => {
    const needsProtection = trenchDepth >= 5;
    const needsStacking = trenchDepth >= 8;
    const suggest4Sided = soilType === 'C' || trenchDepth >= 10;

    let headline = 'OSHA 4 ft Ladder Egress Rule Applies';
    let recommendation = "Single 4' × 5' or 4' × 7' panel offers rapid protection if Competent Person detects loose soil.";
    let recommendedPanel = "4' × 5'";
    let recommendedStack: 'single' | 'stacked' = 'single';

    if (trenchDepth >= 5 && trenchDepth <= 7) {
      headline = 'OSHA Mandatory Protective System (≥ 5 ft)';
      recommendation =
        soilType === 'C'
          ? "Type C soil requires careful wall control — we recommend a 4' × 7' Aluminum Box paired with Shorlock End Panels."
          : "A single 4' × 7' (S48-84) Ultra-Light Aluminum Trench Box handles 5–7 ft utility cuts cleanly.";
      recommendedPanel = "4' × 7'";
      recommendedStack = 'single';
    } else if (trenchDepth >= 8) {
      headline = `Deep Excavation (${trenchDepth} ft) — Stacked Dual-Panel Recommended`;
      recommendation =
        soilType === 'C'
          ? "For 8–12 ft trenches in Type C soil, stack two 4' × 7' boxes and add Shorlock End Panels for 4-sided stability (verify P.E. tabulated data)."
          : "Stack two 4' × 7' or 4' × 10' TSC corrugated aluminum panels for full P.E.-certified wall coverage up to 12 ft.";
      recommendedPanel = "4' × 7'";
      recommendedStack = 'stacked';
    }

    return {
      needsProtection,
      needsStacking,
      suggest4Sided,
      headline,
      recommendation,
      recommendedPanel,
      recommendedStack,
    };
  }, [trenchDepth, soilType]);

  const applyOshaRecommendation = () => {
    setPanelSize(oshaGuidance.recommendedPanel);
    setStackMode(oshaGuidance.recommendedStack);
    if (oshaGuidance.suggest4Sided && !selectedAddOns.includes('shorlock')) {
      setSelectedAddOns((prev) => [...prev, 'shorlock']);
    }
  };

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSpreaderTabChange = (tab: 'adjustable' | 'fixed' | 'custom') => {
    setSpreaderTab(tab);
    if (tab === 'adjustable') setSpreaderOption(ADJUSTABLE_SPREADER_OPTIONS[2]);
    if (tab === 'fixed') setSpreaderOption(FIXED_SPREADER_OPTIONS[3]);
    if (tab === 'custom') setSpreaderOption("Custom (< 12')");
  };

  const currentPanelMeta = PANEL_SIZES.find((p) => p.label === panelSize) ?? PANEL_SIZES[3];
  const has4Sided = selectedAddOns.includes('shorlock');

  const handleAddBuildToQuote = () => {
    const quoteEntries = [
      {
        productSlug: 'aluminum-trench-boxes',
        name: "TSC Ultra-Lightweight Aluminum Trench Box",
        image: has4Sided ? TSC_MEDIA.studio4Sided : TSC_MEDIA.boxFront,
        fallbackImage: has4Sided ? TSC_MEDIA.studio4Sided : TSC_MEDIA.studioAluminumBox,
        configurationSummary: `Panel: ${panelSize} (${
          stackMode === 'stacked' ? 'Stacked 2-High System' : 'Single Box'
        }) • Spreaders: ${spreaderOption} • Target Depth: ${trenchDepth} ft (Soil ${soilType})`,
        quantity: boxQty,
      },
      ...ADD_ONS.filter((a) => selectedAddOns.includes(a.id)).map((addon) => ({
        productSlug: addon.slug,
        name: addon.name,
        image: addon.image,
        fallbackImage: addon.fallbackImage,
        configurationSummary: addon.variantLabel || 'Compatible with configured TSC Box',
        quantity: boxQty,
      })),
    ];

    addItems(quoteEntries);
    setAddedToast(true);
    window.setTimeout(() => setAddedToast(false), 3000);
  };

  return (
    <div className="w-full">
      {/* OSHA Depth & Soil Advisor Banner */}
      <div className="bg-[#0B112E] border border-white/15 rounded-xl p-5 sm:p-6 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F08B33] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              OSHA 29 CFR 1926 Subpart P Depth &amp; Soil Helper
            </div>
            <h3 className="font-display uppercase text-xl sm:text-2xl font-bold text-white tracking-wide">
              Not Sure Which Size You Need? Dial In Your Trench Conditions
            </h3>
          </div>

          <div className="flex flex-col sm:flex-row gap-5 flex-1 max-w-2xl">
            {/* Depth Slider */}
            <div className="flex-1">
              <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
                <span className="font-semibold uppercase tracking-wider">Trench Depth</span>
                <span className="font-mono text-base font-bold text-[#F08B33]">
                  {trenchDepth} ft
                </span>
              </div>
              <input
                type="range"
                min={4}
                max={12}
                step={1}
                value={trenchDepth}
                onChange={(e) => setTrenchDepth(Number(e.target.value))}
                className="w-full accent-[#DE781E] cursor-pointer"
                aria-label="Target trench depth in feet"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1">
                <span>4 ft</span>
                <span>5 ft (OSHA)</span>
                <span>8 ft</span>
                <span>12 ft max</span>
              </div>
            </div>

            {/* Soil Type Buttons */}
            <div className="sm:w-56">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Soil Classification
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {(['A', 'B', 'C'] as SoilType[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSoilType(s)}
                    className={`py-2 rounded text-xs font-mono font-bold transition-colors cursor-pointer ${
                      soilType === s
                        ? 'bg-[#DE781E] text-white'
                        : 'bg-white/10 text-slate-200 hover:bg-white/20'
                    }`}
                  >
                    Type {s}
                  </button>
                ))}
              </div>
              <div className="text-[10px] text-slate-400 mt-1.5">
                {soilType === 'A' && 'Cohesive clay (most stable)'}
                {soilType === 'B' && 'Silt, sandy loam, angular rock'}
                {soilType === 'C' && 'Sand, gravel, wet or disturbed'}
              </div>
            </div>
          </div>
        </div>

        {/* Live Guidance Callout */}
        <div className="mt-5 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            {oshaGuidance.needsProtection ? (
              <ShieldAlert className="w-5 h-5 text-[#F08B33] shrink-0 mt-0.5" />
            ) : (
              <ShieldCheck className="w-5 h-5 text-[#7BB6F0] shrink-0 mt-0.5" />
            )}
            <div>
              <div className="font-display uppercase text-sm font-bold text-white tracking-wide">
                {oshaGuidance.headline}
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                {oshaGuidance.recommendation}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={applyOshaRecommendation}
            className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded bg-[#24379A] hover:bg-[#2C44B5] text-white text-xs font-display uppercase tracking-wider font-bold border border-white/15 transition-colors cursor-pointer"
          >
            Apply Recommended Setup
          </button>
        </div>
      </div>

      {/* Main 2-Column Configurator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Steps Column */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-6">
          {/* Step 1: Panel Size & Stacking */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#DE781E] font-bold">
                  Step 1 of 3
                </span>
                <h3 className="font-display uppercase text-xl font-bold text-[#121A45]">
                  Select Aluminum Panel Size &amp; Stacking
                </h3>
              </div>
              <div className="inline-flex rounded-lg bg-[#F3F5F8] p-1 border border-slate-200">
                <button
                  type="button"
                  onClick={() => setStackMode('single')}
                  className={`px-3 py-1.5 rounded text-xs font-bold transition-colors cursor-pointer ${
                    stackMode === 'single'
                      ? 'bg-[#121A45] text-white'
                      : 'text-slate-600 hover:text-[#121A45]'
                  }`}
                >
                  Single Height
                </button>
                <button
                  type="button"
                  onClick={() => setStackMode('stacked')}
                  className={`px-3 py-1.5 rounded text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                    stackMode === 'stacked'
                      ? 'bg-[#121A45] text-white'
                      : 'text-slate-600 hover:text-[#121A45]'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  Stacked (Up to 12&apos;)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {PANEL_SIZES.map((p) => {
                const active = panelSize === p.label;
                return (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setPanelSize(p.label)}
                    className={`relative text-left p-3.5 rounded-lg border-2 transition-all cursor-pointer ${
                      active
                        ? 'border-[#DE781E] bg-[#FFF8F2] shadow-sm'
                        : 'border-slate-200 hover:border-[#24379A]/50 bg-white'
                    }`}
                  >
                    {p.popular && (
                      <span className="absolute -top-2.5 right-2 bg-[#24379A] text-white text-[9px] font-mono uppercase font-bold px-1.5 py-0.5 rounded">
                        Popular
                      </span>
                    )}
                    <div className="font-display text-xl font-bold text-[#121A45]">
                      {p.label}
                    </div>
                    <div className="text-[11px] text-slate-600 mt-1 leading-tight">
                      {p.ideal}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Spreader Assembly */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#DE781E] font-bold">
                  Step 2 of 3
                </span>
                <h3 className="font-display uppercase text-xl font-bold text-[#121A45]">
                  Choose Spreader Assembly (Inside Trench Width)
                </h3>
              </div>
              <div className="inline-flex rounded-lg bg-[#F3F5F8] p-1 border border-slate-200">
                {(
                  [
                    { id: 'adjustable', label: 'Adjustable (ASA)' },
                    { id: 'fixed', label: 'Fixed Width' },
                    { id: 'custom', label: 'Custom / None' },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleSpreaderTabChange(t.id)}
                    className={`px-3 py-1.5 rounded text-xs font-bold transition-colors cursor-pointer ${
                      spreaderTab === t.id
                        ? 'bg-[#24379A] text-white'
                        : 'text-slate-600 hover:text-[#121A45]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
              {(spreaderTab === 'adjustable'
                ? ADJUSTABLE_SPREADER_OPTIONS
                : spreaderTab === 'fixed'
                  ? FIXED_SPREADER_OPTIONS
                  : ["Custom (< 12')", 'No Spreaders (Panels Only)']
              ).map((opt) => {
                const active = spreaderOption === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSpreaderOption(opt)}
                    className={`px-3 py-2.5 rounded-lg border-2 text-xs sm:text-sm font-semibold text-center transition-all cursor-pointer ${
                      active
                        ? 'border-[#DE781E] bg-[#FFF8F2] text-[#121A45]'
                        : 'border-slate-200 hover:border-[#24379A]/50 text-slate-700'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: 1-Click Compatible Add-Ons */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-sm">
            <div className="mb-4">
              <span className="text-xs font-mono uppercase tracking-wider text-[#DE781E] font-bold">
                Step 3 of 3
              </span>
              <h3 className="font-display uppercase text-xl font-bold text-[#121A45]">
                Add Compatible OSHA Accessories (1-Click Bundle)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Every accessory below is guaranteed to fit your {panelSize} TSC Aluminum Trench Box — no hunting through separate pages.
              </p>
            </div>

            <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'} gap-3`}>
              {ADD_ONS.map((addon) => {
                const selected = selectedAddOns.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddOn(addon.id)}
                    className={`flex items-start gap-3 p-3.5 rounded-lg border-2 text-left transition-all cursor-pointer ${
                      selected
                        ? 'border-[#DE781E] bg-[#FFF8F2]'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div
                      className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center shrink-0 border ${
                        selected
                          ? 'bg-[#DE781E] border-[#DE781E] text-white'
                          : 'border-slate-300 bg-white text-transparent'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-display uppercase text-sm font-bold text-[#121A45]">
                          {addon.name}
                        </span>
                        <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-[#E1EDF5] text-[#121A45] font-semibold">
                          {addon.tag}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1 leading-snug">{addon.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Live Build Summary Column */}
        <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-28">
          <div className="bg-[#121A45] text-white rounded-xl overflow-hidden shadow-2xl border border-white/15">
            {/* Dynamic Preview Window */}
            <div className="relative h-52 bg-[#1C3194] flex items-center justify-center p-4 overflow-hidden">
              <img
                src={has4Sided ? TSC_MEDIA.studio4Sided : TSC_MEDIA.studioAluminumBox}
                alt={has4Sided ? 'Configured 4-Sided Aluminum Trench Box' : 'Configured Aluminum Trench Box'}
                className="h-full w-full object-contain transition-all duration-300"
              />
              <div className="absolute top-3 left-3 bg-[#0B112E]/90 text-white text-[11px] font-mono uppercase px-2.5 py-1 rounded border border-white/15">
                {has4Sided ? '4-Sided Shorlock Config' : '2-Sided Open Shield'}
              </div>
              <div className="absolute bottom-3 right-3 bg-[#DE781E] text-white text-[11px] font-mono uppercase font-bold px-2.5 py-1 rounded shadow">
                {panelSize} • {stackMode === 'stacked' ? 'Stacked 2×' : 'Single'}
              </div>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#F08B33] font-semibold">
                  <Sliders className="w-3.5 h-3.5" />
                  Live Configuration Summary
                </div>
                <h4 className="font-display uppercase text-2xl font-bold mt-1">
                  {panelSize} Ultra-Light Aluminum Box
                </h4>
              </div>

              <div className="space-y-2.5 text-sm border-y border-white/15 py-4">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-300">Panel Footprint:</span>
                  <span className="font-semibold text-white">
                    {panelSize} ({stackMode === 'stacked' ? 'Stacked 2-High' : 'Single'})
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-300">Spreaders:</span>
                  <span className="font-semibold text-white text-right">{spreaderOption}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-300">Transport:</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#7BB6F0]">
                    <Truck className="w-3.5 h-3.5" />
                    {currentPanelMeta.transport}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-300">Target Depth / Soil:</span>
                  <span className="font-mono text-xs text-white font-semibold">
                    {trenchDepth} ft • Soil Type {soilType}
                  </span>
                </div>
              </div>

              {/* Included Accessories List */}
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                  Bundled Accessories ({selectedAddOns.length})
                </div>
                {selectedAddOns.length === 0 ? (
                  <p className="text-xs text-slate-400 italic">
                    No add-ons selected — box &amp; spreaders only.
                  </p>
                ) : (
                  <ul className="space-y-1.5">
                    {ADD_ONS.filter((a) => selectedAddOns.includes(a.id)).map((a) => (
                      <li key={a.id} className="flex items-center gap-2 text-xs text-slate-200">
                        <Plus className="w-3.5 h-3.5 text-[#DE781E] shrink-0" />
                        <span>{a.name}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Quantity & Add CTA */}
              <div className="flex items-center gap-3 pt-1">
                <div className="flex items-center bg-white/10 rounded border border-white/15">
                  <button
                    type="button"
                    onClick={() => setBoxQty((q) => Math.max(1, q - 1))}
                    className="px-3 py-2.5 text-white hover:bg-white/10 font-bold cursor-pointer"
                    aria-label="Decrease box quantity"
                  >
                    &minus;
                  </button>
                  <span className="px-3 text-sm font-mono font-bold">{boxQty}</span>
                  <button
                    type="button"
                    onClick={() => setBoxQty((q) => q + 1)}
                    className="px-3 py-2.5 text-white hover:bg-white/10 font-bold cursor-pointer"
                    aria-label="Increase box quantity"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddBuildToQuote}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#DE781E] hover:bg-[#C66613] text-white font-display uppercase tracking-wider text-sm sm:text-base font-bold py-3 px-4 rounded shadow-lg transition-colors cursor-pointer"
                >
                  <ClipboardCheck className="w-4 h-4 shrink-0" />
                  {addedToast ? 'Added to Quote!' : 'Add Build to Quote'}
                </button>
              </div>

              <p className="text-[11px] text-slate-400 text-center">
                Includes P.E. certified tabulated data &bull; Factory-direct quote from Winder, GA
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
