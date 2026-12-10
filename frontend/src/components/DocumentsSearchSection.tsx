'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  FileText,
  Download,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { fetchDocumentsClient } from '@/lib/api';
import type { DocumentFacets, PaginatedDocuments } from '@/types/hospital';

interface DocumentsSearchSectionProps {
  initialPage: PaginatedDocuments;
  facets: DocumentFacets;
}

const badgeColorMap: Record<string, string> = {
  blue: 'bg-blue-50 text-blue-700',
  purple: 'bg-purple-50 text-purple-700',
  amber: 'bg-amber-50 text-amber-700',
  emerald: 'bg-emerald-50 text-emerald-700',
  teal: 'bg-teal-50 text-teal-700',
  slate: 'bg-slate-100 text-slate-700',
};

export default function DocumentsSearchSection({ initialPage, facets }: DocumentsSearchSectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('toate');
  const [selectedYear, setSelectedYear] = useState<string>('toate');
  const [currentPage, setCurrentPage] = useState<number>(initialPage.current_page || 1);
  const [pageData, setPageData] = useState<PaginatedDocuments>(initialPage);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsLoading(true);
      setErrorMsg(null);
      try {
        const result = await fetchDocumentsClient({
          page: currentPage,
          pageSize: 12,
          category: selectedCategory,
          year: selectedYear,
          search: searchTerm,
          signal: controller.signal,
        });
        setPageData(result);
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        setErrorMsg('Nu s-au putut încărca documentele de la server.');
      } finally {
        setIsLoading(false);
      }
    }, 220);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchTerm, selectedCategory, selectedYear, currentPage]);

  const handleFilterChange = (setter: (v: string) => void, val: string) => {
    setter(val);
    setCurrentPage(1);
  };

  const docs = pageData.results || [];
  const totalPages = pageData.total_pages || 1;
  const totalCount = pageData.count || 0;
  const formattedTotal = facets.total_documents.toLocaleString('ro-RO');
  const minYear = facets.years.length > 0 ? Math.min(...facets.years) : 2015;
  const maxYear = facets.years.length > 0 ? Math.max(...facets.years) : 2026;

  return (
    <section id="documente" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 text-emerald-800 px-3 py-1 text-xs font-bold mb-3">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            <span>Arhivă Oficială Conectată • {formattedTotal} Documente PDF Indexate</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#0B2545]">
            Documente Oficiale, Gărzi & Transparență
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Toate documentele din arhivele Spitalului Municipal Orșova ({minYear}–{maxYear}) sunt gestionate dinamic prin backend și disponibile pentru căutare și descărcare instantanee.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="mt-10 rounded-2xl bg-white p-4 sm:p-6 shadow-sm border border-slate-200">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder={`Caută în cele ${formattedTotal} documente (ex: garzi, meniu, medicamente, nume medic)...`}
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:border-[#139A8C] focus:outline-hidden"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
              <Filter className="h-4 w-4 text-slate-400 shrink-0 hidden sm:block" />
              <select
                value={selectedCategory}
                onChange={(e) => handleFilterChange(setSelectedCategory, e.target.value)}
                className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-xs text-slate-700 focus:bg-white focus:border-[#139A8C] focus:outline-hidden"
                aria-label="Filtrează după categorie"
              >
                <option value="toate">Toate Categoriile ({formattedTotal})</option>
                {facets.categories.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name} ({cat.documents_count})
                  </option>
                ))}
              </select>

              <select
                value={selectedYear}
                onChange={(e) => handleFilterChange(setSelectedYear, e.target.value)}
                className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-xs text-slate-700 focus:bg-white focus:border-[#139A8C] focus:outline-hidden"
                aria-label="Filtrează după an"
              >
                <option value="toate">
                  Toți Anii ({minYear}-{maxYear})
                </option>
                {facets.years.map((yr) => (
                  <option key={yr} value={String(yr)}>
                    Anul {yr}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
            <span className="flex items-center gap-2">
              {isLoading && <Loader2 className="h-3.5 w-3.5 animate-spin text-[#139A8C]" />}
              <span>
                Afișate <strong>{docs.length}</strong> din <strong>{totalCount}</strong> documente găsite
              </span>
            </span>
            <span>
              Pagina <strong>{currentPage}</strong> din <strong>{totalPages}</strong>
            </span>
          </div>
        </div>

        {errorMsg && (
          <div className="mt-4 rounded-xl bg-red-50 border border-red-200 p-4 text-xs text-red-700">
            {errorMsg}
          </div>
        )}

        {/* Documents Table */}
        <div className="mt-6 rounded-2xl bg-white shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100/75 border-b border-slate-200 text-slate-700 uppercase tracking-wider font-semibold">
                  <th scope="col" className="py-3.5 px-4 sm:px-6">Titlu Document / Fișier</th>
                  <th scope="col" className="py-3.5 px-4">Categorie</th>
                  <th scope="col" className="py-3.5 px-4">An</th>
                  <th scope="col" className="py-3.5 px-4 text-right">Descărcare PDF</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {docs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 sm:px-6">
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-red-50 text-red-600 shrink-0 mt-0.5">
                          <FileText className="h-4 w-4" />
                        </div>
                        <div>
                          {doc.file_url ? (
                            <a
                              href={doc.file_url}
                              download
                              className="font-bold text-slate-800 hover:text-[#139A8C] transition-colors leading-snug block"
                            >
                              {doc.title}
                            </a>
                          ) : (
                            <span className="font-bold text-slate-800 leading-snug block">{doc.title}</span>
                          )}
                          <span className="text-[11px] text-slate-400 mt-0.5 block truncate max-w-md">
                            {doc.original_filename} • {doc.file_size_display}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                          badgeColorMap[doc.badge_color] || badgeColorMap.slate
                        }`}
                      >
                        {doc.category_name}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 font-semibold">{doc.year}</td>
                    <td className="py-3.5 px-4 text-right">
                      {doc.file_url && (
                        <a
                          href={doc.file_url}
                          download
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B2545] hover:bg-[#139A8C] text-white px-3 py-1.5 font-bold text-xs transition-colors shadow-xs"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Descarcă PDF</span>
                        </a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {!isLoading && docs.length === 0 && (
            <div className="p-12 text-center text-slate-500 text-sm">
              Niciun document nu corespunde criteriilor de căutare. Încercați alt termen sau resetați filtrele.
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-between p-4 border-t border-slate-200 bg-slate-50 text-xs">
              <button
                type="button"
                disabled={currentPage <= 1 || isLoading}
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-semibold text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100 transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Anterior</span>
              </button>

              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(totalPages, 7) }, (_, idx) => {
                  let pageNum = idx + 1;
                  if (totalPages > 7 && currentPage > 4) {
                    pageNum = currentPage - 3 + idx;
                    if (pageNum > totalPages) pageNum = totalPages - (6 - idx);
                  }
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      disabled={isLoading}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`h-8 w-8 rounded-lg font-bold transition-colors ${
                        currentPage === pageNum
                          ? 'bg-[#139A8C] text-white'
                          : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                disabled={currentPage >= totalPages || isLoading}
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-semibold text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100 transition-colors"
              >
                <span>Următor</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
