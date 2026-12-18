import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, ArrowLeft } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { BLOG_POSTS } from '../data/siteData';
import ElegantButton from '../components/ElegantButton';

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug) || BLOG_POSTS[0];
  const related = BLOG_POSTS.filter((p) => p.id !== post.id);

  const [comments, setComments] = useState([
    {
      id: 1,
      author: 'Claire Beaumont',
      date: 'May 14, 2025',
      text: 'Tried finishing our roasted heirloom salad with warm herb oil and toasted pine nuts—such a subtle yet transformative touch!',
    },
  ]);
  const [commentForm, setCommentForm] = useState({ name: '', email: '', text: '' });

  const handleComment = (e) => {
    e.preventDefault();
    if (!commentForm.name.trim() || !commentForm.text.trim()) return;
    setComments((prev) => [
      ...prev,
      {
        id: Date.now(),
        author: commentForm.name,
        date: 'Just now',
        text: commentForm.text,
      },
    ]);
    setCommentForm({ name: '', email: '', text: '' });
  };

  return (
    <>
      <PageBanner
        title={post.title}
        subtitle={`${post.categories.join(' • ')} • ${post.date}`}
        image={post.image}
        breadcrumbs={[{ label: 'Blog', to: '/blog' }, { label: post.title }]}
      />

      <article className="py-20 bg-[#1C1B19]">
        <div className="max-w-[900px] mx-auto px-5 md:px-10 space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/15 text-xs uppercase tracking-[0.2em] text-[#DBA543]">
            <span>
              By {post.author} • {post.readTime}
            </span>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-white hover:text-[#DBA543]"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Journal
            </Link>
          </div>

          <p className="font-serif italic text-xl sm:text-2xl text-white/90 leading-relaxed">
            {post.excerpt}
          </p>

          <div className="space-y-5 text-white/80 leading-[1.9]">
            {post.content.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {/* Ingredients Box */}
          <div className="pattern-bg border border-[#DBA543]/35 p-7 sm:p-9">
            <h3 className="font-serif text-2xl text-[#DBA543] mb-5">
              Chef’s Ingredients
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-white/85">
              {post.ingredients.map((ing) => (
                <li key={ing} className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-[#DBA543] shrink-0" />
                  <span>{ing}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="overflow-hidden border border-white/15">
            <img
              src={post.secondaryImage}
              alt={post.title}
              className="w-full h-[380px] object-cover"
            />
          </div>

          {/* Comments */}
          <div className="pt-10 border-t border-white/15 space-y-8">
            <h3 className="font-serif text-3xl text-white">
              Comments ({comments.length})
            </h3>
            <div className="space-y-5">
              {comments.map((c) => (
                <div
                  key={c.id}
                  className="p-6 bg-[#141312] border border-white/10 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-lg text-[#DBA543]">
                      {c.author}
                    </span>
                    <span className="text-xs text-white/50">{c.date}</span>
                  </div>
                  <p className="text-sm text-white/80">{c.text}</p>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleComment}
              className="p-7 bg-[#141312] border border-white/15 space-y-4"
            >
              <h4 className="font-serif text-2xl text-white">Leave a Reply</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Your Name *"
                  value={commentForm.name}
                  onChange={(e) =>
                    setCommentForm({ ...commentForm, name: e.target.value })
                  }
                  className="elegant-input"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={commentForm.email}
                  onChange={(e) =>
                    setCommentForm({ ...commentForm, email: e.target.value })
                  }
                  className="elegant-input"
                />
              </div>
              <textarea
                rows={4}
                required
                placeholder="Write your comment *"
                value={commentForm.text}
                onChange={(e) =>
                  setCommentForm({ ...commentForm, text: e.target.value })
                }
                className="elegant-input resize-none"
              />
              <ElegantButton type="submit">Post Comment</ElegantButton>
            </form>
          </div>

          {/* Related Posts */}
          <div className="pt-10 border-t border-white/15">
            <h3 className="font-serif text-3xl text-white mb-6">
              More Tips &amp; Recipes
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((r) => (
                <Link
                  key={r.id}
                  to={`/blog/${r.slug}`}
                  className="group flex items-center gap-4 p-4 border border-white/15 bg-[#141312] hover:border-[#DBA543] transition-colors"
                >
                  <img
                    src={r.image}
                    alt={r.title}
                    className="w-20 h-20 object-cover shrink-0"
                  />
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-[#DBA543]">
                      {r.date}
                    </span>
                    <h4 className="font-serif text-xl text-white group-hover:text-[#DBA543] transition-colors">
                      {r.title}
                    </h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
