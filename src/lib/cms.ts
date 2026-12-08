import { supabase, isSupabaseConfigured, getEdgeFunctionUrl } from './supabase';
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
};

export async function fetchPublicSettings(): Promise<PublicWebsiteSettings> {
  if (!isSupabaseConfigured || !supabase) return defaultPublicSettings;
  const { data } = await supabase.from('website_settings').select('*').limit(1).maybeSingle();
  if (!data) return defaultPublicSettings;
  return {
    company_name: data.company_name || defaultPublicSettings.company_name,
    website_name: data.website_name || defaultPublicSettings.website_name,
    logo_url: data.logo_url || defaultPublicSettings.logo_url,
    favicon_url: data.favicon_url || defaultPublicSettings.favicon_url,
    company_description: data.company_description || defaultPublicSettings.company_description,
    official_email: data.official_email || defaultPublicSettings.official_email,
    phone_number: data.phone_number || defaultPublicSettings.phone_number,
    address: data.address || defaultPublicSettings.address,
    business_hours: data.business_hours || defaultPublicSettings.business_hours,
    copyright_text: data.copyright_text || defaultPublicSettings.copyright_text,
    header_cta_text: data.header_cta_text || defaultPublicSettings.header_cta_text,
    header_cta_url: data.header_cta_url || defaultPublicSettings.header_cta_url,
    footer_description: data.footer_description || defaultPublicSettings.footer_description,
    social_linkedin: data.social_linkedin || defaultPublicSettings.social_linkedin,
  };
}

export async function fetchPublishedServices(): Promise<ServiceData[]> {
  if (!isSupabaseConfigured || !supabase) return fallbackServices;
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .eq('status', 'published')
    .is('deleted_at', null)
    .order('display_order', { ascending: true });

  if (error || !data || data.length === 0) return fallbackServices;

  return data.map((row) => {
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
      components: Array.isArray(row.deliverables) && row.deliverables.length > 0 ? row.deliverables : fallback?.components ?? [],
      standards: Array.isArray(row.related_standards) && row.related_standards.length > 0 ? row.related_standards : fallback?.standards ?? [],
      faqs: Array.isArray(row.faqs) && row.faqs.length > 0 ? row.faqs : fallback?.faqs ?? [],
      relatedSlugs: Array.isArray(row.related_service_slugs) && row.related_service_slugs.length > 0 ? row.related_service_slugs : fallback?.relatedSlugs ?? [],
      seo: {
        title: row.seo_title || `${row.name} | RelyReg`,
        description: row.seo_description || row.short_description,
      },
    };
  });
}

export async function fetchPublishedIndustries(): Promise<IndustryData[]> {
  if (!isSupabaseConfigured || !supabase) return fallbackIndustries;
  const { data, error } = await supabase
    .from('industries')
    .select('*')
    .eq('status', 'published')
    .is('deleted_at', null)
    .order('display_order', { ascending: true });

  if (error || !data || data.length === 0) return fallbackIndustries;

  return data.map((row) => ({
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
  if (!isSupabaseConfigured || !supabase) return fallbackFrameworks;
  const { data, error } = await supabase
    .from('regulatory_frameworks')
    .select('*')
    .eq('status', 'published')
    .is('deleted_at', null)
    .order('display_order', { ascending: true });

  if (error || !data || data.length === 0) return fallbackFrameworks;

  return data.map((row) => ({
    id: row.id,
    region: row.region,
    code: row.code,
    fullName: row.name,
    description: row.description,
    focusAreas: Array.isArray(row.focus_areas) ? row.focus_areas : [],
  }));
}

export async function fetchPublishedArticles(): Promise<Article[]> {
  if (!isSupabaseConfigured || !supabase) return fallbackArticles;
  const { data, error } = await supabase
    .from('articles')
    .select('*, article_categories(name)')
    .eq('status', 'published')
    .is('deleted_at', null)
    .order('published_at', { ascending: false });

  if (error || !data || data.length === 0) return fallbackArticles;

  return data.map((row) => {
    const cat = Array.isArray(row.article_categories) ? row.article_categories[0] : row.article_categories;
    return {
      id: row.id,
      slug: row.slug,
      title: row.title,
      category: (cat?.name as ArticleCategory) || 'Regulatory Affairs',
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
      sections: row.content_html
        ? [{ heading: '', paragraphs: [row.content_html] }]
        : [],
      relatedSlugs: [],
      contentHtml: row.content_html || undefined,
      featuredImage: row.featured_image || undefined,
    } as Article & { contentHtml?: string; featuredImage?: string };
  });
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
  website?: string; // honeypot
}

export async function submitPublicEnquiry(
  payload: PublicEnquiryPayload
): Promise<{ ok: boolean; referenceCode?: string; error?: string }> {
  const customEndpoint = import.meta.env.VITE_CONSULTATION_API_URL as string | undefined;
  const edgeUrl = getEdgeFunctionUrl('submit-enquiry');
  const endpoint = customEndpoint || edgeUrl;

  if (!endpoint) {
    return {
      ok: false,
      error:
        'Backend enquiry endpoint is not configured yet (VITE_SUPABASE_URL or VITE_CONSULTATION_API_URL). Please send your enquiry directly via email below.',
    };
  }

  try {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
    if (!customEndpoint && anonKey) {
      headers['apikey'] = anonKey;
      headers['Authorization'] = `Bearer ${anonKey}`;
    }

    const res = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { ok: false, error: data.error || `Submission failed (${res.status}).` };
    }
    return { ok: true, referenceCode: data.referenceCode };
  } catch {
    return {
      ok: false,
      error: 'Unable to reach the enquiry server right now. Please use the direct email option below.',
    };
  }
}

export async function logAdminActivity(
  action: string,
  entityType: string,
  entityId?: string,
  metadata: Record<string, unknown> = {}
) {
  if (!supabase) return;
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) return;
  await supabase.from('activity_logs').insert({
    actor_id: userData.user.id,
    actor_email: userData.user.email,
    action,
    entity_type: entityType,
    entity_id: entityId ?? null,
    metadata,
  });
}
