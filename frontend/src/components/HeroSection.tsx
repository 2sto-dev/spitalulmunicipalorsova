'use client';

import React from 'react';
import Image from 'next/image';
import { Siren, Stethoscope, ShieldCheck, HeartPulse, Users, Activity, Camera } from 'lucide-react';
import type { GalleryPhoto, HospitalProfile } from '@/types/hospital';

interface HeroSectionProps {
  profile: HospitalProfile | null;
  galleryPhotos: GalleryPhoto[];
}

const statIconMap: Record<string, React.ReactNode> = {
  Activity: <Activity className="h-6 w-6" />,
  HeartPulse: <HeartPulse className="h-6 w-6" />,
  Siren: <Siren className="h-6 w-6" />,
  Users: <Users className="h-6 w-6" />,
};

export default function HeroSection({ profile, galleryPhotos }: HeroSectionProps) {
  const heroBg = profile?.hero_image_url || '/images/hero-spital-orsova.jpg';
  const accredImg = profile?.accreditation_image_url || '/images/acreditare-anmcs.png';
  const phonePrimary = profile?.phone_primary || '0252 361 908';
  const shortAddress = profile?.short_address || 'Bd. Porțile de Fier nr. 34';

  const mainPhoto = galleryPhotos.find((p) => p.hero_slot === 'main') || galleryPhotos[0];
  const thumb1 = galleryPhotos.find((p) => p.hero_slot === 'thumb_1') || galleryPhotos[1];
  const thumb2 = galleryPhotos.find((p) => p.hero_slot === 'thumb_2') || galleryPhotos[2];

  const stats = profile?.hero_stats ?? [];

  return (
    <section className="relative overflow-hidden bg-slate-900 py-16 sm:py-24 text-white">
      <div className="absolute inset-0 z-0">
        <Image
          src={heroBg}
          alt={`Fațada ${profile?.name || 'Spitalului Municipal Orșova'}`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2545]/95 via-[#0B2545]/85 to-slate-900/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#139A8C]/20 border border-[#139A8C]/40 px-3.5 py-1 text-xs font-semibold text-[#8bf3e8] mb-6 backdrop-blur-xs">
              <ShieldCheck className="h-4 w-4 text-[#139A8C]" />
              <span>{profile?.hero_badge || 'Unitate Sanitară Publică Acreditată'}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-serif tracking-tight text-white leading-tight">
              {profile?.hero_title_prefix || 'Îngrijire Medicală de Excelență la '}
              <span className="text-[#139A8C]">{profile?.hero_title_highlight || 'Porțile de Fier'}</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {profile?.hero_subtitle || ''}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={`tel:${phonePrimary.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white px-5 py-3 text-xs sm:text-sm font-bold shadow-lg shadow-red-900/30 transition-all hover:scale-[1.02] focus-visible:outline-4 focus-visible:outline-white"
              >
                <Siren className="h-4 w-4 animate-bounce" />
                <span>Urgențe CPU: {phonePrimary}</span>
              </a>

              <a
                href="#medici"
                className="flex items-center gap-2 rounded-xl bg-[#139A8C] hover:bg-[#0E7469] text-white px-5 py-3 text-xs sm:text-sm font-bold shadow-lg shadow-teal-900/30 transition-all hover:scale-[1.02] focus-visible:outline-4 focus-visible:outline-white"
              >
                <Stethoscope className="h-4 w-4" />
                <span>Echipa Medicală & Secții</span>
              </a>

              <a
                href="#galerie"
                className="flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 px-4 py-3 text-xs sm:text-sm font-semibold backdrop-blur-xs transition-colors"
              >
                <Camera className="h-4 w-4 text-slate-300" />
                <span>Galerie Foto & Sediu</span>
              </a>
            </div>
          </div>

          {/* Right Column: Dynamic Photos Preview Card */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur-md shadow-2xl">
              {mainPhoto?.image_url && (
                <div className="relative h-48 w-full rounded-2xl overflow-hidden mb-3 border border-white/20">
                  <Image
                    src={mainPhoto.image_url}
                    alt={mainPhoto.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover"
                  />
                  <div className="absolute bottom-2 left-2 right-2 rounded-lg bg-black/60 backdrop-blur-xs px-2.5 py-1 text-[11px] text-white font-medium">
                    {shortAddress}
                  </div>
                </div>
              )}

              {(thumb1?.image_url || thumb2?.image_url) && (
                <div className="grid grid-cols-2 gap-2 mb-3">
                  {thumb1?.image_url && (
                    <div className="relative h-20 rounded-xl overflow-hidden border border-white/10">
                      <Image
                        src={thumb1.image_url}
                        alt={thumb1.title}
                        fill
                        sizes="(max-width: 768px) 50vw, 200px"
                        className="object-cover"
                      />
                      <span className="absolute bottom-1 left-1 text-[9px] bg-black/70 text-white px-1.5 py-0.5 rounded">
                        {thumb1.tag}
                      </span>
                    </div>
                  )}
                  {thumb2?.image_url && (
                    <div className="relative h-20 rounded-xl overflow-hidden border border-white/10">
                      <Image
                        src={thumb2.image_url}
                        alt={thumb2.title}
                        fill
                        sizes="(max-width: 768px) 50vw, 200px"
                        className="object-cover"
                      />
                      <span className="absolute bottom-1 left-1 text-[9px] bg-black/70 text-white px-1.5 py-0.5 rounded">
                        {thumb2.tag}
                      </span>
                    </div>
                  )}
                </div>
              )}

              <div className="rounded-xl bg-white p-2.5 flex items-center justify-center border border-white/30">
                <Image
                  src={accredImg}
                  alt="Unitate Sanitară acreditată ANMCS"
                  width={220}
                  height={75}
                  className="object-contain max-h-12"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Stats Grid */}
        {stats.length > 0 && (
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-10 border-t border-white/15">
            {stats.map((stat) => (
              <div key={stat.id} className="rounded-2xl bg-white/5 border border-white/10 p-5 backdrop-blur-xs">
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2.5 rounded-xl ${
                      stat.accent_variant === 'emergency'
                        ? 'bg-[#DC2626]/20 text-red-400'
                        : 'bg-[#139A8C]/20 text-[#139A8C]'
                    }`}
                  >
                    {statIconMap[stat.icon_name] || <Activity className="h-6 w-6" />}
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-white font-serif">{stat.value}</div>
                    <div className="text-xs text-slate-300 font-medium">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
