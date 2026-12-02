import { Link } from 'react-router-dom';
import { FileDown, Check, ArrowRight } from 'lucide-react';
import { PANEL_SIZE_SPECS } from '../data/catalog';
import { COMPANY_INFO } from '../data/content';

export function SpecComparisonTable() {
  return (
    <div className="space-y-8">
      {/* Panel Size Specification Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="bg-[#121A45] text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#F08B33] font-semibold">
              P.E. Certified Corrugated Aluminum
            </span>
            <h3 className="font-display uppercase text-xl font-bold tracking-wide">
              TSC Panel Size &amp; Transport Reference Chart
            </h3>
          </div>
          <a
            href={COMPANY_INFO.brochureUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded bg-white/10 hover:bg-[#DE781E] text-white text-xs font-display uppercase tracking-wider font-bold transition-colors self-start sm:self-auto"
          >
            <FileDown className="w-4 h-4" />
            Download Full Brochure (PDF)
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F3F5F8] border-b border-slate-200 text-xs font-mono uppercase text-slate-600">
                <th className="py-3.5 px-5 font-semibold">Panel Size</th>
                <th className="py-3.5 px-5 font-semibold">Model Code</th>
                <th className="py-3.5 px-5 font-semibold">Handling Profile</th>
                <th className="py-3.5 px-5 font-semibold">Transport</th>
                <th className="py-3.5 px-5 font-semibold">Depth Rating</th>
                <th className="py-3.5 px-5 font-semibold">Primary Applications</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {PANEL_SIZE_SPECS.map((row) => (
                <tr key={row.code} className="hover:bg-[#F9FAFC] transition-colors">
                  <td className="py-4 px-5 font-display text-lg font-bold text-[#121A45] whitespace-nowrap">
                    {row.size}
                  </td>
                  <td className="py-4 px-5 font-mono text-xs font-semibold text-[#24379A] whitespace-nowrap">
                    {row.code}
                  </td>
                  <td className="py-4 px-5 text-slate-700 font-medium whitespace-nowrap">
                    {row.approxPanelWeight}
                  </td>
                  <td className="py-4 px-5 text-slate-700 whitespace-nowrap">{row.transport}</td>
                  <td className="py-4 px-5 font-mono text-xs font-semibold text-emerald-700 whitespace-nowrap">
                    {row.depthRating}
                  </td>
                  <td className="py-4 px-5 text-slate-600 min-w-[240px]">{row.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Aluminum vs Traditional Steel Quick Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border-2 border-[#24379A] bg-[#F6F8FF] p-6">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h4 className="font-display uppercase text-xl font-bold text-[#121A45]">
              TSC Ultra-Light Aluminum Advantage
            </h4>
            <span className="text-[11px] font-mono uppercase bg-[#24379A] text-white px-2.5 py-1 rounded font-semibold">
              Everyday Utility Choice
            </span>
          </div>
          <ul className="space-y-2.5 text-sm text-slate-700">
            {[
              'Hauls disassembled inside a standard pickup truck bed — zero CDL flatbed required',
              'Assembles by 1–2 crew members in minutes with quick-lock spreader pins',
              'Deploys smoothly with mini-excavators & rubber-tire backhoes',
              'Corrosion-resistant corrugated aluminum built to last decades',
              'Stackable up to 12 ft + convertible to 4-sided Shorlock protection',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#DE781E] shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-[#F3F5F8] p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h4 className="font-display uppercase text-xl font-bold text-[#121A45]">
                Need Custom Steel Shoring Instead?
              </h4>
              <span className="text-[11px] font-mono uppercase bg-[#121A45] text-white px-2.5 py-1 rounded font-semibold">
                Built In-House
              </span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Unlike online-only trench box resellers, Trench System Control operates a full
              metal fabrication &amp; welding shop in Winder, Georgia. When heavy civil jobs demand
              custom steel trench shields, stone boxes, or structural repairs to your existing
              fleet, we build and repair them under one roof.
            </p>
          </div>
          <div className="mt-5">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-display uppercase tracking-wider text-sm font-bold text-[#24379A] hover:text-[#DE781E] transition-colors"
            >
              Explore Custom Fabrication &amp; Repair
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
