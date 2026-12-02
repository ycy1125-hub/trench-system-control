import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ChevronRight,
  CheckCircle2,
  ClipboardCheck,
  ShieldCheck,
  Phone,
  ArrowRight,
  ChevronDown,
  FileDown,
  Plus,
} from 'lucide-react';
import { getProductBySlug, PRODUCTS } from '../data/catalog';
import { COMPANY_INFO } from '../data/content';
import { useQuoteCart } from '../context/QuoteCartContext';
import { SmartImage } from '../components/SmartImage';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug || '') || PRODUCTS[0];
  const { addItems } = useQuoteCart();

  const [activeImage, setActiveImage] = useState(product.gallery[0] || product.image);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [bundledSlugs, setBundledSlugs] = useState<string[]>([]);
  const [openAccordion, setOpenAccordion] = useState<string>('specs');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setActiveImage(product.gallery[0] || product.image);
    const defaults: Record<string, string> = {};
    product.variants?.forEach((vg) => {
      defaults[vg.name] = vg.options[0];
    });
    setSelectedVariants(defaults);
    setQuantity(1);
    setBundledSlugs([]);
    setOpenAccordion('specs');
  }, [product]);

  const recommendedAddOns = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 4);

  const toggleBundleAddon = (addonSlug: string) => {
    setBundledSlugs((prev) =>
      prev.includes(addonSlug) ? prev.filter((s) => s !== addonSlug) : [...prev, addonSlug]
    );
  };

  const configSummary =
    Object.entries(selectedVariants)
      .map(([k, v]) => `${k}: ${v}`)
      .join(' • ') || 'Standard OEM Configuration';

  const handleAddToQuote = () => {
    const entries = [
      {
        productSlug: product.slug,
        name: product.shortName,
        image: product.image,
        fallbackImage: product.fallbackImage,
        configurationSummary: configSummary,
        quantity,
      },
      ...PRODUCTS.filter((p) => bundledSlugs.includes(p.slug)).map((addon) => ({
        productSlug: addon.slug,
        name: addon.shortName,
        image: addon.image,
        fallbackImage: addon.fallbackImage,
        configurationSummary:
          addon.variants?.[0]?.options[0] || 'Compatible OEM Accessory',
        quantity,
      })),
    ];

    addItems(entries);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 2500);
  };

  return (
    <div className="w-full bg-white pb-24">
      {/* Breadcrumb Bar */}
      <div className="bg-[#F3F5F8] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-xs text-slate-600 flex-wrap">
          <Link to="/" className="hover:text-[#121A45]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/products" className="hover:text-[#121A45]">
            Products
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#121A45]">{product.shortName}</span>
        </div>
      </div>

      {/* Main 2-Column PDP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Sticky Image Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-4">
            <div className="relative rounded-xl overflow-hidden bg-[#121A45] border border-slate-200 aspect-[4/3] shadow-sm">
              <SmartImage
                key={activeImage}
                src={activeImage}
                fallbackSrc={product.fallbackImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 bg-[#DE781E] text-white text-xs font-mono uppercase font-bold px-3 py-1 rounded shadow">
                  {product.badge}
                </span>
              )}
            </div>

            {product.gallery.length > 1 && (
              <div className="grid grid-cols-5 gap-2.5">
                {product.gallery.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setActiveImage(imgUrl)}
                    className={`rounded-lg overflow-hidden aspect-square border-2 bg-[#121A45] transition-all cursor-pointer ${
                      activeImage === imgUrl
                        ? 'border-[#DE781E] ring-2 ring-[#DE781E]/30'
                        : 'border-slate-200 hover:border-[#24379A]'
                    }`}
                  >
                    <SmartImage
                      src={imgUrl}
                      fallbackSrc={product.fallbackImage}
                      alt={`${product.shortName} view ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Configuration & Quote Panel */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-xs font-mono uppercase text-[#24379A] font-semibold">
                  SKU: {product.sku}
                </span>
                <span className="text-slate-300">&bull;</span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Made in USA &bull; OSHA Compliant
                </span>
              </div>

              <h1 className="font-display uppercase text-3xl sm:text-4xl font-bold text-[#121A45] leading-tight">
                {product.name}
              </h1>
              <p className="text-base font-medium text-[#24379A] mt-2">{product.tagline}</p>
            </div>

            {/* Compatibility Pills (inspired by Allen's ice-blue badges, upgraded for clarity) */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase text-slate-500 mr-1">
                Compatible with:
              </span>
              {product.compatibleWith.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-semibold bg-[#E1EDF5] text-[#121A45] px-2.5 py-1 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {product.description}
            </p>

            {/* Interactive Variant Selectors */}
            {product.variants && product.variants.length > 0 && (
              <div className="space-y-5 pt-2 border-t border-slate-200">
                {product.variants.map((vg) => (
                  <div key={vg.name}>
                    <div className="flex items-center justify-between mb-2">
                      <label className="font-display uppercase text-sm font-bold text-[#121A45] tracking-wider">
                        {vg.name}
                      </label>
                      <span className="text-xs font-mono font-semibold text-[#DE781E]">
                        {selectedVariants[vg.name]}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {vg.options.map((opt) => {
                        const active = selectedVariants[vg.name] === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setSelectedVariants((prev) => ({ ...prev, [vg.name]: opt }))
                            }
                            className={`px-3.5 py-2 rounded border-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                              active
                                ? 'border-[#DE781E] bg-[#DE781E] text-white shadow-xs'
                                : 'border-slate-200 bg-white text-[#121A45] hover:border-[#24379A]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {vg.helperText && (
                      <p className="text-xs text-slate-500 mt-1.5">{vg.helperText}</p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Inline Compatible Add-Ons (solves Allen Trench Safety's "Not Included" friction!) */}
            {product.slug === 'aluminum-trench-boxes' && (
              <div className="bg-[#F3F5F8] border border-slate-200 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-display uppercase text-sm font-bold text-[#121A45] tracking-wide">
                    Complete Your Box — Optional 1-Click Add-Ons
                  </span>
                  <span className="text-[11px] font-mono text-[#24379A] font-semibold">
                    Guaranteed Fit
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    'shorlock-end-panel',
                    'aluminum-trench-support-legs',
                    'aluminum-trench-box-lifting-sling',
                    'wheel-kit-assembly',
                  ].map((addonSlug) => {
                    const addon = getProductBySlug(addonSlug);
                    if (!addon) return null;
                    const checked = bundledSlugs.includes(addonSlug);
                    return (
                      <button
                        key={addonSlug}
                        type="button"
                        onClick={() => toggleBundleAddon(addonSlug)}
                        className={`flex items-center gap-2.5 p-2.5 rounded-lg border text-left text-xs transition-colors cursor-pointer ${
                          checked
                            ? 'border-[#DE781E] bg-[#FFF8F2] text-[#121A45]'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <Plus
                          className={`w-4 h-4 shrink-0 ${
                            checked ? 'text-[#DE781E] rotate-45' : 'text-slate-400'
                          } transition-transform`}
                        />
                        <span className="font-semibold leading-tight">{addon.shortName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity & Primary Add to Quote Action */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <div className="inline-flex items-center justify-between sm:justify-center border-2 border-slate-200 rounded-lg bg-white px-2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-3 text-[#121A45] font-bold hover:text-[#DE781E] cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  &minus;
                </button>
                <span className="px-4 font-mono font-bold text-[#121A45]">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 py-3 text-[#121A45] font-bold hover:text-[#DE781E] cursor-pointer"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToQuote}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#DE781E] hover:bg-[#C66613] text-white font-display uppercase tracking-wider text-base font-bold py-4 px-6 rounded-lg shadow-lg transition-colors cursor-pointer"
              >
                <ClipboardCheck className="w-5 h-5" />
                {justAdded
                  ? 'Added to Quote Cart!'
                  : `Add to Quote Cart${bundledSlugs.length > 0 ? ` (+${bundledSlugs.length} Add-Ons)` : ''}`}
              </button>
            </div>

            {/* Direct Phone & Brochure Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#121A45] text-white rounded-lg px-4 py-3 text-xs">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 font-semibold hover:text-[#F08B33]"
              >
                <Phone className="w-4 h-4 text-[#DE781E]" />
                Questions on sizing? Call {COMPANY_INFO.phoneDisplay}
              </a>
              <a
                href={COMPANY_INFO.brochureUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[#7BB6F0] hover:text-white font-semibold"
              >
                <FileDown className="w-4 h-4" />
                Brochure PDF
              </a>
            </div>

            {/* Key Highlights */}
            <div className="space-y-2 pt-2">
              {product.highlights.map((h) => (
                <div key={h} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#DE781E] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            {/* Structured Technical Accordions */}
            <div className="divide-y divide-slate-200 border-y border-slate-200 pt-2">
              {[
                {
                  id: 'specs',
                  title: 'Technical Specifications',
                  content: (
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
                      {product.specs.map((s) => (
                        <div key={s.label} className="border-b border-slate-100 pb-2">
                          <dt className="text-xs font-mono uppercase text-slate-500">{s.label}</dt>
                          <dd className="font-semibold text-[#121A45] mt-0.5">{s.value}</dd>
                        </div>
                      ))}
                    </dl>
                  ),
                },
                {
                  id: 'safety',
                  title: 'Safety & OSHA Compliance',
                  content: (
                    <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
                      {product.safetyNotes.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  ),
                },
                {
                  id: 'apps',
                  title: 'Primary Applications',
                  content: (
                    <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
                      {product.applications.map((app) => (
                        <li key={app}>{app}</li>
                      ))}
                    </ul>
                  ),
                },
              ].map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? '' : acc.id)}
                      className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                    >
                      <span className="font-display uppercase text-base font-bold text-[#121A45] tracking-wide">
                        {acc.title}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-500 transition-transform ${
                          isOpen ? 'rotate-180 text-[#DE781E]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && <div className="pb-5">{acc.content}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Paired Cross-Sell */}
      <section className="bg-[#F3F5F8] py-14 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display uppercase text-2xl sm:text-3xl font-bold text-[#121A45]">
              Frequently Paired Equipment
            </h2>
            <Link
              to="/products"
              className="text-xs font-display uppercase tracking-wider font-bold text-[#24379A] hover:text-[#DE781E] inline-flex items-center gap-1"
            >
              View Full Catalog <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {recommendedAddOns.map((item) => (
              <Link
                key={item.slug}
                to={`/products/${item.slug}`}
                className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all"
              >
                <div className="h-44 bg-[#121A45] overflow-hidden">
                  <SmartImage
                    src={item.image}
                    fallbackSrc={item.fallbackImage}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <div className="text-[10px] font-mono uppercase text-[#DE781E] font-bold">
                    {item.categoryLabel}
                  </div>
                  <h3 className="font-display uppercase text-base font-bold text-[#121A45] group-hover:text-[#24379A] mt-1">
                    {item.shortName}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Bottom Quote Conversion Bar (Inspired by Allen Trench Safety's best PDP pattern) */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-[#0B112E]/95 backdrop-blur-md border-t border-white/15 text-white shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="font-display uppercase text-sm sm:text-base font-bold truncate">
              {product.shortName}
            </div>
            <div className="text-xs text-slate-300 truncate">{configSummary}</div>
          </div>
          <button
            type="button"
            onClick={handleAddToQuote}
            className="shrink-0 inline-flex items-center gap-2 bg-[#DE781E] hover:bg-[#C66613] text-white font-display uppercase tracking-wider text-xs sm:text-sm font-bold px-5 py-2.5 rounded shadow transition-colors cursor-pointer"
          >
            <ClipboardCheck className="w-4 h-4" />
            Add to Quote ({quantity})
          </button>
        </div>
      </div>
    </div>
  );
}
