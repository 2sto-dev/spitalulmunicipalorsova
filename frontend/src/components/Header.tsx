'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Siren, MapPin, Menu, X, ChevronDown, Clock, ShieldCheck } from 'lucide-react';
import type { HospitalProfile } from '@/types/hospital';

interface HeaderProps {
  profile: HospitalProfile | null;
  totalDocuments: number;
}

export default function Header({ profile, totalDocuments }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [patientsDropdownOpen, setPatientsDropdownOpen] = useState(false);
  const [docsDropdownOpen, setDocsDropdownOpen] = useState(false);

  const hospitalName = profile?.name || 'Spitalul Municipal Orșova';
  const badgeText = profile?.accreditation_badge || 'Unitate acreditată ANMCS • Jud. Mehedinți';
  const shortAddress = profile?.short_address || 'B-dul Porțile de Fier nr. 34, Orșova';
  const scheduleSummary = profile?.schedule_cpu_summary || 'CPU: Non-stop (24/7) | Ambulatoriu: 07:00 - 15:00';
  const phonePrimary = profile?.phone_primary || '0252 361 908';
  const phoneHref = `tel:${phonePrimary.replace(/\s+/g, '')}`;
  const logoSrc = profile?.logo_url || '/images/sigla-spital.png';
  const formattedDocCount = totalDocuments.toLocaleString('ro-RO');

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      {/* Top Bar - Urgențe & Contact Rapid */}
      <div className="bg-[#0B2545] text-white text-[11px] py-1.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5 text-slate-300 whitespace-nowrap">
              <MapPin className="h-3 w-3 text-[#139A8C]" aria-hidden="true" />
              <span>{shortAddress}</span>
            </span>
            <span className="hidden md:flex items-center gap-1.5 text-slate-300 whitespace-nowrap">
              <Clock className="h-3 w-3 text-[#139A8C]" aria-hidden="true" />
              <span>{scheduleSummary}</span>
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={phoneHref}
              className="flex items-center gap-1.5 text-slate-200 hover:text-white font-medium whitespace-nowrap"
            >
              <Phone className="h-3 w-3 text-[#139A8C]" aria-hidden="true" />
              <span>Tel: {phonePrimary}</span>
            </a>

            <div className="h-2.5 w-px bg-slate-700 hidden sm:block" />

            <a
              href="#urgente"
              className="flex items-center gap-1.5 bg-[#DC2626] hover:bg-[#B91C1C] text-white px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide transition-colors whitespace-nowrap shadow-xs"
            >
              <Siren className="h-3 w-3 animate-pulse" aria-hidden="true" />
              <span>URGENȚE CPU 24/7</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0 focus-visible:outline-[#139A8C]">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-white p-0.5 shadow-xs">
            <Image
              src={logoSrc}
              alt={`Sigla Oficială — ${hospitalName}`}
              width={48}
              height={48}
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="text-base sm:text-lg font-bold text-[#0B2545] font-serif tracking-tight leading-tight whitespace-nowrap">
              {hospitalName}
            </span>
            <span className="text-[11px] text-slate-500 font-medium flex items-center gap-1 whitespace-nowrap">
              <ShieldCheck className="h-3 w-3 text-[#139A8C]" />
              {badgeText}
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Navigare principală">
          <Link
            href="/"
            className="px-3 py-1.5 rounded-lg text-[13px] font-semibold text-slate-700 hover:text-[#0B2545] hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            Acasă
          </Link>

          <Link
            href="#sectii"
            className="px-3 py-1.5 rounded-lg text-[13px] font-semibold text-slate-700 hover:text-[#0B2545] hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            Secții & Servicii
          </Link>

          <Link
            href="#medici"
            className="px-3 py-1.5 rounded-lg text-[13px] font-semibold text-slate-700 hover:text-[#0B2545] hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            Medici & Orare
          </Link>

          <Link
            href="#galerie"
            className="px-3 py-1.5 rounded-lg text-[13px] font-semibold text-slate-700 hover:text-[#0B2545] hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            Galerie Foto
          </Link>

          {/* Dropdown Pacienți */}
          <div
            className="relative"
            onMouseEnter={() => setPatientsDropdownOpen(true)}
            onMouseLeave={() => setPatientsDropdownOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-[13px] font-semibold text-slate-700 hover:text-[#0B2545] hover:bg-slate-100 transition-colors whitespace-nowrap"
              aria-expanded={patientsDropdownOpen}
            >
              <span>Pacienți</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-60" />
            </button>
            {patientsDropdownOpen && (
              <div className="absolute left-0 top-full pt-1 z-50 w-64 animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xl space-y-0.5">
                  <Link href="#pacienti" className="block rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-[#E6F6F4] hover:text-[#0D7368]">
                    Condiții de Internare & Acte
                  </Link>
                  <Link href="#pacienti" className="block rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-[#E6F6F4] hover:text-[#0D7368]">
                    Program de Vizită & Drepturi
                  </Link>
                  <Link href="#documente" className="block rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-[#E6F6F4] hover:text-[#0D7368]">
                    Grafic Gărzi Medici
                  </Link>
                  <Link href="#documente" className="block rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-[#E6F6F4] hover:text-[#0D7368]">
                    Meniul Săptămânal Pacienți
                  </Link>
                  <Link href="#pacienti" className="block rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-[#E6F6F4] hover:text-[#0D7368]">
                    Chestionar Satisfacție Pacient
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Dropdown Transparență & Documente */}
          <div
            className="relative"
            onMouseEnter={() => setDocsDropdownOpen(true)}
            onMouseLeave={() => setDocsDropdownOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-[13px] font-semibold text-slate-700 hover:text-[#0B2545] hover:bg-slate-100 transition-colors whitespace-nowrap"
              aria-expanded={docsDropdownOpen}
            >
              <span>Transparență</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-60" />
            </button>
            {docsDropdownOpen && (
              <div className="absolute left-0 top-full pt-1 z-50 w-64 animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xl space-y-0.5">
                  <Link href="#documente" className="block rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-[#E6F6F4] hover:text-[#0D7368]">
                    Toate Documentele Oficiale ({formattedDocCount})
                  </Link>
                  <Link href="#documente" className="block rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-[#E6F6F4] hover:text-[#0D7368]">
                    Declarații de Avere & Interese
                  </Link>
                  <Link href="#documente" className="block rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-[#E6F6F4] hover:text-[#0D7368]">
                    Rapoarte Consum Medicamente
                  </Link>
                  <Link href="#documente" className="block rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-[#E6F6F4] hover:text-[#0D7368]">
                    Tarife Servicii Medicale
                  </Link>
                  <Link href="#concursuri" className="block rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-[#E6F6F4] hover:text-[#0D7368]">
                    Carieră & Concursuri Angajare
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="#contact"
            className="px-3 py-1.5 rounded-lg text-[13px] font-semibold text-slate-700 hover:text-[#0B2545] hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={phoneHref}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#0B2545] hover:bg-[#139A8C] text-white px-4 py-2 text-xs font-semibold shadow-xs hover:shadow-md transition-all whitespace-nowrap"
          >
            <Phone className="h-3.5 w-3.5 text-[#139A8C]" />
            <span>Centrală: {phonePrimary}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden rounded-lg p-2 text-slate-700 hover:bg-slate-100 focus-visible:outline-[#139A8C]"
            aria-label={mobileMenuOpen ? "Închide meniul" : "Deschide meniul de navigare"}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2.5 animate-in slide-in-from-top-2 duration-200">
          <Link href="/" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-slate-800 py-1.5 border-b border-slate-100">
            Acasă
          </Link>
          <Link href="#sectii" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-slate-800 py-1.5 border-b border-slate-100">
            Secții Medicale & Ambulatoriu
          </Link>
          <Link href="#medici" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-slate-800 py-1.5 border-b border-slate-100">
            Medici & Orare Consultații
          </Link>
          <Link href="#galerie" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-slate-800 py-1.5 border-b border-slate-100">
            Galerie Foto & Dotări
          </Link>
          <Link href="#pacienti" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-slate-800 py-1.5 border-b border-slate-100">
            Ghidul Pacientului & Drepturi
          </Link>
          <Link href="#documente" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-slate-800 py-1.5 border-b border-slate-100">
            Documente Oficiale ({formattedDocCount}) & Gărzi
          </Link>
          <Link href="#concursuri" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-slate-800 py-1.5 border-b border-slate-100">
            Carieră & Concursuri
          </Link>
          <Link href="#contact" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-slate-800 py-1.5">
            Contact & Urgențe CPU
          </Link>

          <div className="pt-2">
            <a
              href={phoneHref}
              className="flex items-center justify-center gap-2 w-full rounded-xl bg-[#0B2545] text-white py-3 text-xs font-bold uppercase tracking-wider shadow-sm"
            >
              <Phone className="h-4 w-4 text-[#139A8C]" />
              <span>Contact Secretariat: {phonePrimary}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
