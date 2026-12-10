import React from 'react';
import HeroSection from '@/components/HeroSection';
import EmergencyBanner from '@/components/EmergencyBanner';
import PhotoGallerySection from '@/components/PhotoGallerySection';
import DepartmentsSection from '@/components/DepartmentsSection';
import DoctorsSection from '@/components/DoctorsSection';
import DocumentsSearchSection from '@/components/DocumentsSearchSection';
import PatientGuideSection from '@/components/PatientGuideSection';
import CareersSection from '@/components/CareersSection';
import { fetchDocumentsPageServer, fetchHospitalOverview } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const [overview, initialDocsPage] = await Promise.all([
    fetchHospitalOverview(),
    fetchDocumentsPageServer({ page: 1, pageSize: 12 }),
  ]);

  return (
    <>
      <HeroSection
        profile={overview.profile}
        galleryPhotos={overview.gallery_photos}
      />
      <EmergencyBanner
        profile={overview.profile}
        triageLevels={overview.triage_levels}
      />
      <PhotoGallerySection
        categories={overview.gallery_categories}
        photos={overview.gallery_photos}
      />
      <DepartmentsSection
        categories={overview.department_categories}
        departments={overview.departments}
      />
      <DoctorsSection doctors={overview.doctors} />
      <DocumentsSearchSection
        initialPage={initialDocsPage}
        facets={overview.documents_facets}
      />
      <PatientGuideSection
        profile={overview.profile}
        admissionDocs={overview.patient_guide.admission_docs}
        patientRights={overview.patient_guide.patient_rights}
      />
      <CareersSection careers={overview.careers} />
    </>
  );
}
