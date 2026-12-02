import { Sliders } from 'lucide-react';
import { TrenchConfigurator } from '../components/TrenchConfigurator';
import { SpecComparisonTable } from '../components/SpecComparisonTable';

export function ConfiguratorPage() {
  return (
    <div className="w-full">
      <section className="bg-[#121A45] industrial-grid-bg text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#F08B33] font-semibold">
              <Sliders className="w-4 h-4" />
              Interactive Shoring Configurator
            </span>
            <h1 className="font-display uppercase text-4xl sm:text-5xl font-bold tracking-wide">
              Build Your Complete Aluminum Trench Box
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Dial in your trench depth and soil classification for instant OSHA Subpart P guidance,
              select your panel footprint and spreader system, and bundle guaranteed-fit accessories
              in one quote submission.
            </p>
          </div>
          <TrenchConfigurator />
        </div>
      </section>

      <section className="bg-[#F3F5F8] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SpecComparisonTable />
        </div>
      </section>
    </div>
  );
}
