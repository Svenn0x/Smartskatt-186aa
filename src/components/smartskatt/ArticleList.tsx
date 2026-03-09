'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import type { Article } from '../../types';

interface ArticleListProps {
  category: 'privat' | 'bedrift';
  articles: Article[];
}

export default function ArticleList({ category, articles }: ArticleListProps) {
  const filtered = articles.filter((a) => a.category === category);
  const basePath = `/${category}`;

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
          {category === 'privat'
            ? 'Skatt for privatpersoner'
            : 'Skatt for bedrifter'}
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          {category === 'privat'
            ? 'Guider, oversikter og tips om skatt, fradrag og økonomi for privatpersoner i Norge.'
            : 'Alt om skatt for norske bedrifter. Selskapsformer, satser og fradragsmuligheter.'}
        </p>
      </motion.div>

      <div className="divide-y divide-slate-100">
        {filtered.map((article, index) => (
          <motion.div
            key={article.slug}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.07 }}
          >
            <a
              href={`${basePath}/${article.slug}`}
              className="group flex items-center justify-between gap-4 py-6 transition-colors"
            >
              <div className="min-w-0 flex-1">
                <h2 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                  {article.title}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 line-clamp-2">
                  {article.description}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="h-3.5 w-3.5" />
                  {article.readTime} min lesetid
                </span>
              </div>
              <div className="flex-shrink-0">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-400 transition-colors group-hover:bg-emerald-100 group-hover:text-emerald-600">
                  <ArrowRight className="h-5 w-5" />
                </span>
              </div>
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
