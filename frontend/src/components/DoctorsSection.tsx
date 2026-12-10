'use client';

import React, { useState } from 'react';
import { Search, Clock, MapPin, Stethoscope, Award } from 'lucide-react';
import type { Doctor } from '@/types/hospital';

interface DoctorsSectionProps {
  doctors: Doctor[];
}

export default function DoctorsSection({ doctors }: DoctorsSectionProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const q = searchTerm.toLowerCase().trim();
  const filteredDoctors = q
    ? doctors.filter(
        (doc) =>
          doc.name.toLowerCase().includes(q) ||
          doc.specialty.toLowerCase().includes(q) ||
          doc.title.toLowerCase().includes(q)
      )
    : doctors;

  return (
    <section id="medici" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#139A8C]">
              Echipa Medicală & Cabinete
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold font-serif text-[#0B2545]">
              Medicii Spitalului Municipal Orșova
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Consultați lista medicilor primari și specialiști, cabinetele arondate și orarele de consultație în ambulatoriu.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Caută după nume sau specialitate..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:border-[#139A8C] focus:outline-hidden transition-colors"
            />
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doctor) => (
            <div
              key={doctor.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-6 hover:bg-white hover:shadow-md hover:border-[#139A8C]/50 transition-all"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="h-12 w-12 rounded-xl bg-[#0B2545] text-white flex items-center justify-center font-bold text-lg font-serif">
                    {doctor.name
                      .split(' ')
                      .slice(1)
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  {doctor.is_head && (
                    <span className="flex items-center gap-1 text-[11px] font-bold text-[#0D7368] bg-[#E6F6F4] px-2.5 py-1 rounded-full">
                      <Award className="h-3 w-3" />
                      Medic Șef
                    </span>
                  )}
                </div>

                <h3 className="mt-4 text-lg font-bold font-serif text-[#0B2545]">
                  {doctor.name}
                </h3>
                <div className="text-xs font-semibold text-[#139A8C] flex items-center gap-1 mt-0.5">
                  <Stethoscope className="h-3.5 w-3.5" />
                  <span>{doctor.specialty}</span>
                </div>
                <div className="text-xs text-slate-500 mt-0.5">{doctor.title}</div>

                <div className="mt-4 p-3.5 rounded-xl bg-white border border-slate-200/80 space-y-2 shadow-2xs">
                  <div className="flex items-start gap-2 text-xs text-slate-700">
                    <Clock className="h-3.5 w-3.5 text-[#139A8C] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold block text-slate-800">Program Consultații:</span>
                      <span className="leading-relaxed">{doctor.schedule}</span>
                    </div>
                  </div>
                  {doctor.room && (
                    <div className="flex items-center gap-2 text-xs text-slate-500 pt-2 border-t border-slate-100">
                      <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      <span className="font-medium text-slate-600">{doctor.room}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="text-center py-12 text-slate-500 text-sm">
            Niciun medic găsit pentru termenul căutat. Vă rugăm să verificați ortografia sau să consultați întreaga listă.
          </div>
        )}
      </div>
    </section>
  );
}
