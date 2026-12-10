export interface HeroStat {
  id: number;
  value: string;
  label: string;
  icon_name: string;
  accent_variant: 'teal' | 'emergency';
  order: number;
}

export interface HospitalProfile {
  id: number;
  name: string;
  short_name: string;
  accreditation_badge: string;
  category_label: string;
  hero_badge: string;
  hero_title_prefix: string;
  hero_title_highlight: string;
  hero_subtitle: string;
  emergency_section_title: string;
  emergency_section_description: string;
  national_emergency_number: string;
  address: string;
  short_address: string;
  street_address: string;
  city: string;
  county: string;
  postal_code: string;
  latitude: string | number;
  longitude: string | number;
  phone_primary: string;
  phone_secondary: string;
  fax: string;
  email: string;
  schedule_cpu_summary: string;
  schedule_hospital: string;
  schedule_ambulatory: string;
  visiting_hours_weekday: string;
  visiting_hours_weekend: string;
  visiting_hours_note: string;
  patient_rights_intro: string;
  capacity_summary: string;
  catchment_area: string;
  footer_about: string;
  copyright_holder: string;
  logo_url: string | null;
  hero_image_url: string | null;
  accreditation_image_url: string | null;
  hero_stats: HeroStat[];
}

export interface InstitutionalLink {
  id: number;
  section: string;
  label: string;
  url: string;
  is_external: boolean;
  order: number;
}

export interface DepartmentCategory {
  id: number;
  slug: string;
  name: string;
  filter_label: string;
  badge_label: string;
  badge_variant: string;
  order: number;
  departments_count: number;
}

export interface Department {
  id: number;
  slug: string;
  name: string;
  category_slug: string;
  category_name: string;
  badge_label: string;
  badge_variant: string;
  description: string;
  location: string;
  phone_extension: string;
  head_doctor_label: string;
  icon_name: string;
  schema_specialty: string;
  services: string[];
  order: number;
}

export interface Doctor {
  id: number;
  slug: string;
  name: string;
  title: string;
  specialty: string;
  department_slug: string | null;
  department_name: string | null;
  department_code: string;
  schedule: string;
  room: string;
  bio: string;
  photo_url: string | null;
  is_head: boolean;
  order: number;
}

export interface DocumentCategory {
  id: number;
  slug: string;
  name: string;
  badge_color: string;
  description: string;
  order: number;
  documents_count: number;
}

export interface OfficialDocument {
  id: number;
  external_id: string;
  title: string;
  category_slug: string;
  category_name: string;
  badge_color: string;
  year: number;
  month: string;
  date_published: string | null;
  file_url: string | null;
  original_filename: string;
  file_size_bytes: number;
  file_size_display: string;
  description: string;
}

export interface DocumentFacets {
  total_documents: number;
  categories: DocumentCategory[];
  years: number[];
}

export interface PaginatedDocuments {
  count: number;
  total_pages: number;
  current_page: number;
  page_size: number;
  next: string | null;
  previous: string | null;
  results: OfficialDocument[];
}

export interface GalleryCategory {
  id: number;
  slug: string;
  name: string;
  order: number;
  photos_count: number;
}

export interface GalleryPhoto {
  id: number;
  slug: string;
  title: string;
  category_slug: string;
  category_name: string;
  tag: string;
  description: string;
  image_url: string | null;
  hero_slot: 'none' | 'main' | 'thumb_1' | 'thumb_2';
  is_featured: boolean;
  order: number;
}

export interface CareerAttachment {
  id: number;
  name: string;
  url: string | null;
  order: number;
}

export interface CareerPost {
  id: number;
  slug: string;
  title: string;
  status: 'activ' | 'in_desfasurare' | 'finalizat';
  status_label: string;
  publication_date: string;
  publication_date_formatted: string;
  deadline_date: string;
  deadline_date_formatted: string;
  department_name: string;
  description: string;
  submission_note: string;
  attachments: CareerAttachment[];
  order: number;
}

export interface TriageLevel {
  id: number;
  title: string;
  subtitle: string;
  color_variant: 'red' | 'amber' | 'emerald';
  order: number;
}

export interface PatientInfoItem {
  id: number;
  section: 'admission_doc' | 'patient_right';
  highlight_prefix: string;
  content: string;
  order: number;
}

export interface HospitalOverview {
  profile: HospitalProfile | null;
  institutional_links: {
    footer_patients: InstitutionalLink[];
    footer_partners: InstitutionalLink[];
  };
  triage_levels: TriageLevel[];
  patient_guide: {
    admission_docs: PatientInfoItem[];
    patient_rights: PatientInfoItem[];
  };
  department_categories: DepartmentCategory[];
  departments: Department[];
  doctors: Doctor[];
  gallery_categories: GalleryCategory[];
  gallery_photos: GalleryPhoto[];
  careers: CareerPost[];
  documents_facets: DocumentFacets;
}
