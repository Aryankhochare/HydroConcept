"use client";

import React, { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import Footer from '@/sections/Footer';
import { BookOpen, Calendar, Clock, ArrowRight } from 'lucide-react';
import { getBlogPosts, BlogPostData } from '@/sanity/lib/fetchers';
import { FALLBACK_BLOG_POSTS } from '@/lib/studio-fallbacks';

export default function BlogPage() {
  const router = useRouter();
  const [articles, setArticles] = useState<BlogPostData[]>(FALLBACK_BLOG_POSTS);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const data = await getBlogPosts();
      if (!cancelled) {
        setArticles(data);
        setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleNavigate = useCallback(
    (id: string) => {
      if (id === 'about') router.push('/about');
      else if (id === 'services') router.push('/services');
      else if (id === 'gallery') router.push('/gallery');
      else if (id === 'configurator') router.push('/configurator');
      else if (id === 'contact') router.push('/contact');
      else if (id === 'hero') router.push('/');
      else router.push(`/#${id}`);
    },
    [router]
  );

  return (
    <div className="min-h-screen bg-void text-clinical flex flex-col">
      <Navigation onNavigate={handleNavigate} />

      <main className="flex-1 w-full pt-28 pb-20">
        <div className="w-full px-6 md:px-12">
          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="w-4 h-4 text-acid" />
              <span className="font-tech text-xs tracking-[0.3em] text-acid uppercase font-semibold">
                Studio Insights &amp; Science
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-black text-clinical tracking-tight uppercase">
              THE HYDRO <span className="text-gradient">JOURNAL</span>
            </h1>
            <p className="font-body text-base text-clinical/60 mt-3 max-w-xl">
              In-depth technical guides, chemical analysis, and behind-the-scenes engineering from our cleanroom automotive restoration studio.
            </p>
          </div>

          {/* Articles Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-[380px] rounded-3xl border border-clinical/10 bg-tech/15 animate-pulse"
                />
              ))}
            </div>
          ) : articles.length === 0 ? (
            <div className="p-12 rounded-3xl border border-clinical/15 bg-tech/15 text-center">
              <p className="font-tech text-xs uppercase tracking-[0.2em] text-clinical/50">
                No journal articles found in Sanity Studio yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {articles.map((article) => (
                <article
                  key={article._id || article.title}
                  className="group rounded-3xl overflow-hidden border border-clinical/15 bg-tech/15 hover:border-acid/50 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/9] overflow-hidden bg-void">
                      {article.videoUrl ? (
                        <video
                          src={article.videoUrl}
                          poster={article.coverImageUrl}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : article.coverImageUrl ? (
                        <img
                          src={article.coverImageUrl}
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-tech/80 via-void to-acid/10 flex flex-col items-center justify-center gap-2 px-6 text-center hexagon-bg">
                          <BookOpen className="w-8 h-8 text-acid/50" />
                          <span className="font-tech text-[10px] tracking-[0.25em] uppercase text-clinical/50">
                            Hydro Concept Technical Journal
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent" />
                      {article.category && (
                        <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-void/80 backdrop-blur-md border border-acid/40 text-acid font-tech text-[10px] uppercase tracking-wider font-semibold">
                          {article.category}
                        </span>
                      )}
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-4 text-clinical/40 font-tech text-xs">
                        {article.publishedDate && (
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{article.publishedDate}</span>
                          </span>
                        )}
                        {article.publishedDate && article.readTime && <span>•</span>}
                        {article.readTime && (
                          <span className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{article.readTime}</span>
                          </span>
                        )}
                      </div>

                      <h2 className="font-display text-xl font-bold text-clinical group-hover:text-acid transition-colors leading-snug">
                        {article.title}
                      </h2>

                      {article.excerpt && (
                        <p className="font-body text-xs text-clinical/60 leading-relaxed">
                          {article.excerpt}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <div className="flex items-center gap-2 text-acid font-tech text-xs uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                      <span>Read Full Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
