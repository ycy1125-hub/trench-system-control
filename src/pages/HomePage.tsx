import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Phone,
  ShieldCheck,
  Sliders,
  Truck,
  Wrench,
  FileDown,
  CheckCircle2,
  Play,
  MapPin,
} from 'lucide-react';
import { TSC_MEDIA } from '../data/catalog';
import { COMPANY_INFO, INDUSTRIES_SERVED, SERVICES, TRUST_METRICS } from '../data/content';
import { TrenchConfigurator } from '../components/TrenchConfigurator';
import { SpecComparisonTable } from '../components/SpecComparisonTable';
import { SmartImage } from '../components/SmartImage';
import { FieldGallery } from '../components/FieldGallery';

export function HomePage() {
  return (
    <div className="w-full">
      {/* 1. HERO SECTION — Cinematic industrial photography with deep navy atmosphere */}
      <section className="relative bg-[#0B112E] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={TSC_MEDIA.heroStudio}
            alt="Utility crew deploying an ultra-lightweight aluminum trench box with a compact excavator"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B112E]/95 via-[#121A45]/80 to-[#121A45]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B112E] via-transparent to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-xs text-xs font-mono uppercase tracking-wider text-[#F08B33] font-semibold">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              Made in Georgia &bull; OSHA &amp; P.E. Certified &bull; Nationwide Shipping
            </div>

            <h1 className="font-display uppercase text-4xl sm:text-6xl lg:text-[4.1rem] font-bold tracking-tight leading-[1.03] text-white">
              OSHA-Compliant Aluminum Trench Boxes.
            </h1>

            <p className="text-base sm:text-xl text-slate-200 leading-relaxed max-w-xl">
              <strong className="text-white">Rapidly deployable. Incredibly light. Impressively strong.</strong>{' '}
              American-made corrugated aluminum shields that haul in a pickup truck bed, assemble
              in minutes, and protect your crew up to 12 feet deep.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#configurator"
                className="inline-flex items-center justify-center gap-2 bg-[#DE781E] hover:bg-[#C66613] text-white font-display uppercase tracking-wider text-base font-bold px-7 py-4 rounded shadow-xl transition-colors"
              >
                <Sliders className="w-4 h-4" />
                Build Your Trench Box
              </a>
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-display uppercase tracking-wider text-base font-bold px-7 py-4 rounded backdrop-blur-xs transition-colors"
              >
                Shop All Products
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-sm text-slate-300">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 font-semibold text-white hover:text-[#F08B33] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#DE781E]" />
                Direct Factory Sales: {COMPANY_INFO.phoneDisplay}
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Customer Satisfaction Guaranteed
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST METRICS BAR — Immediate engineering & manufacturing authority */}
      <section className="bg-[#0B112E] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center lg:text-left">
            {TRUST_METRICS.map((m) => (
              <div
                key={m.label}
                className="flex flex-col lg:flex-row lg:items-center gap-1.5 lg:gap-4 lg:border-r last:border-r-0 border-white/10 lg:pr-6"
              >
                <span className="font-display text-2xl sm:text-3xl font-bold text-[#F08B33] tracking-wide">
                  {m.value}
                </span>
                <span className="text-xs sm:text-sm text-slate-300 font-medium leading-snug">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE COBALT BLUE 3-COLUMN STUDIO SHOWCASE (Inspired by Allen Trench Safety, elevated with seamless studio renders) */}
      <section className="bg-[#1C3194] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#F08B33] font-semibold">
              American-Made Shoring Systems
            </span>
            <h2 className="font-display uppercase text-3xl sm:text-5xl font-bold tracking-wide mt-2">
              Engineered for Speed, Strength &amp; OSHA Compliance
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <Link
              to="/products/aluminum-trench-boxes"
              className="group flex flex-col items-center text-center rounded-xl bg-[#24379A]/60 hover:bg-[#24379A] border border-white/15 p-6 transition-all hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="w-full h-56 flex items-center justify-center overflow-hidden rounded-lg bg-[#1C3194]">
                <img
                  src={TSC_MEDIA.studioAluminumBox}
                  alt="Ultra-Light Aluminum Trench Boxes"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-display uppercase text-2xl font-bold tracking-wide mt-5 group-hover:text-[#F08B33] transition-colors">
                Ultra-Light Aluminum Trench Boxes
              </h3>
              <p className="text-sm text-blue-100 mt-2 leading-relaxed">
                Corrugated aluminum panels in 2x5&apos; to 4x10&apos; footprints. Stackable up to
                12 ft deep and light enough for pickup-bed transport.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-display uppercase tracking-wider font-bold text-[#F08B33]">
                View Sizes &amp; Specs <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>

            {/* Card 2 */}
            <Link
              to="/products/shorlock-end-panel"
              className="group flex flex-col items-center text-center rounded-xl bg-[#24379A]/60 hover:bg-[#24379A] border border-white/15 p-6 transition-all hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="w-full h-56 flex items-center justify-center overflow-hidden rounded-lg bg-[#1C3194]">
                <img
                  src={TSC_MEDIA.studio4Sided}
                  alt="4-Sided Shorlock End Panel Systems"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-display uppercase text-2xl font-bold tracking-wide mt-5 group-hover:text-[#F08B33] transition-colors">
                4-Sided Shorlock Shield Systems
              </h3>
              <p className="text-sm text-blue-100 mt-2 leading-relaxed">
                Add locking aluminum Shorlock End Panels for full 360-degree enclosure around
                manholes, valve vaults, and loose Type C soils.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-display uppercase tracking-wider font-bold text-[#F08B33]">
                Explore 4-Sided Protection <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>

            {/* Card 3 */}
            <Link
              to="/products?category=accessories"
              className="group flex flex-col items-center text-center rounded-xl bg-[#24379A]/60 hover:bg-[#24379A] border border-white/15 p-6 transition-all hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="w-full h-56 flex items-center justify-center overflow-hidden rounded-lg bg-[#1C3194]">
                <img
                  src={TSC_MEDIA.studioAccessories}
                  alt="Spreaders, 24-inch Support Legs, Wheel Kits, Lifting Slings and Pins"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-display uppercase text-2xl font-bold tracking-wide mt-5 group-hover:text-[#F08B33] transition-colors">
                Spreaders &amp; OSHA Accessories
              </h3>
              <p className="text-sm text-blue-100 mt-2 leading-relaxed">
                Fixed &amp; adjustable spreaders (20&quot;–96&quot;), 24&quot; support legs, 60&quot;/72&quot;
                wheel kits, lifting slings, and OEM replacement pins.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-display uppercase tracking-wider font-bold text-[#F08B33]">
                Browse All Accessories <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. WHY TSC ALUMINUM TRENCH BOXES — 50/50 Diagonal-Clipped Split with Real Pickup-Bed Photo */}
      <section className="bg-[#F3F5F8] overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 px-4 sm:px-6 lg:px-8 py-16 lg:py-24 flex flex-col justify-center space-y-5">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#DE781E] font-bold">
              Why Trench System Control?
            </span>
            <h2 className="font-display uppercase text-3xl sm:text-5xl font-bold text-[#121A45] leading-tight">
              Every Day Without Proper Shoring Puts Your Crew &amp; Business at Risk.
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Just <strong>one cubic yard of soil weighs up to 3,000 lbs</strong> — as much as a
              car. OSHA 29 CFR 1926 Subpart P mandates protective systems in every trench 5 feet
              or deeper, yet heavy steel boxes often force delays, crane rentals, and costly
              downtime.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Trench System Control solves that problem at the source. Our ultra-lightweight,
              American-made corrugated aluminum trench boxes load flat in a{' '}
              <strong>standard pickup truck bed</strong>, assemble in minutes, and give your crew
              instant P.E.-certified protection on every single dig.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                'Hauls in a standard pickup truck bed',
                'Deploys with a mini-excavator or backhoe',
                'P.E. certified for trenches up to 12 ft',
                'Only Southeastern regional manufacturer',
              ].map((bullet) => (
                <div
                  key={bullet}
                  className="flex items-center gap-2 text-sm font-semibold text-[#121A45]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#DE781E] shrink-0" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-4">
              <a
                href={COMPANY_INFO.brochureUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#24379A] hover:bg-[#121A45] text-white font-display uppercase tracking-wider text-sm font-bold px-6 py-3.5 rounded transition-colors"
              >
                <FileDown className="w-4 h-4" />
                Download Free Brochure
              </a>
              <Link
                to="/safety-resources"
                className="inline-flex items-center gap-2 border-2 border-[#121A45] text-[#121A45] hover:bg-[#121A45] hover:text-white font-display uppercase tracking-wider text-sm font-bold px-6 py-3.5 rounded transition-colors"
              >
                OSHA Safety Guide
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[360px] lg:min-h-[540px]">
            <div className="w-full h-full clip-diagonal-left overflow-hidden relative bg-[#121A45]">
              <SmartImage
                src={TSC_MEDIA.truckBed}
                fallbackSrc={TSC_MEDIA.studioAluminumBox}
                alt="Disassembled 4x5 TSC Aluminum Trench Box loaded cleanly in a pickup truck bed"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B112E]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 lg:left-16 right-6 bg-[#0B112E]/90 backdrop-blur-xs border border-white/15 rounded-lg p-4 text-white flex items-center gap-3.5">
                <Truck className="w-8 h-8 text-[#DE781E] shrink-0" />
                <div>
                  <div className="font-display uppercase text-base font-bold tracking-wide">
                    Real Jobsite Portability — 4&apos; × 5&apos; Box in a Pickup Bed
                  </div>
                  <div className="text-xs text-slate-300">
                    Skip the flatbed trailer and CDL driver. Roll straight to emergency utility digs.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE TRENCH BOX CONFIGURATOR & OSHA DEPTH HELPER (Our killer edge over Allen Trench Safety!) */}
      <section
        id="configurator"
        className="bg-[#121A45] industrial-grid-bg py-16 sm:py-24 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#F08B33] font-semibold">
              <Sliders className="w-3.5 h-3.5" />
              Interactive Shoring Builder
            </span>
            <h2 className="font-display uppercase text-3xl sm:text-5xl font-bold text-white tracking-wide mt-2">
              Every Job Is Different. Build Your Exact Trench Box.
            </h2>
            <p className="text-slate-300 mt-3 text-sm sm:text-base">
              Pick your panel footprint, fixed or adjustable spreaders, and guaranteed-compatible
              OSHA accessories in 30 seconds — then send your complete build straight to our Winder,
              GA team for a factory-direct quote.
            </p>
          </div>

          <TrenchConfigurator />
        </div>
      </section>

      {/* 6. SCANNABLE SPECIFICATION CHART & ALUMINUM VS STEEL COMPARISON */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#DE781E] font-bold">
              Transparent Engineering Specs
            </span>
            <h2 className="font-display uppercase text-3xl sm:text-4xl font-bold text-[#121A45] mt-2">
              Compare All 5 TSC Aluminum Trench Box Sizes
            </h2>
          </div>
          <SpecComparisonTable />
        </div>
      </section>

      {/* 7. FIELD DEPLOYMENT & 4-STEP QUOTE PROCESS (Cobalt Blue Band — upgrading Allen's Video Band) */}
      <section className="bg-[#24379A] text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Real Field & Equipment Photo Showcase + OSHA Video Link */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded-xl overflow-hidden shadow-2xl border border-white/15 aspect-video bg-[#0B112E]">
              <SmartImage
                src={TSC_MEDIA.realHeroBox}
                fallbackSrc={TSC_MEDIA.heroStudio}
                alt="Top-down view of TSC Made-in-USA corrugated aluminum trench box with yellow lifting indicators"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#0B112E]/45 flex flex-col items-center justify-center p-6 text-center">
                <Link
                  to="/safety-resources#osha-video"
                  className="group w-16 h-16 rounded-full bg-[#DE781E] hover:bg-[#F08B33] flex items-center justify-center shadow-2xl transition-transform hover:scale-105 mb-3"
                  aria-label="Watch Excavation Safety Training Video"
                >
                  <Play className="w-7 h-7 text-white fill-white ml-1" />
                </Link>
                <span className="font-display uppercase text-xl font-bold tracking-wide">
                  Watch OSHA Excavation Safety Briefing
                </span>
                <span className="text-xs text-blue-100 mt-1">
                  Plus real TSC shop &amp; field deployment gallery
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { src: TSC_MEDIA.boxFront, label: 'Corrugated Wall Strength' },
                { src: TSC_MEDIA.stackedBox, label: 'Stackable to 12 ft' },
                { src: TSC_MEDIA.facilityTrailer, label: 'Nationwide Dispatch' },
              ].map((tile) => (
                <div
                  key={tile.label}
                  className="relative rounded-lg overflow-hidden aspect-[4/3] border border-white/15 bg-[#121A45]"
                >
                  <SmartImage
                    src={tile.src}
                    fallbackSrc={TSC_MEDIA.studioAluminumBox}
                    alt={tile.label}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2">
                    <span className="text-[11px] font-semibold text-white">{tile.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: 4-Step Quote Process */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#F08B33] font-semibold">
              Shoring Wasn&apos;t Meant to Be This Easy
            </span>
            <h2 className="font-display uppercase text-3xl sm:text-5xl font-bold leading-tight">
              From Configuration to Jobsite Delivery in 4 Simple Steps.
            </h2>
            <div className="space-y-4">
              {[
                {
                  num: '01',
                  title: 'Select Panel Size & Spreader Width',
                  desc: "Choose from 2'×5' to 4'×10' panels and fixed, adjustable, or custom spreaders.",
                },
                {
                  num: '02',
                  title: 'Bundle Compatible OSHA Accessories',
                  desc: 'Add Shorlock end panels, 24" support legs, wheel kits, lifting slings, or spare pins.',
                },
                {
                  num: '03',
                  title: 'Submit Your Quote Cart in One Click',
                  desc: 'Review your configured items and include your delivery ZIP or custom shop specs.',
                },
                {
                  num: '04',
                  title: 'Fast Manufacturer Response & Dispatch',
                  desc: 'Our Winder, GA team replies promptly with factory-direct pricing and lead times.',
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="flex items-start gap-4 bg-white/10 border border-white/15 rounded-lg p-4"
                >
                  <span className="font-display text-2xl font-bold text-[#F08B33] leading-none shrink-0">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="font-display uppercase text-lg font-bold tracking-wide">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-blue-100 mt-0.5">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#DE781E] hover:bg-[#C66613] text-white font-display uppercase tracking-wider text-sm font-bold px-6 py-3.5 rounded shadow-lg transition-colors"
              >
                Start a Quote Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/classroom"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-display uppercase tracking-wider text-sm font-bold px-6 py-3.5 rounded transition-colors"
              >
                Visit Trench Box Classroom
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CUSTOM FABRICATION & SHORING REPAIR (TSC's Unique Edge Over Allen Trench Safety) */}
      <section className="bg-[#F3F5F8] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.2em] text-[#DE781E] font-bold">
                <Wrench className="w-3.5 h-3.5" />
                In-House Manufacturing &amp; Shop Services
              </span>
              <h2 className="font-display uppercase text-3xl sm:text-5xl font-bold text-[#121A45] mt-2">
                Custom Shoring Fabrication &amp; Repair
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-display uppercase tracking-wider text-sm font-bold text-[#24379A] hover:text-[#DE781E] transition-colors"
            >
              View All Shop Capabilities <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {SERVICES.map((svc) => (
              <div
                key={svc.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-shadow flex flex-col"
              >
                <div className="relative h-56 bg-[#121A45] overflow-hidden">
                  <SmartImage
                    src={svc.image}
                    fallbackSrc={svc.fallbackImage}
                    alt={svc.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-[#121A45]/90 text-[#F08B33] text-[11px] font-mono uppercase font-bold px-2.5 py-1 rounded">
                    {svc.badge}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-display uppercase text-2xl font-bold text-[#121A45] leading-snug">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">{svc.summary}</p>
                  </div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 font-display uppercase tracking-wider text-xs font-bold text-[#DE781E] hover:text-[#121A45] transition-colors pt-2"
                  >
                    Request Custom / Repair Estimate <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8.5. REAL SHOP & FIELD PHOTO GALLERY WITH LIGHTBOX */}
      <FieldGallery />

      {/* 9. INDUSTRIES SERVED & BOTTOM CONVERSION BAND */}
      <section className="bg-[#121A45] text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.2em] text-[#7BB6F0] font-semibold">
              <MapPin className="w-3.5 h-3.5 text-[#DE781E]" />
              Built in Winder, GA &bull; Serving Private &amp; Municipal Crews Nationwide
            </span>
            <h2 className="font-display uppercase text-3xl sm:text-5xl font-bold tracking-wide leading-tight">
              Offering Trench Boxes for Plumbers, Municipalities, Utility Companies &amp; Underground Contractors.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES_SERVED.map((ind) => (
              <div
                key={ind.title}
                className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-colors"
              >
                <h3 className="font-display uppercase text-lg font-bold text-[#F08B33] tracking-wide">
                  {ind.title}
                </h3>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">{ind.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-[#24379A] to-[#1A2D85] border border-white/15 rounded-2xl p-8 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left">
              <h3 className="font-display uppercase text-2xl sm:text-4xl font-bold tracking-wide">
                Ready for Factory-Direct Aluminum Shoring Pricing?
              </h3>
              <p className="text-blue-100 mt-1.5 text-sm sm:text-base">
                Speak directly with our Georgia shoring team — no middleman markups, fast nationwide freight quotes.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3.5 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#DE781E] hover:bg-[#C66613] text-white font-display uppercase tracking-wider text-base font-bold px-7 py-4 rounded shadow-xl transition-colors"
              >
                Get a Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 bg-[#0B112E] hover:bg-black text-white font-display uppercase tracking-wider text-base font-bold px-6 py-4 rounded border border-white/20 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#F08B33]" />
                {COMPANY_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
