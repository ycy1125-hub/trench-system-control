import { Link } from 'react-router-dom';
import { CheckCircle2, Wrench, Phone, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/content';
import { SmartImage } from '../components/SmartImage';

export function ServicesPage() {
  return (
    <div className="w-full bg-[#F3F5F8]">
      {/* Header Band */}
      <section className="bg-[#121A45] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#F08B33] font-semibold">
            <Wrench className="w-4 h-4" />
            Winder, Georgia Fabrication &amp; Repair Shop
          </span>
          <h1 className="font-display uppercase text-4xl sm:text-5xl font-bold tracking-wide">
            Custom Shoring Fabrication &amp; Repair Services
          </h1>
          <p className="text-slate-300 text-base leading-relaxed max-w-2xl">
            As the only Southeastern regional manufacturer of underground shoring products, Trench
            System Control builds custom aluminum and steel trench protection and repairs existing
            fleets right in our Georgia facility.
          </p>
        </div>
      </section>

      {/* Detailed Service Rows */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        {SERVICES.map((svc, idx) => (
          <div
            key={svc.id}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div
              className={`lg:col-span-5 relative min-h-[300px] bg-[#121A45] ${
                idx % 2 === 1 ? 'lg:order-2' : ''
              }`}
            >
              <SmartImage
                src={svc.image}
                fallbackSrc={svc.fallbackImage}
                alt={svc.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 bg-[#121A45]/90 text-[#F08B33] text-xs font-mono uppercase font-bold px-3 py-1 rounded">
                {svc.badge}
              </span>
            </div>

            <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center space-y-5">
              <h2 className="font-display uppercase text-3xl font-bold text-[#121A45]">
                {svc.title}
              </h2>
              <p className="text-slate-600 leading-relaxed">{svc.summary}</p>
              <ul className="space-y-2.5">
                {svc.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm font-medium text-[#121A45]">
                    <CheckCircle2 className="w-4 h-4 text-[#DE781E] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-[#DE781E] hover:bg-[#C66613] text-white font-display uppercase tracking-wider text-sm font-bold px-6 py-3 rounded transition-colors"
                >
                  Request Service Quote <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2 bg-[#F3F5F8] hover:bg-[#E5E9F0] text-[#121A45] font-display uppercase tracking-wider text-sm font-bold px-5 py-3 rounded transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#24379A]" />
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
