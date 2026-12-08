import { useState, useMemo } from 'react';
import { Search, Info } from 'lucide-react';
import { articleCategories, ArticleCategory } from '../data/articles';
import { useCms } from '../contexts/CmsContext';
import { ArticleCard } from '../components/ArticleCard';
import { CTASection } from '../components/CTASection';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function Resources() {
  const { articles } = useCms();
  useDocumentMeta({
    title: 'Regulatory Blogs & Insights | RelyReg',
    description:
      'Technical blog posts and regulatory guidance on ISO 13485, EU MDR, EU IVDR, CDSCO, ISO 14971, sterilization validation, internal audits, and CAPA.',
    canonicalPath: '/blogs',
  });

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ArticleCategory>('All');

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const matchesCat = selectedCategory === 'All' || a.category === selectedCategory;
      const matchesQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, selectedCategory]);

  const featured = articles.filter((a) => a.featured);

  return (
    <>
      <section className="bg-[#142D45] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-regulatory-grid-dark pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#16A6A0] mb-3">
            Regulatory Blogs &amp; Technical Insights
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold max-w-3xl leading-tight">
            Knowledge That Supports Better Compliance.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Technical notes, regulatory overviews, and practical quality management guides for medical device and IVD professionals.
          </p>
        </div>
      </section>

      <section className="py-12 bg-[#F5F8FA] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3 bg-white border border-amber-200 rounded-sm p-4 text-xs sm:text-sm text-amber-950 mb-8">
            <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p>
              <strong>Editorial Notice:</strong> Sample technical articles below are marked as{' '}
              <span className="font-semibold">Draft</span> demonstration content intended for technical review prior to final publication. They provide general educational context and do not constitute legal or regulatory advice.
            </p>
          </div>

          {/* Search and Category Filters */}
          <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search className="w-4 h-4 text-[#687787] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles by topic, standard, or keyword..."
                aria-label="Search knowledge centre articles"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-sm focus:outline-none focus:border-[#176B9B]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-sm border transition-colors ${
                  selectedCategory === 'All'
                    ? 'bg-[#142D45] text-white border-[#142D45]'
                    : 'bg-white text-[#1C2D3D] border-slate-300 hover:border-[#176B9B]'
                }`}
              >
                All Topics
              </button>
              {articleCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-sm border transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[#142D45] text-white border-[#142D45]'
                      : 'bg-white text-[#1C2D3D] border-slate-300 hover:border-[#176B9B]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles (shown when All & no search query) */}
      {selectedCategory === 'All' && !query.trim() && (
        <section className="pt-14 pb-6 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-xl font-extrabold text-[#142D45] mb-6">
              Featured Technical Notes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featured.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All / Filtered Articles */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading text-xl font-extrabold text-[#142D45]">
              {selectedCategory === 'All' ? 'All Publications' : selectedCategory}
            </h2>
            <span className="text-xs font-medium text-[#687787]">
              {filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'}
            </span>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="bg-[#F5F8FA] border border-slate-200 rounded-sm p-10 text-center">
              <p className="text-sm text-[#687787]">
                No articles matched your current filter. Try clearing the search or selecting another category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
