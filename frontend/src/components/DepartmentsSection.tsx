'use client';

import React, { useState } from 'react';
import {
  Stethoscope,
  Activity,
  Baby,
  Heart,
  HeartPulse,
  Eye,
  Ear,
  Bone,
  Sparkles,
  FlaskConical,
  Scan,
  Pill,
  Siren,
  MapPin,
  Phone,
  CheckCircle2,
  User,
} from 'lucide-react';
import type { Department, DepartmentCategory } from '@/types/hospital';

interface DepartmentsSectionProps {
  categories: DepartmentCategory[];
  departments: Department[];
}

const iconMap: Record<string, React.ReactNode> = {
  Siren: <Siren className="h-6 w-6 text-red-500" />,
  Activity: <Activity className="h-6 w-6 text-[#139A8C]" />,
  Stethoscope: <Stethoscope className="h-6 w-6 text-[#139A8C]" />,
  Baby: <Baby className="h-6 w-6 text-[#139A8C]" />,
  Heart: <Heart className="h-6 w-6 text-[#139A8C]" />,
  HeartPulse: <HeartPulse className="h-6 w-6 text-red-500" />,
  Eye: <Eye className="h-6 w-6 text-[#139A8C]" />,
  Ear: <Ear className="h-6 w-6 text-[#139A8C]" />,
  Bone: <Bone className="h-6 w-6 text-[#139A8C]" />,
  Sparkles: <Sparkles className="h-6 w-6 text-[#139A8C]" />,
  FlaskConical: <FlaskConical className="h-6 w-6 text-[#139A8C]" />,
  Scan: <Scan className="h-6 w-6 text-[#139A8C]" />,
  Pill: <Pill className="h-6 w-6 text-[#139A8C]" />,
};

const badgeVariantClasses: Record<string, string> = {
  urgenta: 'bg-red-100 text-red-700',
  spitalizare: 'bg-blue-100 text-[#0B2545]',
  ambulatoriu: 'bg-teal-100 text-[#0D7368]',
  suport: 'bg-purple-100 text-purple-700',
};

export default function DepartmentsSection({ categories, departments }: DepartmentsSectionProps) {
  const [activeTab, setActiveTab] = useState<string>('toate');

  const filterTabs = categories.filter((c) => c.slug !== 'urgenta');

  const filtered =
    activeTab === 'toate'
      ? departments
      : departments.filter(
          (d) =>
            d.category_slug === activeTab ||
            (activeTab === 'spitalizare' && d.category_slug === 'urgenta')
        );

  return (
    <section id="sectii" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-[#139A8C]">
            Structura Medicală a Spitalului
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold font-serif text-[#0B2545]">
            Secții Medicale, Ambulatoriu & Laboratoare
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600">
            Descoperiți gama completă de specialități medicale disponibile în cadrul Spitalului Municipal Orșova, deservite de personal medical calificat și dotate cu aparatură modernă.
          </p>
        </div>

        {/* Dynamic Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('toate')}
            className={`rounded-xl px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'toate'
                ? 'bg-[#0B2545] text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Toate Secțiile ({departments.length})
          </button>

          {filterTabs.map((tab) => (
            <button
              key={tab.slug}
              type="button"
              onClick={() => setActiveTab(tab.slug)}
              className={`rounded-xl px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all ${
                activeTab === tab.slug
                  ? 'bg-[#0B2545] text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {tab.filter_label}
            </button>
          ))}
        </div>

        {/* Departments Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((dept) => (
            <div
              key={dept.id}
              className="flex flex-col justify-between rounded-2xl bg-white p-6 shadow-sm border border-slate-200 hover:shadow-md hover:border-[#139A8C]/50 transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="p-3 rounded-xl bg-slate-100 border border-slate-200">
                    {iconMap[dept.icon_name] || <Stethoscope className="h-6 w-6 text-[#139A8C]" />}
                  </div>
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                      badgeVariantClasses[dept.badge_variant] || badgeVariantClasses.spitalizare
                    }`}
                  >
                    {dept.badge_label || dept.category_name}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold font-serif text-[#0B2545]">
                  {dept.name}
                </h3>

                <p className="mt-2 text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {dept.description}
                </p>

                {dept.head_doctor_label && (
                  <div className="mt-4 flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                    <User className="h-4 w-4 text-[#139A8C] shrink-0" />
                    <span className="text-slate-700 font-medium">{dept.head_doctor_label}</span>
                  </div>
                )}

                {dept.services.length > 0 && (
                  <div className="mt-4 space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                      Servicii principale:
                    </span>
                    {dept.services.slice(0, 3).map((srv, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#139A8C] shrink-0 mt-0.5" />
                        <span>{srv}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  <span>{dept.location}</span>
                </span>
                <span className="flex items-center gap-1 font-medium text-slate-700">
                  <Phone className="h-3.5 w-3.5 text-[#139A8C]" />
                  <span>{dept.phone_extension}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
