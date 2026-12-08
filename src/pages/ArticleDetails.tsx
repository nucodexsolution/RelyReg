import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Clock, Share2, Check, User, AlertTriangle } from 'lucide-react';
import { useCms } from '../contexts/CmsContext';
import { ArticleCard } from '../components/ArticleCard';
import { CTASection } from '../components/CTASection';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ArticleDetails() {
  const { slug } = useParams<{ slug: string }>();
  const { articles } = useCms();
  const article = slug ? articles.find((a) => a.slug === slug) : undefined;
  const [copied, setCopied] = useState(false);

  useDocumentMeta({
    title: article ? `${article.title} | RelyReg Insights` : 'Article Not Found | RelyReg',
    description: article?.excerpt ?? 'RelyReg regulatory and quality consulting knowledge centre.',
    canonicalPath: article ? `/resources/${article.slug}` : '/resources',
  });

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-heading text-3xl font-extrabold text-[#142D45]">Article Not Found</h1>
        <p className="mt-3 text-[#687787]">The requested technical note could not be located.</p>
        <Link
          to="/resources"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#176B9B] hover:text-[#142D45]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Knowledge Centre
        </Link>
      </div>
    );
  }

  const related = articles.filter((a) => article.relatedSlugs.includes(a.slug));

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: article.title, url });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
  };

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    author: {
      '@type': 'Person',
      name: article.author.name,
    },
    publisher: {
      '@type': 'Organization',
      name: 'RelyReg',
      url: 'https://new.relyreg.com',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />

      {/* Article Header */}
      <section className="bg-[#F5F8FA] border-b border-slate-200 py-14 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#687787] mb-6">
            <Link to="/" className="hover:text-[#142D45]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/blogs" className="hover:text-[#142D45]">
              Blogs
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#176B9B] font-medium truncate">{article.category}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-[#142D45] text-white rounded-sm">
              {article.category}
            </span>
            {article.isDraft && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 bg-amber-100 text-amber-900 border border-amber-300 rounded-sm">
                <AlertTriangle className="w-3.5 h-3.5" />
                Draft – Pending Technical Review
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 text-xs text-[#687787]">
              <Clock className="w-3.5 h-3.5" />
              {article.readingTime}
            </span>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold text-[#142D45] leading-tight">
            {article.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#687787] leading-relaxed">
            {article.excerpt}
          </p>

          <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm bg-[#142D45]/10 text-[#142D45] flex items-center justify-center">
                <User className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[#142D45]">{article.author.name}</div>
                <div className="text-xs text-[#687787]">
                  {article.author.role} &middot; {article.publishedDate}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 text-xs font-semibold px-3.5 py-2 bg-white border border-slate-300 rounded-sm text-[#142D45] hover:border-[#176B9B] transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#16A6A0]" /> : <Share2 className="w-3.5 h-3.5" />}
              {copied ? 'Link Copied' : 'Share Article'}
            </button>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {article.featuredImage && (
            <div className="overflow-hidden rounded-sm border border-slate-200">
              <img
                src={article.featuredImage}
                alt={article.title}
                className="w-full max-h-[420px] object-cover"
              />
            </div>
          )}

          {/* Key Takeaways */}
          {article.keyTakeaways.length > 0 && (
            <div className="bg-[#F5F8FA] border-l-4 border-[#16A6A0] p-6 rounded-sm">
              <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-[#142D45] mb-3">
                Key Takeaways
              </h2>
              <ul className="space-y-2 text-sm text-[#1C2D3D]">
                {article.keyTakeaways.map((kt) => (
                  <li key={kt} className="leading-relaxed">
                    &bull; {kt}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Sections or TipTap HTML Content */}
          {article.contentHtml ? (
            <div
              className="prose prose-slate max-w-none text-[#1C2D3D] leading-relaxed"
              dangerouslySetInnerHTML={{ __html: article.contentHtml }}
            />
          ) : (
            <div className="space-y-8">
              {article.sections.map((sec) => (
                <section key={sec.heading} className="space-y-3">
                  <h2 className="font-heading text-2xl font-bold text-[#142D45]">{sec.heading}</h2>
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-base text-[#1C2D3D] leading-relaxed">
                      {p}
                    </p>
                  ))}
                </section>
              ))}
            </div>
          )}

          <div className="pt-8 border-t border-slate-200 flex items-center justify-between">
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#176B9B] hover:text-[#142D45]"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to All Blog Posts
            </Link>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="py-14 bg-[#F5F8FA] border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-extrabold text-[#142D45] mb-8">
              Related Technical Notes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((rel) => (
                <ArticleCard key={rel.id} article={rel} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  );
}
