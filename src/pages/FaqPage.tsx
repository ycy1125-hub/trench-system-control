import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, ChevronDown, Search, Phone, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, FAQ_ITEMS } from '../data/content';

export function FaqPage() {
  const [search, setSearch] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filtered = FAQ_ITEMS.filter(
    (item) =>
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full bg-[#F3F5F8] min-h-screen">
      {/* Header */}
      <section className="bg-[#121A45] text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#F08B33] font-semibold">
            <HelpCircle className="w-4 h-4" />
            Answers for Contractors &amp; Municipalities
          </span>
          <h1 className="font-display uppercase text-4xl sm:text-5xl font-bold tracking-wide">
            Excavation &amp; Trench Box FAQs
          </h1>
          <div className="max-w-lg mx-auto relative pt-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 mt-1" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search OSHA compliance, sizing, stacking, shipping..."
              className="w-full pl-11 pr-4 py-3 rounded-lg bg-white text-[#121A45] text-sm focus:outline-none focus:ring-2 focus:ring-[#DE781E]"
            />
          </div>
        </div>
      </section>

      {/* Accordion List */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-3">
        {filtered.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.question}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#F9FAFC] transition-colors"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#24379A] font-bold">
                    {item.category}
                  </span>
                  <h2 className="font-display uppercase text-lg sm:text-xl font-bold text-[#121A45] mt-0.5">
                    {item.question}
                  </h2>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                    isOpen ? 'rotate-180 text-[#DE781E]' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-6 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}

        {/* Still Have Questions CTA */}
        <div className="mt-10 bg-[#121A45] text-white rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display uppercase text-2xl font-bold">
              Still Have a Specific Jobsite Question?
            </h3>
            <p className="text-sm text-slate-300 mt-1">
              Talk directly to our Winder, GA shoring specialists for sizing or custom specs.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-display uppercase tracking-wider text-sm font-bold px-5 py-3 rounded"
            >
              <Phone className="w-4 h-4 text-[#F08B33]" />
              {COMPANY_INFO.phoneDisplay}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#DE781E] hover:bg-[#C66613] text-white font-display uppercase tracking-wider text-sm font-bold px-5 py-3 rounded"
            >
              Ask Our Team <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
