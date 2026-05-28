import { useParams, Link, Navigate } from 'react-router-dom';
import { blogPosts } from '@/data/blogs';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function BlogPostPage() {
  const { id } = useParams<{ id: string }>();
  const post = blogPosts.find((p) => p.id === id);
  const relatedPosts = blogPosts.filter((p) => p.id !== id).slice(0, 3);
  const contentRef = useScrollReveal<HTMLDivElement>({ y: 30 });
  const relatedRef = useScrollReveal<HTMLDivElement>({ y: 40, stagger: 0.1, children: true });

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  // Split content into paragraphs
  const paragraphs = post.content.split('\n\n');

  return (
    <main style={{ paddingTop: '72px' }}>
      {/* Article Header */}
      <div className="container-main" style={{ padding: '120px 24px 48px', maxWidth: '800px' }}>
        <span
          className="inline-block text-xs px-3 py-1 rounded-xl"
          style={{ background: '#f5f5f5' }}
        >
          {post.category}
        </span>
        <h1
          className="font-normal mt-4"
          style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.1 }}
        >
          {post.title}
        </h1>
        <div className="flex items-center gap-4 mt-4">
          <img
            src={post.author.avatar}
            alt={post.author.name}
            className="w-8 h-8 rounded-full object-cover"
          />
          <span className="text-sm">{post.author.name}</span>
          <span style={{ color: '#a0a0a0' }}>&bull;</span>
          <span className="text-xs" style={{ color: '#a0a0a0' }}>{post.date}</span>
          <span style={{ color: '#a0a0a0' }}>&bull;</span>
          <span className="text-xs" style={{ color: '#a0a0a0' }}>{post.readTime} baca</span>
        </div>
      </div>

      {/* Featured Image */}
      <div className="container-main" style={{ padding: '0 24px 48px', maxWidth: '800px' }}>
        <div
          className="rounded-2xl overflow-hidden"
          style={{ aspectRatio: '21/9', background: '#f5f5f5' }}
        >
          <img
            src={post.thumbnail}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Article Body */}
      <div
        ref={contentRef}
        className="container-main"
        style={{ padding: '0 24px 48px', maxWidth: '800px' }}
      >
        <div className="text-base leading-relaxed" style={{ color: '#444', lineHeight: 1.8 }}>
          {paragraphs.map((para, i) => {
            if (para.startsWith('## ')) {
              return (
                <h2
                  key={i}
                  className="font-normal mt-12 mb-4"
                  style={{ fontSize: 'clamp(20px, 2.5vw, 28px)', lineHeight: 1.2, color: '#000' }}
                >
                  {para.replace('## ', '')}
                </h2>
              );
            }
            return (
              <p key={i} className="mb-6">
                {para}
              </p>
            );
          })}
        </div>
      </div>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <div
          style={{ borderTop: '1px solid #e5e5e5', padding: '80px 0' }}
        >
          <div className="container-main" style={{ padding: '0 24px' }}>
            <h3 className="font-normal text-2xl mb-8">Artikel Terkait</h3>
            <div
              ref={relatedRef}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {relatedPosts.map((rp) => (
                <div
                  key={rp.id}
                  className="group"
                  style={{
                    background: '#ffffff',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: '1px solid #e5e5e5',
                  }}
                >
                  <Link to={`/blog/${rp.id}`} className="block">
                    <div
                      className="overflow-hidden"
                      style={{ aspectRatio: '16/9', background: '#f5f5f5' }}
                    >
                      <img
                        src={rp.thumbnail}
                        alt={rp.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        loading="lazy"
                      />
                    </div>
                    <div style={{ padding: '20px' }}>
                      <span
                        className="inline-block text-xs px-3 py-1 rounded-xl"
                        style={{ background: '#f5f5f5' }}
                      >
                        {rp.category}
                      </span>
                      <h4
                        className="font-normal mt-2"
                        style={{ fontSize: '16px', lineHeight: 1.3 }}
                      >
                        {rp.title}
                      </h4>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
