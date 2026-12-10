'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Camera, X, ZoomIn } from 'lucide-react';
import type { GalleryCategory, GalleryPhoto } from '@/types/hospital';

interface PhotoGallerySectionProps {
  categories: GalleryCategory[];
  photos: GalleryPhoto[];
}

export default function PhotoGallerySection({ categories, photos }: PhotoGallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('toate');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  const filtered = activeCategory === 'toate'
    ? photos
    : photos.filter((item) => item.category_slug === activeCategory);

  return (
    <section id="galerie" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 text-[#0D7368] px-3.5 py-1 text-xs font-bold mb-3 border border-teal-200">
            <Camera className="h-3.5 w-3.5 text-[#139A8C]" />
            <span>Galerie Foto Oficială • Spitalul Municipal Orșova</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#0B2545]">
            Dotări, Bloc Operator & Echipa Medicală
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Facilitățile medicale reale ale Spitalului Municipal Orșova: clădirea sediului, echipa de cadre medicale, blocul operator chirurgical cu lămpi scialitice moderne, aparatura de diagnostic, laboratorul și saloanele pacienților.
          </p>
        </div>

        {/* Dynamic Category Filters */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory('toate')}
            className={`rounded-xl px-5 py-2 text-xs sm:text-sm font-semibold transition-all ${
              activeCategory === 'toate'
                ? 'bg-[#0B2545] text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
            }`}
          >
            Toate Imaginile ({photos.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setActiveCategory(cat.slug)}
              className={`rounded-xl px-5 py-2 text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === cat.slug
                  ? 'bg-[#0B2545] text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedPhoto(item)}
              className="group cursor-pointer overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:border-[#139A8C]/50 transition-all duration-300"
            >
              <div className="relative h-60 w-full overflow-hidden bg-slate-900">
                {item.image_url && (
                  <Image
                    src={item.image_url}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                <div className="absolute top-3 left-3">
                  <span className="rounded-full bg-[#0B2545]/80 backdrop-blur-xs px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-teal-300 border border-teal-500/30">
                    {item.tag}
                  </span>
                </div>

                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="p-2 rounded-full bg-white/20 backdrop-blur-xs text-white">
                    <ZoomIn className="h-4 w-4" />
                  </div>
                </div>

                <div className="absolute bottom-0 inset-x-0 p-4 text-white">
                  <h3 className="text-sm font-bold font-serif leading-snug group-hover:text-teal-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-slate-300 line-clamp-2 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedPhoto && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm transition-all"
            onClick={() => setSelectedPhoto(null)}
          >
            <div
              className="relative max-w-4xl w-full rounded-2xl bg-slate-900 overflow-hidden border border-slate-800 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors"
                aria-label="Închide fotografia"
              >
                <X className="h-6 w-6" />
              </button>

              {selectedPhoto.image_url && (
                <div className="relative h-[65vh] w-full bg-black flex items-center justify-center">
                  <Image
                    src={selectedPhoto.image_url}
                    alt={selectedPhoto.title}
                    fill
                    sizes="(max-width: 1280px) 95vw, 1200px"
                    className="object-contain"
                    priority
                  />
                </div>
              )}

              <div className="p-6 bg-slate-900 text-white">
                <span className="text-xs font-bold uppercase tracking-wider text-[#139A8C]">
                  {selectedPhoto.tag}
                </span>
                <h3 className="text-xl font-bold font-serif text-white mt-0.5">
                  {selectedPhoto.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  {selectedPhoto.description}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
