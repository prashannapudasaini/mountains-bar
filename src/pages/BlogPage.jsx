import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import { BLOG_POSTS } from '../data/siteData';

const BLOG_CATS = ['All', 'Curries', 'Biryani', 'Sweets'];

export default function BlogPage() {
  const [cat, setCat] = useState('All');

  const posts =
    cat === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.categories.includes(cat));

  return (
    <>
      <PageBanner
        title="Blog"
        image="/assets/intro-bg-1-1.jpg"
        breadcrumbs={[{ label: 'Blog' }]}
      />

      <section className="py-20 bg-[#1C1B19]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            {BLOG_CATS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`px-6 py-2 text-xs font-bold uppercase tracking-[0.2em] border transition-colors cursor-pointer ${
                  cat === c
                    ? 'bg-[#DBA543] border-[#DBA543] text-black'
                    : 'border-white/20 text-white/80 hover:border-[#DBA543]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
            {posts.map((post) => (
              <article
                key={post.id}
                className="group border border-white/15 bg-[#141312] flex flex-col"
              >
                <Link
                  to={`/blog/${post.slug}`}
                  className="relative aspect-square overflow-hidden"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-[#DBA543] text-black text-[11px] font-bold uppercase tracking-wider">
                    {post.categories.join(', ')}
                  </span>
                </Link>

                <div className="p-7 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#DBA543] mb-3">
                    <span>{post.date}</span>
                    <span>By {post.author}</span>
                  </div>
                  <h3 className="font-serif text-2xl text-white mb-3 group-hover:text-[#DBA543] transition-colors">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed mb-5 flex-1">
                    {post.excerpt}
                  </p>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="text-xs font-bold uppercase tracking-[0.2em] text-[#DBA543] hover:text-white"
                  >
                    Read Article →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
