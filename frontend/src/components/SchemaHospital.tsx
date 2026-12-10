import React from 'react';
import type { Department, HospitalProfile } from '@/types/hospital';

interface SchemaHospitalProps {
  profile: HospitalProfile | null;
  departments: Department[];
}

export default function SchemaHospital({ profile, departments }: SchemaHospitalProps) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://spitalulmunicipalorsova.ro';
  const specialties = Array.from(
    new Set(
      departments
        .map((d) => d.schema_specialty)
        .filter((s): s is string => Boolean(s))
    )
  );

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Hospital",
    "name": profile?.name || "Spitalul Municipal Orșova",
    "alternateName": ["Spitalul Orșova", "Spitalul Municipal Orsova"],
    "description": profile?.footer_about || "Unitate sanitară publică acreditată ANMCS.",
    "url": siteUrl,
    "logo": `${siteUrl}${profile?.logo_url || '/images/sigla-spital.png'}`,
    "image": `${siteUrl}${profile?.hero_image_url || '/images/hero-spital-orsova.jpg'}`,
    "telephone": profile?.phone_primary ? `+40${profile.phone_primary.replace(/\D/g, '').replace(/^0/, '')}` : "+40252361908",
    "faxNumber": profile?.fax ? `+40${profile.fax.replace(/\D/g, '').replace(/^0/, '')}` : "+40252360623",
    "email": profile?.email || "spitalulorsova@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": profile?.street_address || "Bulevardul Porțile de Fier, nr. 34",
      "addressLocality": profile?.city || "Orșova",
      "addressRegion": profile?.county || "Mehedinți",
      "postalCode": profile?.postal_code || "225200",
      "addressCountry": "RO"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": Number(profile?.latitude ?? 44.7214),
      "longitude": Number(profile?.longitude ?? 22.3958)
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "00:00",
        "closes": "23:59"
      }
    ],
    "emergencyService": {
      "@type": "EmergencyService",
      "name": profile?.emergency_section_title || "Compartiment Primiri Urgențe (CPU) Orșova",
      "telephone": profile?.phone_primary || "0252 361 908",
      "availableChannel": {
        "@type": "ServiceChannel",
        "serviceUrl": `${siteUrl}/#urgente`
      }
    },
    "medicalSpecialty": specialties,
    "isAcceptingNewPatients": true,
    "hasCredential": {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": profile?.category_label || "Acreditare ANMCS - Categoria a IV-a"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
