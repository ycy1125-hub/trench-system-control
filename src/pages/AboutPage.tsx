import { Link } from 'react-router-dom';
import { ShieldCheck, MapPin, Award, Truck, ArrowRight } from 'lucide-react';
import { TSC_MEDIA } from '../data/catalog';
import { COMPANY_INFO, TRUST_METRICS } from '../data/content';
import { SmartImage } from '../components/SmartImage';

export function AboutPage() {
  return (
    <div className="w-full bg-white">
      {/* Hero */}
      <section className="bg-[#121A45] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#F08B33] font-semibold">
              <MapPin className="w-4 h-4" />
              Winder, Georgia &bull; Serving Crews Nationwide
            </span>
            <h1 className="font-display uppercase text-4xl sm:text-5xl font-bold tracking-wide leading-tight">
              The Southeast&apos;s Premier Manufacturer of Underground Shoring Products.
            </h1>
            <p className="text-slate-300 text-base leading-relaxed">
              Trench System Control LLC was founded on a straightforward mission: solve the
              weight, transport, and setup bottlenecks that keep crews from using life-saving
              trench protection on every excavation. With over 20 years of underground shoring
              experience, we fabricate American-made, OSHA-compliant, P.E.-certified aluminum
              trench boxes built for real-world utility, plumbing, and municipal crews.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-white/15 shadow-2xl aspect-[4/3] bg-[#0B112E]">
              <SmartImage
                src={TSC_MEDIA.facilityTrailer}
                fallbackSrc={TSC_MEDIA.studioAluminumBox}
                alt="Trench System Control aluminum trench boxes loaded for dispatch"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="bg-[#24379A] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {TRUST_METRICS.map((m) => (
            <div key={m.label}>
              <div className="font-display text-3xl font-bold text-[#F08B33]">{m.value}</div>
              <div className="text-xs sm:text-sm text-blue-100 mt-1">{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Core Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: ShieldCheck,
              title: 'Safety & Engineering First',
              desc: 'Every TSC corrugated aluminum trench box meets or exceeds OSHA 29 CFR 1926 Subpart P and ships with P.E.-certified tabulated data rated up to 12 feet deep.',
            },
            {
              icon: Award,
              title: 'Regional Craftsmanship, Local Service',
              desc: 'As the only Southeastern regional manufacturer of underground shoring products, you work directly with the people who fabricate your equipment — never a call-center broker.',
            },
            {
              icon: Truck,
              title: 'Nationwide Delivery & Fleet Support',
              desc: 'Whether you are picking up in Winder, GA or equipping municipal utility crews across the country, we deliver fast freight quotes, custom builds, and full shoring repairs.',
            },
          ].map((pillar) => (
            <div
              key={pillar.title}
              className="bg-[#F3F5F8] rounded-xl p-7 border border-slate-200 space-y-3"
            >
              <div className="w-12 h-12 rounded-lg bg-[#121A45] text-[#F08B33] flex items-center justify-center">
                <pillar.icon className="w-6 h-6" />
              </div>
              <h2 className="font-display uppercase text-2xl font-bold text-[#121A45]">
                {pillar.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>

        {/* Facility CTA */}
        <div className="mt-14 bg-[#121A45] text-white rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-xs font-mono uppercase text-[#F08B33] font-semibold">
              {COMPANY_INFO.fullAddress}
            </div>
            <h3 className="font-display uppercase text-3xl font-bold mt-1">
              Talk Directly With Our Georgia Manufacturing Team
            </h3>
            <p className="text-sm text-slate-300 mt-1">
              Standard boxes, custom aluminum/steel designs, or fleet shoring repair — we are ready to help.
            </p>
          </div>
          <Link
            to="/contact"
            className="shrink-0 inline-flex items-center gap-2 bg-[#DE781E] hover:bg-[#C66613] text-white font-display uppercase tracking-wider text-sm font-bold px-7 py-4 rounded transition-colors"
          >
            Contact Us Today <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
