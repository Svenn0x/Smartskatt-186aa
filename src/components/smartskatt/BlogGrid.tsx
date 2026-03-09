import { motion } from 'framer-motion';
import { Clock, User, ArrowRight, Tag } from 'lucide-react';
import { blogPosts } from '../../constants/blog-posts';
import type { BlogPost } from '../../constants/blog-posts';

export default function BlogGrid() {
    const featured = blogPosts.filter((p) => p.featured);
    const regular = blogPosts.filter((p) => !p.featured);

    return (
        <section className="py-12 lg:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12"
                >
                    <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">Blogg</h1>
                    <p className="mt-4 text-lg text-slate-500 max-w-2xl">
                        Siste nytt, guider og tips om skatt i Norge. Oppdatert for skatteåret 2026.
                    </p>
                </motion.div>

                {/* Featured */}
                {featured.length > 0 && (
                    <div className="grid md:grid-cols-2 gap-6 mb-12">
                        {featured.map((post, i) => (
                            <motion.a
                                key={post.slug}
                                href={`/blogg/${post.slug}`}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="group bg-gradient-to-br from-emerald-50 to-white rounded-3xl p-8 border border-emerald-100 hover:shadow-lg transition-all no-underline"
                            >
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="text-xs font-semibold text-emerald-600 bg-emerald-100 px-2.5 py-1 rounded-full">
                                        {post.category}
                                    </span>
                                    <span className="text-xs text-slate-400">Fremhevet</span>
                                </div>
                                <h2 className="text-2xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors mb-3">
                                    {post.title}
                                </h2>
                                <p className="text-slate-500 leading-relaxed mb-6">{post.excerpt}</p>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4 text-sm text-slate-400">
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-3.5 h-3.5" />
                                            {post.readTime}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <User className="w-3.5 h-3.5" />
                                            {post.author}
                                        </span>
                                    </div>
                                    <ArrowRight className="w-4 h-4 text-emerald-500 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </motion.a>
                        ))}
                    </div>
                )}

                {/* Regular posts */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {regular.map((post, i) => (
                        <motion.a
                            key={post.slug}
                            href={`/blogg/${post.slug}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: (featured.length + i) * 0.1 }}
                            className="group bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-all no-underline"
                        >
                            <div className="flex items-center gap-2 mb-3">
                                <Tag className="w-3.5 h-3.5 text-emerald-500" />
                                <span className="text-xs font-medium text-emerald-600">{post.category}</span>
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors mb-2">
                                {post.title}
                            </h3>
                            <p className="text-sm text-slate-500 leading-relaxed mb-4">{post.excerpt}</p>
                            <div className="flex items-center gap-3 text-xs text-slate-400">
                                <span className="flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {post.readTime}
                                </span>
                                <span>{post.date}</span>
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
}
