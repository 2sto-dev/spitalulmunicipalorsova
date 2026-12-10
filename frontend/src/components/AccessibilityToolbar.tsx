'use client';

import React, { useState, useEffect } from 'react';
import { Eye, ZoomIn, ZoomOut, Contrast, Sun, Type, RotateCcw, X, SlidersHorizontal } from 'lucide-react';

export default function AccessibilityToolbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState<100 | 110 | 120 | 130>(100);
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [isMonochrome, setIsMonochrome] = useState(false);
  const [isDyslexic, setIsDyslexic] = useState(false);
  const [isUnderlined, setIsUnderlined] = useState(false);

  useEffect(() => {
    // Load from localStorage if present
    const savedContrast = localStorage.getItem('accessibility_contrast') === 'true';
    const savedMonochrome = localStorage.getItem('accessibility_monochrome') === 'true';
    const savedZoom = Number(localStorage.getItem('accessibility_zoom')) || 100;
    const savedDyslexic = localStorage.getItem('accessibility_dyslexic') === 'true';
    const savedUnderlined = localStorage.getItem('accessibility_underlined') === 'true';

    if (savedContrast) applyContrast(true);
    if (savedMonochrome) applyMonochrome(true);
    if ([110, 120, 130].includes(savedZoom)) applyZoom(savedZoom as 110 | 120 | 130);
    if (savedDyslexic) applyDyslexic(true);
    if (savedUnderlined) applyUnderlined(true);
  }, []);

  const applyContrast = (active: boolean) => {
    setIsHighContrast(active);
    document.documentElement.classList.toggle('high-contrast', active);
    localStorage.setItem('accessibility_contrast', String(active));
  };

  const applyMonochrome = (active: boolean) => {
    setIsMonochrome(active);
    document.documentElement.classList.toggle('monochrome', active);
    localStorage.setItem('accessibility_monochrome', String(active));
  };

  const applyZoom = (level: 100 | 110 | 120 | 130) => {
    setZoomLevel(level);
    document.documentElement.classList.remove('text-zoom-110', 'text-zoom-120', 'text-zoom-130');
    if (level !== 100) {
      document.documentElement.classList.add(`text-zoom-${level}`);
    }
    localStorage.setItem('accessibility_zoom', String(level));
  };

  const applyDyslexic = (active: boolean) => {
    setIsDyslexic(active);
    document.documentElement.classList.toggle('dyslexic-mode', active);
    localStorage.setItem('accessibility_dyslexic', String(active));
  };

  const applyUnderlined = (active: boolean) => {
    setIsUnderlined(active);
    document.documentElement.classList.toggle('links-underlined', active);
    localStorage.setItem('accessibility_underlined', String(active));
  };

  const handleReset = () => {
    applyContrast(false);
    applyMonochrome(false);
    applyZoom(100);
    applyDyslexic(false);
    applyUnderlined(false);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#0B2545] px-4 py-3 text-white shadow-xl hover:bg-[#133E68] focus-visible:outline-4 focus-visible:outline-[#139A8C] transition-all"
        aria-label="Deschide instrumentele de accesibilitate"
        aria-expanded={isOpen}
      >
        <Eye className="h-5 w-5 text-[#139A8C]" aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-wider hidden sm:inline">Accesibilitate</span>
      </button>

      {/* Accessibility Drawer / Toolbar Modal */}
      {isOpen && (
        <div
          role="region"
          aria-label="Panou instrumente de accesibilitate conform WCAG 2.1 AA"
          className="fixed bottom-20 right-4 sm:right-6 z-50 w-80 sm:w-96 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:bg-slate-900 dark:border-slate-800 transition-all"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-5 w-5 text-[#139A8C]" aria-hidden="true" />
              <h2 className="text-sm font-bold text-slate-800 dark:text-slate-100 font-serif">
                Accesibilitate Web
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              aria-label="Închide panoul de accesibilitate"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div
            role="toolbar"
            aria-label="Opțiuni de accesibilitate"
            className="mt-4 flex flex-col gap-3"
          >
            {/* Font Zoom Group */}
            <div role="group" aria-label="Mărime font" className="space-y-1.5">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Dimensiune Text</span>
              <div className="grid grid-cols-4 gap-1.5">
                {[100, 110, 120, 130].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => applyZoom(lvl as 100 | 110 | 120 | 130)}
                    aria-pressed={zoomLevel === lvl}
                    className={`rounded-lg py-1.5 text-xs font-bold transition-colors ${
                      zoomLevel === lvl
                        ? 'bg-[#139A8C] text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {lvl}%
                  </button>
                ))}
              </div>
            </div>

            {/* Contrast & Colors Group */}
            <div role="group" aria-label="Contrast și culori" className="grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                onClick={() => applyContrast(!isHighContrast)}
                aria-pressed={isHighContrast}
                className={`flex items-center justify-center gap-2 rounded-lg p-2.5 text-xs font-semibold border transition-all ${
                  isHighContrast
                    ? 'border-yellow-400 bg-black text-yellow-300 shadow'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                <Contrast className="h-4 w-4" aria-hidden="true" />
                Contrast Mare
              </button>

              <button
                type="button"
                onClick={() => applyMonochrome(!isMonochrome)}
                aria-pressed={isMonochrome}
                className={`flex items-center justify-center gap-2 rounded-lg p-2.5 text-xs font-semibold border transition-all ${
                  isMonochrome
                    ? 'border-slate-800 bg-slate-800 text-white shadow'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                <Sun className="h-4 w-4" aria-hidden="true" />
                Tonuri de Gri
              </button>
            </div>

            {/* Dyslexia & Underlines */}
            <div role="group" aria-label="Lizibilitate" className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => applyDyslexic(!isDyslexic)}
                aria-pressed={isDyslexic}
                className={`flex items-center justify-center gap-2 rounded-lg p-2.5 text-xs font-semibold border transition-all ${
                  isDyslexic
                    ? 'border-[#139A8C] bg-[#E6F6F4] text-[#0D7368] font-bold'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                <Type className="h-4 w-4" aria-hidden="true" />
                Font Lizibil
              </button>

              <button
                type="button"
                onClick={() => applyUnderlined(!isUnderlined)}
                aria-pressed={isUnderlined}
                className={`flex items-center justify-center gap-2 rounded-lg p-2.5 text-xs font-semibold border transition-all ${
                  isUnderlined
                    ? 'border-[#139A8C] bg-[#E6F6F4] text-[#0D7368] underline font-bold'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                Subliniere Link
              </button>
            </div>

            {/* Reset Button */}
            <button
              type="button"
              onClick={handleReset}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-slate-100 py-2 text-xs font-medium text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Resetează la setările implicite
            </button>
          </div>
        </div>
      )}
    </>
  );
}
