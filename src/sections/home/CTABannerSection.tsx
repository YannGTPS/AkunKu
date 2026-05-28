import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Link } from 'react-router-dom';

export default function CTABannerSection() {
  const contentRef = useScrollReveal<HTMLDivElement>({ y: 40, stagger: 0.1, children: true });

  return (
    <section style={{ background: '#030303', padding: '120px 0' }}>
      <div className="container-main">
        <div ref={contentRef} className="text-center max-w-2xl mx-auto">
          <h2
            className="font-normal"
            style={{
              fontSize: 'clamp(28px, 4vw, 64px)',
              lineHeight: 1.1,
              color: '#ffffff',
            }}
          >
            Mulai Berjualan di AkunKu
          </h2>
          <p
            className="mt-4 text-base lg:text-lg mx-auto"
            style={{ color: '#a0a0a0', maxWidth: '520px' }}
          >
            Jadikan akun media sosial yang tidak terpakai menjadi sumber penghasilan. Daftar gratis, listing cepat.
          </p>
          <div className="mt-8">
            <Link
              to="/seller-hub"
              className="pill-btn inline-flex"
              style={{
                background: '#6e2c82',
                color: '#ffffff',
                padding: '16px 32px',
                borderRadius: '48px',
                fontSize: '16px',
              }}
            >
              Daftar Jadi Seller
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
