import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import GlobeWireframe from '@/components/GlobeWireframe';

interface HeroSectionProps {
  preloaderDone: boolean;
}

export default function HeroSection({ preloaderDone }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [globeReady, setGlobeReady] = useState(false);
  const showGlobe = preloaderDone || globeReady;

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ height: '100vh', minHeight: '600px' }}
    >
      {/* Three.js Globe Canvas Container */}
      <div
        ref={containerRef}
        className="absolute inset-0 z-0"
        style={{ background: 'transparent' }}
      >
        {showGlobe && (
          <GlobeWireframe
            containerRef={containerRef}
            onReady={() => setGlobeReady(true)}
          />
        )}
      </div>

      {/* Text Overlay */}
      <div
        className="absolute bottom-0 left-0 z-[2] w-full"
        style={{ padding: '0 24px 80px' }}
      >
        <div className="container-main">
          <div style={{ maxWidth: '700px' }}>
            <h1
              className="font-normal"
              style={{
                fontSize: 'clamp(48px, 8vw, 120px)',
                lineHeight: 1.0,
                letterSpacing: '-0.05em',
                textShadow: '0 2px 30px rgba(255,255,255,0.6)',
              }}
            >
              Marketplace Akun Digital Premium
            </h1>
            <p
              className="mt-4 text-base lg:text-lg"
              style={{
                maxWidth: '520px',
                lineHeight: 1.6,
                textShadow: '0 2px 20px rgba(255,255,255,0.6)',
                color: '#444',
              }}
            >
              Beli dan jual akun TikTok, Instagram, YouTube, X/Twitter dengan aman. Verifikasi manual, escrow terjamin, garansi 30 hari.
            </p>
            <div className="mt-8">
              <Link
                to="/marketplace"
                className="pill-btn-lg inline-flex"
              >
                Jelajahi Marketplace
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[2]"
        style={{
          animation: 'bounce-chevron 1.5s ease-in-out infinite',
        }}
      >
        <ChevronDown size={24} style={{ color: '#a0a0a0' }} />
      </div>

      <style>{`
        @keyframes bounce-chevron {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(8px); }
        }
      `}</style>
    </section>
  );
}
