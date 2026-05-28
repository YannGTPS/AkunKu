import { useScrollReveal } from '@/hooks/useScrollReveal';
import { platforms } from '@/data/accounts';
import { Music2, Camera, Play, Twitter, Facebook } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Music2: <Music2 size={24} />,
  Camera: <Camera size={24} />,
  Play: <Play size={24} />,
  Twitter: <Twitter size={24} />,
  Facebook: <Facebook size={24} />,
};

export default function PlatformCategoriesSection() {
  const headerRef = useScrollReveal<HTMLDivElement>({ y: 30 });
  const gridRef = useScrollReveal<HTMLDivElement>({ y: 40, stagger: 0.1, children: true });

  return (
    <section className="bg-white" style={{ padding: '80px 0' }}>
      <div className="container-main">
        <div ref={headerRef} className="text-center">
          <h2
            className="font-normal"
            style={{ fontSize: 'clamp(28px, 4vw, 64px)', lineHeight: 1.1 }}
          >
            Pilih Platform
          </h2>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-3 lg:grid-cols-5 gap-4"
          style={{ marginTop: '64px' }}
        >
          {platforms.map((platform) => (
            <div
              key={platform.name}
              className="text-center cursor-pointer transition-all duration-400"
              style={{
                background: '#f5f5f5',
                borderRadius: '16px',
                padding: '32px 16px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#111111';
                e.currentTarget.style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#f5f5f5';
                e.currentTarget.style.color = '#000000';
              }}
            >
              <div className="flex justify-center" style={{ color: 'inherit' }}>
                {iconMap[platform.icon]}
              </div>
              <h4
                className="font-normal mt-4"
                style={{ fontSize: '18px', lineHeight: 1.2 }}
              >
                {platform.name}
              </h4>
              <p
                className="mt-1 text-xs"
                style={{ color: 'inherit', opacity: 0.6 }}
              >
                {platform.count}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
