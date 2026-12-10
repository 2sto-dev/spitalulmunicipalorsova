import type {
  HospitalOverview,
  OfficialDocument,
  PaginatedDocuments,
} from '@/types/hospital';

const getServerBackendBaseUrl = (): string =>
  (process.env.BACKEND_INTERNAL_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

const EMPTY_OVERVIEW: HospitalOverview = {
  profile: null,
  institutional_links: {
    footer_patients: [],
    footer_partners: [],
  },
  triage_levels: [],
  patient_guide: {
    admission_docs: [],
    patient_rights: [],
  },
  department_categories: [],
  departments: [],
  doctors: [],
  gallery_categories: [],
  gallery_photos: [],
  careers: [],
  documents_facets: {
    total_documents: 0,
    categories: [],
    years: [],
  },
};

export async function fetchHospitalOverview(): Promise<HospitalOverview> {
  try {
    const res = await fetch(`${getServerBackendBaseUrl()}/api/hospital-overview/`, {
      cache: 'no-store',
    });
    if (!res.ok) {
      return EMPTY_OVERVIEW;
    }
    return (await res.json()) as HospitalOverview;
  } catch {
    return EMPTY_OVERVIEW;
  }
}

export async function fetchDocumentsPageServer(params?: {
  page?: number;
  pageSize?: number;
  category?: string;
  year?: string;
  search?: string;
}): Promise<PaginatedDocuments> {
  const query = new URLSearchParams();
  if (params?.page) query.set('page', String(params.page));
  if (params?.pageSize) query.set('page_size', String(params.pageSize));
  if (params?.category && params.category !== 'toate') query.set('category', params.category);
  if (params?.year && params.year !== 'toate') query.set('year', params.year);
  if (params?.search) query.set('search', params.search);

  try {
    const res = await fetch(
      `${getServerBackendBaseUrl()}/api/documents/?${query.toString()}`,
      { cache: 'no-store' }
    );
    if (!res.ok) {
      return {
        count: 0,
        total_pages: 1,
        current_page: 1,
        page_size: params?.pageSize ?? 12,
        next: null,
        previous: null,
        results: [] as OfficialDocument[],
      };
    }
    return (await res.json()) as PaginatedDocuments;
  } catch {
    return {
      count: 0,
      total_pages: 1,
      current_page: 1,
      page_size: params?.pageSize ?? 12,
      next: null,
      previous: null,
      results: [] as OfficialDocument[],
    };
  }
}

export async function fetchDocumentsClient(params: {
  page: number;
  pageSize?: number;
  category: string;
  year: string;
  search: string;
  signal?: AbortSignal;
}): Promise<PaginatedDocuments> {
  const query = new URLSearchParams();
  query.set('page', String(params.page));
  query.set('page_size', String(params.pageSize ?? 12));
  if (params.category && params.category !== 'toate') {
    query.set('category', params.category);
  }
  if (params.year && params.year !== 'toate') {
    query.set('year', params.year);
  }
  if (params.search.trim()) {
    query.set('search', params.search.trim());
  }

  const res = await fetch(`/api/documents/?${query.toString()}`, {
    signal: params.signal,
  });
  if (!res.ok) {
    throw new Error(`Eroare la încărcarea documentelor (${res.status}).`);
  }
  return (await res.json()) as PaginatedDocuments;
}

export async function submitPatientFeedback(payload: {
  patient_type: string;
  rating: number;
  comment: string;
  department?: number | null;
  contact_email?: string;
}): Promise<{ id: number }> {
  const res = await fetch('/api/feedback/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    let errorMsg = 'A apărut o eroare la trimiterea sesizării.';
    try {
      const data = await res.json();
      if (data?.comment?.[0]) errorMsg = data.comment[0];
      else if (data?.detail) errorMsg = data.detail;
    } catch {
      // ignore non-json error body
    }
    throw new Error(errorMsg);
  }

  return (await res.json()) as { id: number };
}
