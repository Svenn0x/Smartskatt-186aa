'use client';

import { motion } from 'framer-motion';
import { Clock, User, Tag } from 'lucide-react';
import { blogPosts } from '../../constants/blogPosts';

const categoryColors: Record<string, string> = {
  Skattemelding: 'bg-emerald-100 text-emerald-700',
  Fradrag: 'bg-blue-100 text-blue-700',
  Krypto: 'bg-purple-100 text-purple-700',
  Bedrift: 'bg-amber-100 text-amber-700',
  Sparing: 'bg-teal-100 text-teal-700',
  Formue: 'bg-rose-100 text-rose-700',
};

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('nb-NO', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function BlogGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
          Blogg
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
          Siste nytt om skatt, fradrag og økonomi i Norge. Skrevet av
          SmartSkatt-redaksjonen.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post, index) => (
          <motion.article
            key={post.slug}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm transition-shadow duration-300 hover:shadow-md"
          >
            {/* Image */}
            <div className="relative aspect-[3/2] overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute left-4 top-4">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                    categoryColors[post.category] ?? 'bg-slate-100 text-slate-700'
                  }`}
                >
                  <Tag className="h-3 w-3" />
                  {post.category}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-6">
              <h2 className="text-lg font-bold leading-snug text-slate-900 group-hover:text-emerald-600 transition-colors">
                {post.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                {post.excerpt}
              </p>

              {/* Meta */}
              <div className="mt-4 flex items-center gap-4 border-t border-slate-100 pt-4 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <User className="h-3.5 w-3.5" />
                  {post.author}
                </span>
                <span>{formatDate(post.date)}</span>
                <span className="ml-auto flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readTime} min
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
