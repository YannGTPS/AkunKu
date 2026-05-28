import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, BarChart3, Package, Bell, Wallet, CheckCircle } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: <BarChart3 size={20} />,
    title: 'Dashboard Analytics',
    description: 'Pantau penjualan, pendapatan, dan performa listing real-time.',
  },
  {
    icon: <Package size={20} />,
    title: 'Manajemen Akun',
    description: 'Kelola semua listing dari satu dashboard. Edit, hapus, atau arsipkan akun.',
  },
  {
    icon: <Bell size={20} />,
    title: 'Notifikasi Real-time',
    description: 'Dapatkan notifikasi instan saat ada buyer tertarik atau transaksi masuk.',
  },
  {
    icon: <Wallet size={20} />,
    title: 'Withdrawal Cepat',
    description: 'Tarik penghasilan ke rekening bank atau e-wallet pilihanmu.',
  },
];

const pricingPlans = [
  {
    name: 'Basic',
    price: 'Gratis',
    fee: '10% per transaksi',
    features: ['5 listing aktif', 'Verifikasi dasar', 'Support email', 'Dashboard basic'],
    highlighted: false,
  },
  {
    name: 'Pro',
    price: 'Rp 99.000/bulan',
    fee: '7% per transaksi',
    features: ['Unlimited listing', 'Verifikasi prioritas', 'Support WhatsApp', 'Dashboard advanced', 'Featured listing 1x/bulan'],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    fee: '5% per transaksi',
    features: ['Semua fitur Pro', 'Dedicated account manager', 'API access', 'White-label solution'],
    highlighted: false,
  },
];

export default function SellerHubPage() {
  const headerRef = useRef<HTMLDivElement>(null);
  const leftRef = useScrollReveal<HTMLDivElement>({ y: 40, stagger: 0.1, children: true });
  const pricingRef = useScrollReveal<HTMLDivElement>({ y: 40, stagger: 0.1, children: true });

  useEffect(() => {
    if (!headerRef.current) return;

    const st = ScrollTrigger.create({
      trigger: headerRef.current,
      start: 'top 60%',
      end: 'bottom 40%',
      scrub: 1,
      onUpdate: (self) => {
        const velocity = self.getVelocity();
        let variation = parseFloat(String(velocity / 10000));
        if (variation < 0.5) variation = 0.5;
        if (variation > 2.5) variation = 2.5;
        const svg = document.querySelector('.curved-spinner-container svg') as SVGSVGElement | null;
        if (svg) {
          svg.style.animationDuration = `${2.5 / variation}s`;
          gsap.to(svg, { filter: `blur(${Math.abs(velocity) > 200 ? 2 : 0}px)`, duration: 0.3 });
        }
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  return (
    <main style={{ paddingTop: '72px' }}>
      {/* Page Header */}
      <div style={{ background: '#f5f5f5', padding: '120px 0 80px' }}>
        <div className="container-main text-center">
          <h1
            className="font-normal"
            style={{ fontSize: 'clamp(36px, 6vw, 96px)', lineHeight: 1.0 }}
          >
            Seller Hub
          </h1>
          <p className="mt-3 text-base" style={{ color: '#a0a0a0' }}>
            Kelola akun, pantau penjualan, dan kembangkan bisnis digitalmu
          </p>
        </div>
      </div>

      {/* Curved Text Spinner */}
      <div ref={headerRef} className="py-16">
        <div className="curved-spinner-container">
          <svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <path
                id="circlePath"
                fill="none"
                d="M 227 120 A 107 107 0 1 1 227.1 119.9"
              />
            </defs>
            <g className="group1">
              <text
                fill="#000000"
                style={{ fontFamily: 'Instrument Sans, sans-serif', fontSize: '22px', letterSpacing: '2px' }}
              >
                <textPath href="#circlePath">
                  JUAL AKUN &bull; JUAL AKUN &bull; JUAL AKUN &bull;{' '}
                </textPath>
              </text>
            </g>
            <g className="group2">
              <text
                fill="#000000"
                style={{ fontFamily: 'Instrument Sans, sans-serif', fontSize: '22px', letterSpacing: '2px' }}
              >
                <textPath href="#circlePath" startOffset="50%">
                  JUAL AKUN &bull; JUAL AKUN &bull; JUAL AKUN &bull;{' '}
                </textPath>
              </text>
            </g>
          </svg>
          <button className="center-btn" aria-label="Scroll down">
            <ChevronDown size={24} color="#ffffff" />
          </button>
        </div>

        <div className="text-center mt-8">
          <h3 className="font-normal text-2xl">Mulai berjualan</h3>
          <p className="mt-2 text-base mx-auto" style={{ color: '#a0a0a0', maxWidth: '480px' }}>
            Daftar akunmu dan dapatkan exposure ke ribuan buyer aktif
          </p>
        </div>
      </div>

      {/* Seller Dashboard Preview */}
      <div className="container-main" style={{ padding: '80px 24px' }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left - Dashboard Mockup */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}
          >
            <img
              src="/images/dashboard-mockup.jpg"
              alt="Seller Dashboard"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Right - Features */}
          <div ref={leftRef} className="flex flex-col gap-8 justify-center">
            {features.map((feature) => (
              <div key={feature.title} className="flex gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0"
                  style={{ background: '#6e2c82' }}
                >
                  {feature.icon}
                </div>
                <div>
                  <h4 className="font-normal text-lg">{feature.title}</h4>
                  <p className="mt-1 text-sm" style={{ color: '#a0a0a0', lineHeight: 1.5 }}>
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div style={{ background: '#f5f5f5', padding: '80px 0' }}>
        <div className="container-main">
          <div className="text-center mb-16">
            <h2
              className="font-normal"
              style={{ fontSize: 'clamp(28px, 4vw, 64px)', lineHeight: 1.1 }}
            >
              Biaya Transaksi
            </h2>
            <p className="mt-3 text-base" style={{ color: '#a0a0a0' }}>
              Transparan dan kompetitif
            </p>
          </div>

          <div
            ref={pricingRef}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className="relative card-hover"
                style={{
                  background: plan.highlighted ? '#111111' : '#ffffff',
                  color: plan.highlighted ? '#ffffff' : '#000000',
                  borderRadius: '16px',
                  padding: '32px',
                }}
              >
                {plan.highlighted && (
                  <span
                    className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs px-3 py-1 rounded-full text-white"
                    style={{ background: '#6e2c82' }}
                  >
                    POPULER
                  </span>
                )}
                <h3
                  className="font-normal"
                  style={{ fontSize: '20px', lineHeight: 1.2 }}
                >
                  {plan.name}
                </h3>
                <div
                  className="mt-4 font-normal"
                  style={{ fontSize: 'clamp(24px, 3vw, 36px)', lineHeight: 1.1 }}
                >
                  {plan.price}
                </div>
                <p className="mt-2 text-sm" style={{ color: plan.highlighted ? '#a0a0a0' : '#a0a0a0' }}>
                  {plan.fee}
                </p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <CheckCircle size={14} style={{ color: plan.highlighted ? '#6e2c82' : '#6e2c82' }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Link
                    to="#"
                    className="pill-btn w-full justify-center block text-center"
                    style={{
                      background: plan.highlighted ? '#6e2c82' : '#f5f5f5',
                      color: plan.highlighted ? '#ffffff' : '#000000',
                      border: plan.highlighted ? 'none' : '1px solid #e5e5e5',
                      padding: '12px 24px',
                    }}
                  >
                    {plan.name === 'Enterprise' ? 'Hubungi Kami' : plan.name === 'Pro' ? 'Mulai Pro' : 'Daftar Gratis'}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
