import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';
import {
  fetchBootstrapAll,
  fetchPublicSettings,
  fetchPublishedPages,
  fetchPublishedServices,
  fetchPublishedIndustries,
  fetchPublishedFrameworks,
  fetchPublishedArticles,
  PublicWebsiteSettings,
  CmsPageData,
} from '../lib/cms';
import { services as fallbackServices, ServiceData } from '../data/services';
import { industries as fallbackIndustries, IndustryData } from '../data/industries';
import { regulatoryFrameworks as fallbackFrameworks, RegulatoryFrameworkItem } from '../data/regulations';
import { articles as fallbackArticles, Article } from '../data/articles';
import { siteConfig } from '../data/siteConfig';

interface CmsContextValue {
  settings: PublicWebsiteSettings;
  pages: CmsPageData[];
  services: ServiceData[];
  industries: IndustryData[];
  frameworks: RegulatoryFrameworkItem[];
  articles: Article[];
  loading: boolean;
  refreshCms: () => Promise<void>;
}

const defaultSettings: PublicWebsiteSettings = {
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

const CmsContext = createContext<CmsContextValue | undefined>(undefined);

export function CmsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<PublicWebsiteSettings>(defaultSettings);
  const [pages, setPages] = useState<CmsPageData[]>([]);
  const [services, setServices] = useState<ServiceData[]>(fallbackServices);
  const [industries, setIndustries] = useState<IndustryData[]>(fallbackIndustries);
  const [frameworks, setFrameworks] = useState<RegulatoryFrameworkItem[]>(fallbackFrameworks);
  const [articles, setArticles] = useState<Article[]>(fallbackArticles);
  const [loading, setLoading] = useState(true);

  const loadAll = useCallback(async (force = false) => {
    setLoading(true);
    try {
      await fetchBootstrapAll(force);
      const [s, pg, srv, ind, fw, art] = await Promise.all([
        fetchPublicSettings(),
        fetchPublishedPages(),
        fetchPublishedServices(),
        fetchPublishedIndustries(),
        fetchPublishedFrameworks(),
        fetchPublishedArticles(),
      ]);
      setSettings(s);
      setPages(pg);
      setServices(srv);
      setIndustries(ind);
      setFrameworks(fw);
      setArticles(art);
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshCms = useCallback(async () => {
    await loadAll(true);
  }, [loadAll]);

  useEffect(() => {
    loadAll(false);
  }, [loadAll]);

  return (
    <CmsContext.Provider
      value={{
        settings,
        pages,
        services,
        industries,
        frameworks,
        articles,
        loading,
        refreshCms,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
}

export function useCms() {
  const ctx = useContext(CmsContext);
  if (!ctx) throw new Error('useCms must be used within CmsProvider');
  return ctx;
}
