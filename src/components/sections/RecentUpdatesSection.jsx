import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../../data/siteData';
import { SectionHeading } from '../GoldStar';

export default function RecentUpdatesSection() {
  return (
    <section className="py-20 md:py-28 bg-[#1C1B19]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <SectionHeading
            eyebrow="recent updates"
            title="Use the Tips & Recipes"
            className="mb-3"
          />
          <p className="text-sm text-white/75 leading-relaxed">
            Notes from Chef Lorenzo’s spice pantry, slow-dum rice techniques, and
            botanical cocktail pairings from the Mountain kitchen journal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
          {BLOG_POSTS.map((post) => (
            <article key={post.id} className="group flex flex-col">
              <Link
                to={`/blog/${post.slug}`}
                className="relative block aspect-square overflow-hidden border border-white/15 mb-5 bg-[#141312]"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 px-3 py-1 bg-[#DBA543] text-black text-[11px] font-bold uppercase tracking-wider">
                  {post.categories.join(', ')}
                </span>
              </Link>

              <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#DBA543] font-semibold mb-2">
                <span>{post.date}</span>
                <span className="text-white/55">
                  {post.author} • {post.readTime}
                </span>
              </div>

              <h3 className="font-serif text-2xl text-white font-light mb-3 group-hover:text-[#DBA543] transition-colors">
                <Link to={`/blog/${post.slug}`}>{post.title}</Link>
              </h3>

              <p className="text-sm text-white/70 leading-relaxed mb-4">
                {post.excerpt}
              </p>

              <Link
                to={`/blog/${post.slug}`}
                className="mt-auto inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#DBA543] hover:text-white transition-colors"
              >
                Read More →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
