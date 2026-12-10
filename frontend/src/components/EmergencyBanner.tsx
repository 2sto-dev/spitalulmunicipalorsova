'use client';

import React from 'react';
import { Siren, PhoneCall, Clock, ShieldAlert } from 'lucide-react';
import type { HospitalProfile, TriageLevel } from '@/types/hospital';

interface EmergencyBannerProps {
  profile: HospitalProfile | null;
  triageLevels: TriageLevel[];
}

const triageColorClasses: Record<string, { box: string; dot: string; title: string; subtitle: string }> = {
  red: {
    box: 'bg-red-50 border-red-200',
    dot: 'bg-red-600',
    title: 'text-red-900',
    subtitle: 'text-red-700',
  },
  amber: {
    box: 'bg-amber-50 border-amber-200',
    dot: 'bg-amber-500',
    title: 'text-amber-900',
    subtitle: 'text-amber-700',
  },
  emerald: {
    box: 'bg-emerald-50 border-emerald-200',
    dot: 'bg-emerald-600',
    title: 'text-emerald-900',
    subtitle: 'text-emerald-700',
  },
};

export default function EmergencyBanner({ profile, triageLevels }: EmergencyBannerProps) {
  const phonePrimary = profile?.phone_primary || '0252 361 908';
  const emergencyNumber = profile?.national_emergency_number || '112';

  return (
    <section id="urgente" className="bg-red-50 border-y-2 border-red-500 py-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-red-200">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="p-4 rounded-2xl bg-[#DC2626] text-white shrink-0 shadow-lg shadow-red-200">
                <Siren className="h-8 w-8 animate-pulse" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-600 bg-red-100 px-2.5 py-0.5 rounded-full mb-1">
                  <Clock className="h-3.5 w-3.5" />
                  <span>Serviciu Non-Stop 24/7</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0B2545]">
                  {profile?.emergency_section_title || 'Compartiment Primiri Urgențe (CPU) Orșova'}
                </h2>
                <p className="mt-2 text-sm text-slate-600 max-w-2xl leading-relaxed">
                  {profile?.emergency_section_description}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto shrink-0">
              <a
                href={`tel:${phonePrimary.replace(/\s+/g, '')}`}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white px-6 py-3.5 text-sm font-bold shadow-md transition-transform hover:scale-[1.02]"
              >
                <PhoneCall className="h-5 w-5" />
                <span>Apel Direct CPU: {phonePrimary}</span>
              </a>

              <a
                href={`tel:${emergencyNumber}`}
                className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-black text-white px-6 py-3 text-sm font-bold shadow-sm"
              >
                <ShieldAlert className="h-4 w-4 text-red-400" />
                <span>Urgențe Naționale: {emergencyNumber}</span>
              </a>
            </div>
          </div>

          {triageLevels.length > 0 && (
            <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              {triageLevels.map((lvl) => {
                const style = triageColorClasses[lvl.color_variant] || triageColorClasses.red;
                return (
                  <div key={lvl.id} className={`flex items-center gap-2.5 p-3 rounded-xl border ${style.box}`}>
                    <span className={`h-3 w-3 rounded-full shrink-0 ${style.dot}`} />
                    <div>
                      <strong className={`block ${style.title}`}>{lvl.title}</strong>
                      <span className={style.subtitle}>{lvl.subtitle}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
