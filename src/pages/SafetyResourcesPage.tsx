import { Link } from 'react-router-dom';
import {
  ShieldAlert,
  ShieldCheck,
  FileDown,
  ExternalLink,
  AlertTriangle,
  Sliders,
  CheckCircle2,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import { TSC_MEDIA } from '../data/catalog';
import { SmartImage } from '../components/SmartImage';

export function SafetyResourcesPage() {
  return (
    <div className="w-full bg-[#F3F5F8]">
      {/* Header */}
      <section className="bg-[#121A45] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#F08B33] font-semibold">
            <ShieldCheck className="w-4 h-4" />
            OSHA 29 CFR 1926 Subpart P Compliance Hub
          </span>
          <h1 className="font-display uppercase text-4xl sm:text-5xl font-bold tracking-wide">
            Excavation &amp; Trench Safety Resources
          </h1>
          <p className="text-slate-300 max-w-2xl leading-relaxed">
            Every excavation crew deserves clear, accurate compliance tools. Review the core OSHA
            Subpart P trench rules, download official manuals and TSC&apos;s brochure, and inspect
            our interactive Depth Helper.
          </p>
        </div>
      </section>

      {/* 4 Core OSHA Rules Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              stat: '4 FT',
              title: 'Safe Egress Required',
              desc: 'Ladders, steps, or ramps mandatory at ≥ 4 ft depth, within 25 ft lateral travel.',
            },
            {
              stat: '5 FT',
              title: 'Protective System Rule',
              desc: 'Trench box, shoring, or sloping mandatory at ≥ 5 ft unless entirely stable rock.',
            },
            {
              stat: '2 FT',
              title: 'Spoil Pile Setback',
              desc: 'Keep excavated soil, tools, and heavy materials at least 2 ft back from trench edge.',
            },
            {
              stat: '24"',
              title: 'Max Bottom Clearance',
              desc: 'Shield bottom may sit up to 24" above trench floor (pair with TSC 24" Support Legs).',
            },
          ].map((rule) => (
            <div
              key={rule.title}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-md"
            >
              <div className="font-display text-3xl font-bold text-[#DE781E]">{rule.stat}</div>
              <h2 className="font-display uppercase text-lg font-bold text-[#121A45] mt-1">
                {rule.title}
              </h2>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{rule.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Soil Hazards + Brochure + OSHA 2226 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-7 sm:p-8 space-y-6">
            <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-lg p-4">
              <AlertTriangle className="w-6 h-6 text-[#DE781E] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-display uppercase text-lg font-bold text-[#121A45]">
                  Why Cave-Ins Are So Lethal
                </h2>
                <p className="text-sm text-slate-700 mt-1">
                  One cubic yard of soil can weigh up to <strong>3,000 pounds</strong> — roughly the
                  weight of a passenger car. Even a waist-deep wall collapse exerts crushing chest
                  pressure that makes self-rescue impossible.
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-display uppercase text-2xl font-bold text-[#121A45] mb-3">
                Daily Competent Person Checklist
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {[
                  'Inspect trenches daily before shift start and after every rainstorm or vibration event.',
                  'Classify soil conditions (Type A, Type B, or Type C) and confirm P.E. tabulated data is on site.',
                  'Verify utility locates (811) before digging and support exposed underground conduits.',
                  'Check for atmospheric hazards in excavations > 4 ft where oxygen deficiency or gas may exist.',
                  'Keep workers strictly inside the protective shield — never work outside the box walls.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#24379A] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-3">
              <a
                href={COMPANY_INFO.oshaGuideUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#121A45] hover:bg-[#24379A] text-white font-display uppercase tracking-wider text-xs font-bold px-5 py-3 rounded transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-[#F08B33]" />
                OSHA 2226 Trenching Guide (PDF)
              </a>
              <Link
                to="/configurator"
                className="inline-flex items-center gap-2 bg-[#DE781E] hover:bg-[#C66613] text-white font-display uppercase tracking-wider text-xs font-bold px-5 py-3 rounded transition-colors"
              >
                <Sliders className="w-4 h-4" />
                Open OSHA Depth &amp; Soil Helper
              </Link>
            </div>
          </div>

          {/* Right: TSC Brochure Card */}
          <div className="lg:col-span-5 bg-[#121A45] text-white rounded-2xl overflow-hidden shadow-xl">
            <div className="h-56 bg-[#1C3194] overflow-hidden">
              <SmartImage
                src={TSC_MEDIA.brochurePreview}
                fallbackSrc={TSC_MEDIA.studioAluminumBox}
                alt="Trench System Control Aluminum Trench Box Brochure Preview"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 space-y-4">
              <span className="text-xs font-mono uppercase text-[#F08B33] font-semibold">
                Free Spec &amp; Compliance Handout
              </span>
              <h3 className="font-display uppercase text-2xl font-bold">
                TSC Aluminum Trench Box Brochure
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Includes corrugated panel engineering highlights, S48-84 specs, 12 ft stacking
                overview, 4-sided Shorlock end panels, 24&quot; support legs, and wheel kits.
              </p>
              <a
                href={COMPANY_INFO.brochureUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#DE781E] hover:bg-[#C66613] text-white font-display uppercase tracking-wider text-sm font-bold py-3.5 px-5 rounded transition-colors"
              >
                <FileDown className="w-4 h-4" />
                Download Free Brochure (PDF)
              </a>
            </div>
          </div>
        </div>

        {/* Embedded OSHA Excavation Safety Video */}
        <div
          id="osha-video"
          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 scroll-mt-24"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <span className="text-xs font-mono uppercase text-[#DE781E] font-bold inline-flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5" /> Safety Training Video
              </span>
              <h2 className="font-display uppercase text-2xl sm:text-3xl font-bold text-[#121A45]">
                Excavations in Construction &amp; Trenching Safety
              </h2>
            </div>
          </div>
          <div className="aspect-video w-full rounded-xl overflow-hidden bg-[#0B112E] border border-slate-200">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/6oW0hR3K6vM"
              title="OSHA Excavations in Construction Trench Safety"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
}
