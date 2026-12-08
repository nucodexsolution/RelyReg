import { apiFetch } from './api';
import { services as fallbackServices, ServiceData } from '../data/services';
import { industries as fallbackIndustries, IndustryData } from '../data/industries';
import { regulatoryFrameworks as fallbackFrameworks, RegulatoryFrameworkItem } from '../data/regulations';
import { articles as fallbackArticles, Article, ArticleCategory } from '../data/articles';
import { siteConfig } from '../data/siteConfig';

export interface PublicWebsiteSettings {
  company_name: string;
  website_name: string;
  logo_url: string;
  favicon_url: string;
  company_description: string;
  official_email: string;
  phone_number: string;
  address: string;
  business_hours: string;
  copyright_text: string;
  header_cta_text: string;
  header_cta_url: string;
  footer_description: string;
  social_linkedin: string;
  ga_measurement_id?: string;
  ga_embed_url?: string;
}

const defaultPublicSettings: PublicWebsiteSettings = {
  company_name: siteConfig.brandName,
  website_name: 'RelyReg | Medical Device Regulatory & Quality Consulting',
  logo_url: siteConfig.logo,
  favicon_url: siteConfig.logo,
  company_description: siteConfig.tagline,
  official_email: siteConfig.contact.email,
  phone_number: siteConfig.contact.phone,
  address: siteConfig.contact.address,
  business_hours: siteConfig.contact.hours,
  copyright_text: `© ${new Date().getFullYear()} ${siteConfig.brandName}. All rights reserved.`,
  header_cta_text: 'Book a Consultation',
  header_cta_url: '/consultation',
  footer_description:
    'Your trusted partner in medical device and IVD regulatory affairs, quality management systems, validation, and ongoing compliance excellence.',
  social_linkedin: siteConfig.contact.linkedin,
  ga_measurement_id: 'G-VW5QQ2WNB0',
  ga_embed_url: '',
};

let bootstrapPromise: Promise<any> | null = null;

async function getBootstrap(force = false) {
  if (force || !bootstrapPromise) {
    bootstrapPromise = apiFetch(`/api/public/bootstrap?t=${Date.now()}`, {
      cache: 'no-store',
    }).then((res) => {
      setTimeout(() => {
        bootstrapPromise = null;
      }, 1500);
      return res.data;
    });
  }
  return bootstrapPromise;
}

export async function fetchBootstrapAll(force = false) {
  return getBootstrap(force);
}

export async function fetchPublicSettings(): Promise<PublicWebsiteSettings> {
  const data = await getBootstrap();
  if (!data?.settings) return defaultPublicSettings;
  return { ...defaultPublicSettings, ...data.settings };
}

export async function fetchPublishedServices(): Promise<ServiceData[]> {
  const data = await getBootstrap();
  const rows = data?.services;
  if (!Array.isArray(rows) || rows.length === 0) return fallbackServices;

  return rows.map((row: any) => {
    const fallback = fallbackServices.find((f) => f.slug === row.slug);
    return {
      id: row.id,
      slug: row.slug,
      title: row.name,
      shortTitle: row.name,
      tagline: row.tagline ?? fallback?.tagline ?? '',
      shortDescription: row.short_description,
      highlights: Array.isArray(row.highlights) && row.highlights.length > 0 ? row.highlights : fallback?.highlights ?? [],
      topics: fallback?.topics ?? [],
      iconName: (row.icon_name as ServiceData['iconName']) || fallback?.iconName || 'FileCheck2',
      heroSubtitle: row.tagline ?? fallback?.heroSubtitle ?? row.short_description,
      introduction: row.full_description ?? fallback?.introduction ?? row.short_description,
      challenge: fallback?.challenge ?? {
        heading: 'Regulatory & Quality Considerations',
        description: row.short_description,
        points: [],
      },
      howRelyRegSupports: fallback?.howRelyRegSupports ?? {
        heading: 'How RelyReg Supports Manufacturers',
        description: row.full_description ?? row.short_description,
        pillars: [],
      },
      components: fallback?.components ?? [],
      standards: fallback?.standards ?? [],
      faqs: fallback?.faqs ?? [],
      relatedSlugs: fallback?.relatedSlugs ?? [],
      seo: {
        title: row.seo_title || `${row.name} | RelyReg`,
        description: row.seo_description || row.short_description,
      },
    };
  });
}

export async function fetchPublishedIndustries(): Promise<IndustryData[]> {
  const data = await getBootstrap();
  const rows = data?.industries;
  if (!Array.isArray(rows) || rows.length === 0) return fallbackIndustries;

  return rows.map((row: any) => ({
    id: row.slug,
    title: row.name,
    shortTitle: row.name,
    description: row.description,
    image: row.image_url || '/images/hero-medtech.jpg',
    imageAlt: row.image_alt || row.name,
    challenges: Array.isArray(row.challenges) ? row.challenges : [],
    solutions: Array.isArray(row.solutions) ? row.solutions : [],
    applicableFrameworks: Array.isArray(row.applicable_frameworks) ? row.applicable_frameworks : [],
    iconName: (row.icon_name as IndustryData['iconName']) || 'Activity',
  }));
}

export async function fetchPublishedFrameworks(): Promise<RegulatoryFrameworkItem[]> {
  const data = await getBootstrap();
  const rows = data?.frameworks;
  if (!Array.isArray(rows) || rows.length === 0) return fallbackFrameworks;

  return rows.map((row: any) => ({
    id: row.id,
    region: row.region,
    code: row.code,
    fullName: row.name,
    description: row.description,
    focusAreas: Array.isArray(row.focus_areas) ? row.focus_areas : [],
  }));
}

export interface CmsPageData {
  id: string;
  title: string;
  slug: string;
  featured_image?: string | null;
  seo_title?: string | null;
  seo_description?: string | null;
  sections?: {
    section_type: string;
    title?: string;
    content?: Record<string, any>;
    is_enabled?: boolean;
  }[];
}

export async function fetchPublishedPages(): Promise<CmsPageData[]> {
  const data = await getBootstrap();
  return Array.isArray(data?.pages) ? data.pages : [];
}

export async function fetchPublishedArticles(): Promise<Article[]> {
  const data = await getBootstrap();
  const rows = data?.articles;
  if (!Array.isArray(rows) || rows.length === 0) return fallbackArticles;

  return rows.map((row: any) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: (row.category_name as ArticleCategory) || 'Regulatory Affairs',
    excerpt: row.excerpt || '',
    readingTime: row.reading_time || '5 min read',
    publishedDate: row.published_at ? new Date(row.published_at).toLocaleDateString() : 'Published',
    author: {
      name: row.author_name || 'RelyReg Editorial Team',
      role: row.author_role || 'Regulatory Consulting',
    },
    isDraft: false,
    featured: false,
    keyTakeaways: Array.isArray(row.key_takeaways) ? row.key_takeaways : [],
    sections: row.content_html ? [{ heading: '', paragraphs: [row.content_html] }] : [],
    relatedSlugs: [],
    contentHtml: row.content_html || undefined,
    featuredImage: row.featured_image || undefined,
  }));
}

export interface PublicEnquiryPayload {
  fullName: string;
  companyName: string;
  businessEmail: string;
  contactNumber: string;
  country: string;
  companyType: string;
  serviceRequired: string;
  productType: string;
  message: string;
  source?: string;
  website?: string;
}

export async function submitPublicEnquiry(
  payload: PublicEnquiryPayload
): Promise<{ ok: boolean; referenceCode?: string; error?: string }> {
  const { data, error } = await apiFetch<{ ok: boolean; referenceCode?: string }>('/api/enquiries', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  if (error || !data?.ok) {
    return {
      ok: false,
      error: error || 'Unable to submit enquiry right now. Please email us directly.',
    };
  }
  return { ok: true, referenceCode: data.referenceCode };
}
