import { Link } from 'react-router-dom';
import { blogPosts } from '@/data/blogs';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function BlogPage() {
  const headerRef = useScrollReveal<HTMLDivElement>({ y: 30 });
  const gridRef = useScrollReveal<HTMLDivElement>({ y: 40, stagger: 0.1, children: true });

  const featured = blogPosts.find((p) => p.featured);
  const regular = blogPosts.filter((p) => !p.featured);

  return (
    <main style={{ paddingTop: '72px' }}>
      {/* Page Header */}
      <div style={{ background: '#f5f5f5', padding: '120px 0 80px' }}>
        <div ref={headerRef} className="container-main">
          <h1
            className="font-normal"
            style={{ fontSize: 'clamp(36px, 6vw, 96px)', lineHeight: 1.0 }}
          >
            Blog AkunKu
          </h1>
          <p className="mt-3 text-base" style={{ color: '#a0a0a0' }}>
            Tips, strategi, dan insight tentang dunia akun media sosial
          </p>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="container-main" style={{ padding: '80px 24px' }}>
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Featured Post */}
          {featured && (
            <div
              className="md:col-span-2 group"
              style={{
                background: '#ffffff',
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid #e5e5e5',
              }}
            >
              <Link to={`/blog/${featured.id}`} className="block">
                <div
                  className="overflow-hidden"
                  style={{ aspectRatio: '21/9', background: '#f5f5f5' }}
                >
                  <img
                    src={featured.thumbnail}
                    alt={featured.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div style={{ padding: '24px' }}>
                  <span
                    className="inline-block text-xs px-3 py-1 rounded-xl"
                    style={{ background: '#f5f5f5' }}
                  >
                    {featured.category}
                  </span>
                  <h3
                    className="font-normal mt-3"
                    style={{ fontSize: 'clamp(20px, 2.5vw, 28px)', lineHeight: 1.2 }}
                  >
                    {featured.title}
                  </h3>
                  <p className="mt-2 text-sm line-clamp-2" style={{ color: '#a0a0a0' }}>
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xs" style={{ color: '#a0a0a0' }}>
                      {featured.date}
                    </span>
                    <span className="text-sm font-medium">Baca &rarr;</span>
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* Regular Posts */}
          {regular.map((post) => (
            <div
              key={post.id}
              className="group transition-colors duration-300 hover:border-black"
              style={{
                background: '#ffffff',
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid #e5e5e5',
              }}
            >
              <Link to={`/blog/${post.id}`} className="block">
                <div
                  className="overflow-hidden"
                  style={{ aspectRatio: '16/9', background: '#f5f5f5' }}
                >
                  <img
                    src={post.thumbnail}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>
                <div style={{ padding: '24px' }}>
                  <span
                    className="inline-block text-xs px-3 py-1 rounded-xl"
                    style={{ background: '#f5f5f5' }}
                  >
                    {post.category}
                  </span>
                  <h4
                    className="font-normal mt-3"
                    style={{ fontSize: '18px', lineHeight: 1.3 }}
                  >
                    {post.title}
                  </h4>
                  <p className="mt-2 text-sm line-clamp-2" style={{ color: '#a0a0a0' }}>
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xs" style={{ color: '#a0a0a0' }}>
                      {post.date}
                    </span>
                    <span className="text-sm font-medium">Baca &rarr;</span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
