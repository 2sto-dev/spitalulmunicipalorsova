import { MetadataRoute } from 'next';
import { fetchHospitalOverview } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || 'https://spitalulmunicipalorsova.ro'
  ).replace(/\/$/, '');

  const overview = await fetchHospitalOverview();

  const staticRoutes = [
    '',
    '#galerie',
    '#sectii',
    '#medici',
    '#documente',
    '#pacienti',
    '#concursuri',
    '#urgente',
    '#contact',
  ].map((route) => ({
    url: `${baseUrl}/${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const departmentRoutes = overview.departments.map((dept) => ({
    url: `${baseUrl}/#sectii`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: dept.category_slug === 'urgenta' ? 0.9 : 0.7,
  }));

  return [...staticRoutes, ...departmentRoutes];
}
