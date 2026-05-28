import { useScrollReveal } from '@/hooks/useScrollReveal';
import { securityFeatures } from '@/data/testimonials';
import { Shield, UserCheck, RefreshCw, Lock } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Shield: <Shield size={20} />,
  UserCheck: <UserCheck size={20} />,
  RefreshCw: <RefreshCw size={20} />,
  Lock: <Lock size={20} />,
};

export default function SecurityTrustSection() {
  const headerRef = useScrollReveal<HTMLDivElement>({ y: 30 });
  const leftRef = useScrollReveal<HTMLDivElement>({ y: 40, stagger: 0.1, children: true });
  const rightRef = useScrollReveal<HTMLDivElement>({ y: 40 });

  return (
    <section id="security" className="bg-white" style={{ padding: '120px 0' }}>
      <div className="container-main">
        {/* Header */}
        <div ref={headerRef} className="text-center">
          <h2
            className="font-normal"
            style={{ fontSize: 'clamp(28px, 4vw, 64px)', lineHeight: 1.1 }}
          >
            Transaksi Aman
          </h2>
          <p className="mt-3 text-base" style={{ color: '#a0a0a0' }}>
            Sistem perlindungan berlapis untuk keamanan buyer dan seller
          </p>
        </div>

        {/* Grid */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12"
          style={{ marginTop: '80px' }}
        >
          {/* Left - Feature List */}
          <div ref={leftRef} className="flex flex-col gap-6">
            {securityFeatures.map((feature) => (
              <div
                key={feature.id}
                className="flex gap-4"
                style={{
                  background: '#f5f5f5',
                  borderRadius: '16px',
                  padding: '24px',
                }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white shrink-0"
                  style={{ background: '#6e2c82' }}
                >
                  {iconMap[feature.icon]}
                </div>
                <div>
                  <h4
                    className="font-normal"
                    style={{ fontSize: '20px', lineHeight: 1.2 }}
                  >
                    {feature.title}
                  </h4>
                  <p className="mt-1 text-sm" style={{ color: '#a0a0a0', lineHeight: 1.5 }}>
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right - Visual */}
          <div
            ref={rightRef}
            className="flex items-center justify-center"
            style={{
              background: '#f5f5f5',
              borderRadius: '24px',
              aspectRatio: '1/1',
            }}
          >
            <img
              src="/images/security-shield.jpg"
              alt="Security Shield"
              className="w-3/4 h-3/4 object-contain"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
