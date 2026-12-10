'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Mail, MapPin, Printer, Siren, ShieldCheck, ExternalLink } from 'lucide-react';
import type { HospitalProfile, InstitutionalLink } from '@/types/hospital';

interface FooterProps {
  profile: HospitalProfile | null;
  patientLinks: InstitutionalLink[];
  partnerLinks: InstitutionalLink[];
}

export default function Footer({ profile, patientLinks, partnerLinks }: FooterProps) {
  const hospitalName = profile?.name || 'Spitalul Municipal Orșova';
  const county = profile?.county || 'Mehedinți';
  const phonePrimary = profile?.phone_primary || '0252 361 908';
  const phoneSecondary = profile?.phone_secondary || '0252 361 909';
  const fax = profile?.fax || '0252 360 623';
  const email = profile?.email || 'spitalulorsova@gmail.com';
  const address = profile?.address || 'Bulevardul Porțile de Fier, nr. 34, Orșova, județul Mehedinți, cod 225200';
  const scheduleHospital = profile?.schedule_hospital || 'Permanent (24/7)';
  const scheduleAmbulatory = profile?.schedule_ambulatory || 'Luni - Vineri: 07:00 - 15:00';
  const footerAbout =
    profile?.footer_about ||
    'Unitate sanitară publică cu paturi de categoria a IV-a, acreditată ANMCS.';
  const copyrightHolder = profile?.copyright_holder || hospitalName;
  const logoSrc = profile?.logo_url || '/images/sigla-spital.png';

  return (
    <footer id="contact" className="bg-[#0B2545] text-white pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-700/80">
          {/* Col 1: Despre & Logo */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#139A8C] bg-white p-1">
                <Image
                  src={logoSrc}
                  alt={`Sigla ${hospitalName}`}
                  width={56}
                  height={56}
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold font-serif text-white leading-tight">
                  {hospitalName}
                </h3>
                <span className="text-xs text-[#139A8C] font-semibold block">
                  Județul {county}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {footerAbout}
            </p>

            <div className="pt-2">
              <a
                href={`tel:${phonePrimary.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white px-4 py-2 text-xs font-bold transition-colors"
              >
                <Siren className="h-4 w-4" />
                <span>Urgențe CPU: {phonePrimary}</span>
              </a>
            </div>
          </div>

          {/* Col 2: Contact Direct */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#139A8C]">
              Contact & Sediu
            </h4>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#139A8C] shrink-0 mt-0.5" />
                <span>{address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#139A8C] shrink-0" />
                <span>Secretariat: {phonePrimary}{phoneSecondary ? ` / ${phoneSecondary}` : ''}</span>
              </div>
              {fax && (
                <div className="flex items-center gap-2.5">
                  <Printer className="h-4 w-4 text-[#139A8C] shrink-0" />
                  <span>Fax: {fax}</span>
                </div>
              )}
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#139A8C] shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-white transition-colors">
                  {email}
                </a>
              </div>
            </div>

            <div className="pt-2 text-xs text-slate-400">
              <strong>Orar Ambulatoriu:</strong> {scheduleAmbulatory}<br />
              <strong>Spitalizare & CPU:</strong> {scheduleHospital}
            </div>
          </div>

          {/* Col 3: Legături Rapide Pacienți */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#139A8C]">
              Informații Pacienți
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              {patientLinks.map((link) => (
                <li key={link.id}>
                  {link.is_external ? (
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 hover:text-[#139A8C] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="h-3 w-3 text-slate-500" />
                    </a>
                  ) : (
                    <Link href={link.url} className="hover:text-[#139A8C] transition-colors">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Legături Instituționale */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#139A8C]">
              Link-uri Utile & Parteneri
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              {partnerLinks.map((link) => (
                <li key={link.id}>
                  {link.is_external ? (
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 hover:text-[#139A8C] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="h-3 w-3 text-slate-500" />
                    </a>
                  ) : (
                    <Link href={link.url} className="hover:text-[#139A8C] transition-colors">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © 2026 {copyrightHolder}. Toate drepturile rezervate.
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-300">
              <ShieldCheck className="h-4 w-4 text-[#139A8C]" />
              Conformitate WCAG 2.1 AA & GDPR
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
