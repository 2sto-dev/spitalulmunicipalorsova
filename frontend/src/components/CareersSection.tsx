'use client';

import React from 'react';
import { Calendar, Clock, FileDown } from 'lucide-react';
import type { CareerPost } from '@/types/hospital';

interface CareersSectionProps {
  careers: CareerPost[];
}

export default function CareersSection({ careers }: CareersSectionProps) {
  return (
    <section id="concursuri" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-[#139A8C]">
            Oportunități Profesionale
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold font-serif text-[#0B2545]">
            Carieră & Concursuri de Angajare
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600">
            Alăturați-vă echipei medicale sau administrative a Spitalului Municipal Orșova. Consultați posturile vacante, cerințele de înscriere și rezultatele etapelor de concurs.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {careers.map((career) => (
            <div
              key={career.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-6 hover:bg-white hover:shadow-md hover:border-[#139A8C]/50 transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                      career.status === 'activ'
                        ? 'bg-emerald-100 text-emerald-800'
                        : career.status === 'in_desfasurare'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {career.status_label}
                  </span>

                  <span className="text-xs text-slate-400 font-medium">
                    {career.department_name}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold font-serif text-[#0B2545] leading-snug">
                  {career.title}
                </h3>

                <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                  {career.description}
                </p>

                <div className="mt-4 p-3 rounded-xl bg-white border border-slate-200 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between text-slate-600">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#139A8C]" />
                      <span>Data Publicării:</span>
                    </span>
                    <span className="font-semibold text-slate-800">
                      {career.publication_date_formatted}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-slate-600">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-red-500" />
                      <span>Termen Limită:</span>
                    </span>
                    <span className="font-bold text-red-600">
                      {career.deadline_date_formatted}
                    </span>
                  </div>
                </div>

                {career.attachments.length > 0 && (
                  <div className="mt-5 space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                      Documente & Formulare Concurs:
                    </span>
                    {career.attachments.map(
                      (file) =>
                        file.url && (
                          <a
                            key={file.id}
                            href={file.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-2 rounded-lg bg-slate-100 hover:bg-[#E6F6F4] text-slate-700 hover:text-[#0D7368] text-xs font-medium transition-colors"
                          >
                            <span className="truncate pr-2">{file.name}</span>
                            <FileDown className="h-4 w-4 shrink-0 text-[#139A8C]" />
                          </a>
                        )
                    )}
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 text-center">
                <span className="text-[11px] text-slate-400">{career.submission_note}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
