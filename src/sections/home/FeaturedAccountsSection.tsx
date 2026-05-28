import { Link } from 'react-router-dom';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import AccountCard from '@/components/AccountCard';
import { accounts } from '@/data/accounts';

export default function FeaturedAccountsSection() {
  const headerRef = useScrollReveal<HTMLDivElement>({ y: 30 });
  const gridRef = useScrollReveal<HTMLDivElement>({ y: 40, stagger: 0.15, children: true });

  const featuredAccounts = accounts.filter((a) => a.featured);

  return (
    <section className="bg-white" style={{ padding: '80px 0' }}>
      <div className="container-main">
        {/* Section Header */}
        <div ref={headerRef} className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2
              className="font-normal"
              style={{ fontSize: 'clamp(28px, 4vw, 64px)', lineHeight: 1.1 }}
            >
              Akun Unggulan
            </h2>
            <p className="mt-2 text-base" style={{ color: '#a0a0a0' }}>
              Kurasi terbaik tim AkunKu
            </p>
          </div>
          <Link
            to="/marketplace"
            className="text-sm font-medium transition-opacity duration-300 hover:opacity-60 shrink-0"
          >
            Lihat Semua &rarr;
          </Link>
        </div>

        {/* Cards Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          style={{ marginTop: '48px' }}
        >
          {featuredAccounts.map((account) => (
            <AccountCard
              key={account.id}
              account={account}
              featured={account.id === '1'}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
