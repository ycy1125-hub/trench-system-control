import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, Calendar, CheckCircle2, ArrowRight, X } from 'lucide-react';
import { CLASSROOM_ARTICLES, type ClassroomArticle } from '../data/content';
import { SmartImage } from '../components/SmartImage';

export function ClassroomPage() {
  const [activeArticle, setActiveArticle] = useState<ClassroomArticle | null>(null);

  return (
    <div className="w-full bg-[#F3F5F8] min-h-screen">
      {/* Header */}
      <section className="bg-[#121A45] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#F08B33] font-semibold">
            <BookOpen className="w-4 h-4" />
            Field Knowledge &amp; Excavation Best Practices
          </span>
          <h1 className="font-display uppercase text-4xl sm:text-5xl font-bold tracking-wide">
            Trench Box Classroom
          </h1>
          <p className="text-slate-300 max-w-2xl leading-relaxed">
            Practical, plain-English guides written for utility foremen, municipal supervisors,
            plumbers, and excavation safety managers.
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CLASSROOM_ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col"
            >
              <div className="relative h-56 bg-[#121A45] overflow-hidden">
                <SmartImage
                  src={article.image}
                  fallbackSrc={article.fallbackImage}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 bg-[#121A45]/90 text-[#F08B33] text-[11px] font-mono uppercase font-bold px-2.5 py-1 rounded">
                  {article.category}
                </span>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-4 text-xs text-slate-500 mb-2">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {article.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {article.readTime}
                    </span>
                  </div>
                  <h2 className="font-display uppercase text-2xl font-bold text-[#121A45] leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="inline-flex items-center gap-2 font-display uppercase tracking-wider text-sm font-bold text-[#DE781E] hover:text-[#121A45] transition-colors self-start pt-2 cursor-pointer"
                >
                  Read Full Guide <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[88vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-[#121A45] text-white px-6 py-4 flex items-center justify-between z-10">
              <span className="text-xs font-mono uppercase text-[#F08B33] font-semibold">
                {activeArticle.category} &bull; {activeArticle.readTime}
              </span>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="p-1.5 rounded hover:bg-white/10 text-white cursor-pointer"
                aria-label="Close Article"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display uppercase text-3xl font-bold text-[#121A45] leading-tight">
                  {activeArticle.title}
                </h2>
                <p className="text-xs text-slate-500 mt-2">Published {activeArticle.date}</p>
              </div>

              <div className="rounded-xl overflow-hidden h-64 bg-[#121A45]">
                <SmartImage
                  src={activeArticle.image}
                  fallbackSrc={activeArticle.fallbackImage}
                  alt={activeArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-5">
                {activeArticle.sections.map((sec) => (
                  <div key={sec.heading}>
                    <h3 className="font-display uppercase text-xl font-bold text-[#121A45]">
                      {sec.heading}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-700 mt-1.5 leading-relaxed">
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="bg-[#F3F5F8] rounded-xl p-5 border border-slate-200 space-y-2.5">
                <div className="font-display uppercase text-sm font-bold text-[#24379A] tracking-wider">
                  Key Field Takeaways
                </div>
                {activeArticle.keyTakeaways.map((kt) => (
                  <div key={kt} className="flex items-start gap-2 text-sm text-[#121A45]">
                    <CheckCircle2 className="w-4 h-4 text-[#DE781E] shrink-0 mt-0.5" />
                    <span>{kt}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <Link
                  to="/configurator"
                  onClick={() => setActiveArticle(null)}
                  className="inline-flex items-center gap-2 bg-[#DE781E] hover:bg-[#C66613] text-white font-display uppercase tracking-wider text-sm font-bold px-6 py-3 rounded transition-colors"
                >
                  Configure Your Trench Box <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="text-sm font-semibold text-slate-600 hover:text-[#121A45] cursor-pointer"
                >
                  Close Article
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
