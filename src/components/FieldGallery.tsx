import { useState } from 'react';
import { X, ZoomIn, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { TSC_MEDIA } from '../data/catalog';
import { SmartImage } from './SmartImage';

interface GalleryPhoto {
  src: string;
  title: string;
  tag: string;
  caption: string;
}

const FIELD_PHOTOS: GalleryPhoto[] = [
  {
    src: TSC_MEDIA.realHeroBox,
    title: 'USA-Made Corrugated Aluminum Shield',
    tag: 'Manufacturing',
    caption: 'Top-down detail of TSC aluminum trench box with reinforced spreader sockets and yellow sling indicators.',
  },
  {
    src: TSC_MEDIA.truckBed,
    title: '4×5 Box Inside Standard Pickup Bed',
    tag: 'Portability',
    caption: 'Disassembled aluminum panels and spreaders load cleanly into a standard pickup — no CDL trailer required.',
  },
  {
    src: TSC_MEDIA.boxThreeQuarter,
    title: 'Assembled Ultra-Light Trench Box',
    tag: 'Standard Line',
    caption: 'Lightweight corrugated aluminum walls engineered for quick 1–2 crew assembly on tight utility jobsites.',
  },
  {
    src: TSC_MEDIA.stackedBox,
    title: 'Stackable Protection Up to 12 Feet',
    tag: 'Deep Trench',
    caption: 'Stack two or more panels vertically for deeper P.E.-certified utility excavations.',
  },
  {
    src: TSC_MEDIA.customSteel,
    title: 'Custom Steel Shoring Fabrication',
    tag: 'Custom Steel',
    caption: 'Heavy-duty custom steel shoring box finished in high-visibility safety yellow, loaded for delivery.',
  },
  {
    src: TSC_MEDIA.shopWelder,
    title: 'Winder, GA Welding & Shoring Repair',
    tag: 'In-House Shop',
    caption: 'Certified aluminum and steel welding in our Georgia shop for custom builds and fleet refurbishment.',
  },
];

export function FieldGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const prevPhoto = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex - 1 + FIELD_PHOTOS.length) % FIELD_PHOTOS.length);
  };

  const nextPhoto = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % FIELD_PHOTOS.length);
  };

  return (
    <section className="bg-white py-16 sm:py-20 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.2em] text-[#DE781E] font-bold">
              <Camera className="w-3.5 h-3.5" />
              Real Equipment &bull; Built in Winder, GA
            </span>
            <h2 className="font-display uppercase text-3xl sm:text-5xl font-bold text-[#121A45] mt-2">
              Shop &amp; Field Photo Gallery
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Inspect actual Trench System Control welds, pickup-bed loading, stacked aluminum
            configurations, and custom steel builds up close.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FIELD_PHOTOS.map((photo, idx) => (
            <button
              key={photo.title}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group relative rounded-xl overflow-hidden bg-[#121A45] aspect-[4/3] text-left shadow-sm hover:shadow-xl transition-all cursor-pointer border border-slate-200"
            >
              <SmartImage
                src={photo.src}
                fallbackSrc={TSC_MEDIA.studioAluminumBox}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B112E]/90 via-[#0B112E]/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
              <span className="absolute top-3 left-3 bg-[#121A45]/90 text-[#F08B33] text-[10px] font-mono uppercase font-bold px-2.5 py-1 rounded">
                {photo.tag}
              </span>
              <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/15 backdrop-blur-xs text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-4 h-4" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <h3 className="font-display uppercase text-lg font-bold tracking-wide">
                  {photo.title}
                </h3>
                <p className="text-xs text-slate-300 mt-0.5 line-clamp-2">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-[80] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#0E163B] rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 text-white">
              <div className="flex items-center gap-2.5">
                <span className="text-[11px] font-mono uppercase bg-[#DE781E] text-white font-bold px-2 py-0.5 rounded">
                  {FIELD_PHOTOS[activeIndex].tag}
                </span>
                <span className="font-display uppercase text-lg font-bold tracking-wide">
                  {FIELD_PHOTOS[activeIndex].title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="p-1.5 rounded hover:bg-white/10 text-white cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center max-h-[68vh]">
              <SmartImage
                src={FIELD_PHOTOS[activeIndex].src}
                fallbackSrc={TSC_MEDIA.studioAluminumBox}
                alt={FIELD_PHOTOS[activeIndex].title}
                className="max-h-[68vh] w-auto object-contain"
              />
              <button
                type="button"
                onClick={prevPhoto}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-[#DE781E] text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextPhoto}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-[#DE781E] text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Next photo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-4 text-sm text-slate-200 flex items-center justify-between gap-4">
              <p>{FIELD_PHOTOS[activeIndex].caption}</p>
              <span className="text-xs font-mono text-slate-400 shrink-0">
                {activeIndex + 1} / {FIELD_PHOTOS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
