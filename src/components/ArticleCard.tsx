import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { Article } from '../data/articles';

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group flex flex-col justify-between bg-white border border-slate-200 rounded-sm p-6 transition-all duration-200 hover:border-[#176B9B] hover:shadow-card">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#176B9B] bg-[#F5F8FA] px-2.5 py-1 rounded-sm border border-slate-200/80">
            {article.category}
          </span>
          {article.isDraft && (
            <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-sm">
              Draft
            </span>
          )}
        </div>

        <h3 className="font-heading text-lg font-bold text-[#142D45] group-hover:text-[#176B9B] transition-colors leading-snug">
          <Link to={`/resources/${article.slug}`}>{article.title}</Link>
        </h3>

        <p className="mt-3 text-sm text-[#687787] leading-relaxed line-clamp-3">
          {article.excerpt}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 text-[#687787]">
          <Clock className="w-3.5 h-3.5" />
          {article.readingTime}
        </span>

        <Link
          to={`/resources/${article.slug}`}
          className="inline-flex items-center gap-1.5 font-semibold text-[#176B9B] hover:text-[#142D45] transition-colors"
        >
          Read More
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
