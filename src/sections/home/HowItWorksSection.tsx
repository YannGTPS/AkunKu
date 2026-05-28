import { useScrollReveal } from '@/hooks/useScrollReveal';
import { howItWorksSteps } from '@/data/testimonials';
import { Search, MessageCircle, CheckCircle } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Search: <Search size={20} />,
  MessageCircle: <MessageCircle size={20} />,
  CheckCircle: <CheckCircle size={20} />,
};

export default function HowItWorksSection() {
  const headerRef = useScrollReveal<HTMLDivElement>({ y: 30 });
  const gridRef = useScrollReveal<HTMLDivElement>({ y: 40, stagger: 0.1, children: true });

  return (
    <section id="how-it-works" className="relative bg-white" style={{ padding: '160px 0 80px' }}>
      <div className="container-main">
        {/* Section Header */}
        <div ref={headerRef} className="text-center">
          <h2
            className="font-normal"
            style={{ fontSize: 'clamp(28px, 4vw, 64px)', lineHeight: 1.1 }}
          >
            Cara Kerja
          </h2>
          <p className="mt-3 text-base lg:text-lg" style={{ color: '#a0a0a0' }}>
            Proses transaksi yang aman dan transparan
          </p>
        </div>

        {/* Cards Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          style={{ marginTop: '80px' }}
        >
          {howItWorksSteps.map((step) => (
            <div
              key={step.id}
              className="card-hover"
              style={{
                background: '#f5f5f5',
                borderRadius: '16px',
                padding: '32px',
              }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white mb-6"
                style={{ background: step.color }}
              >
                {iconMap[step.icon]}
              </div>
              <h4
                className="font-normal"
                style={{ fontSize: '20px', lineHeight: 1.2 }}
              >
                {step.title}
              </h4>
              <p className="mt-2 text-sm lg:text-base" style={{ color: '#666', lineHeight: 1.6 }}>
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
