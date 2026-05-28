import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { accounts, platforms, niches } from '@/data/accounts';
import AccountCard from '@/components/AccountCard';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function MarketplacePage() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [platform, setPlatform] = useState(searchParams.get('platform') || 'Semua');
  const [niche, setNiche] = useState('Semua');
  const [sort, setSort] = useState('Terbaru');
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const headerRef = useScrollReveal<HTMLDivElement>({ y: 30 });

  const filteredAccounts = useMemo(() => {
    let result = [...accounts];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (a) =>
          a.username.toLowerCase().includes(q) ||
          a.niche.toLowerCase().includes(q) ||
          a.platform.toLowerCase().includes(q)
      );
    }

    if (platform !== 'Semua') {
      result = result.filter((a) => a.platform === platform);
    }

    if (niche !== 'Semua') {
      result = result.filter((a) => a.niche === niche);
    }

    switch (sort) {
      case 'Harga Terendah':
        result.sort((a, b) => {
          const pa = parseInt(a.price.replace(/\D/g, ''));
          const pb = parseInt(b.price.replace(/\D/g, ''));
          return pa - pb;
        });
        break;
      case 'Harga Tertinggi':
        result.sort((a, b) => {
          const pa = parseInt(a.price.replace(/\D/g, ''));
          const pb = parseInt(b.price.replace(/\D/g, ''));
          return pb - pa;
        });
        break;
      case 'Followers Terbanyak':
        result.sort((a, b) => {
          const fa = parseFloat(a.followers.replace(/[^0-9.]/g, ''));
          const fb = parseFloat(b.followers.replace(/[^0-9.]/g, ''));
          return fb - fa;
        });
        break;
      default:
        break;
    }

    return result;
  }, [search, platform, niche, sort]);

  const itemsPerPage = 6;
  const totalPages = Math.ceil(filteredAccounts.length / itemsPerPage);
  const paginatedAccounts = filteredAccounts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const applyFilters = () => {
    setCurrentPage(1);
    setMobileFilterOpen(false);
  };

  return (
    <main style={{ paddingTop: '72px' }}>
      {/* Page Header */}
      <div style={{ background: '#f5f5f5', padding: '120px 0 80px' }}>
        <div ref={headerRef} className="container-main">
          <h1
            className="font-normal"
            style={{ fontSize: 'clamp(36px, 6vw, 96px)', lineHeight: 1.0 }}
          >
            Marketplace
          </h1>
          <p className="mt-3 text-base" style={{ color: '#a0a0a0', maxWidth: '600px' }}>
            Temukan akun media sosial berkualitas dari seller terverifikasi
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div
        className="sticky z-[5]"
        style={{
          background: '#ffffff',
          borderBottom: '1px solid #e5e5e5',
          padding: '16px 0',
          top: '72px',
        }}
      >
        <div className="container-main">
          {/* Desktop Filters */}
          <div className="hidden lg:flex items-center gap-3 flex-wrap">
            <div className="relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#a0a0a0' }} />
              <input
                type="text"
                placeholder="Cari akun..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 pr-4 py-2.5 rounded-full text-sm outline-none"
                style={{ background: '#f5f5f5', width: '280px' }}
              />
            </div>

            <select
              value={platform}
              onChange={(e) => { setPlatform(e.target.value); setCurrentPage(1); }}
              className="px-5 py-2.5 rounded-full text-sm outline-none cursor-pointer"
              style={{ background: '#f5f5f5' }}
            >
              <option>Semua Platform</option>
              {platforms.map((p) => (
                <option key={p.name} value={p.name}>{p.name}</option>
              ))}
            </select>

            <select
              value={niche}
              onChange={(e) => { setNiche(e.target.value); setCurrentPage(1); }}
              className="px-5 py-2.5 rounded-full text-sm outline-none cursor-pointer"
              style={{ background: '#f5f5f5' }}
            >
              <option>Semua Niche</option>
              {niches.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="px-5 py-2.5 rounded-full text-sm outline-none cursor-pointer"
              style={{ background: '#f5f5f5' }}
            >
              <option>Terbaru</option>
              <option>Harga Terendah</option>
              <option>Harga Tertinggi</option>
              <option>Followers Terbanyak</option>
            </select>
          </div>

          {/* Mobile Filter Button */}
          <div className="lg:hidden flex items-center gap-3">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#a0a0a0' }} />
              <input
                type="text"
                placeholder="Cari akun..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-full text-sm outline-none"
                style={{ background: '#f5f5f5' }}
              />
            </div>
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
              style={{ background: '#f5f5f5' }}
            >
              <SlidersHorizontal size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Listings Grid */}
      <div className="container-main" style={{ padding: '48px 24px' }}>
        {paginatedAccounts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedAccounts.map((account) => (
                <AccountCard key={account.id} account={account} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-12">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 text-sm transition-opacity duration-300 hover:opacity-60 disabled:opacity-30"
                >
                  &larr; Prev
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className="w-10 h-10 rounded-full text-sm font-medium transition-all duration-300"
                    style={{
                      background: currentPage === page ? '#000000' : '#f5f5f5',
                      color: currentPage === page ? '#ffffff' : '#000000',
                    }}
                  >
                    {page}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 text-sm transition-opacity duration-300 hover:opacity-60 disabled:opacity-30"
                >
                  Next &rarr;
                </button>
              </div>
            )}
          </>
        ) : (
          /* Empty State */
          <div className="text-center py-20">
            <img
              src="/images/empty-state.jpg"
              alt="No results"
              className="w-32 h-32 mx-auto mb-6 object-contain opacity-50"
            />
            <h3
              className="font-normal"
              style={{ fontSize: '24px', lineHeight: 1.1 }}
            >
              Tidak ada akun yang cocok
            </h3>
            <p className="mt-2 text-base" style={{ color: '#a0a0a0' }}>
              Coba ubah filter atau kata kunci pencarian
            </p>
          </div>
        )}
      </div>

      {/* Mobile Filter Overlay */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-[60] bg-white lg:hidden">
          <div className="container-main h-full flex flex-col py-6">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-medium">Filter</h3>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="text-sm"
                style={{ color: '#a0a0a0' }}
              >
                Tutup
              </button>
            </div>

            <div className="flex flex-col gap-6 flex-1">
              <div>
                <label className="text-sm font-medium mb-2 block">Platform</label>
                <select
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                  style={{ background: '#f5f5f5' }}
                >
                  <option>Semua</option>
                  {platforms.map((p) => (
                    <option key={p.name} value={p.name}>{p.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Niche</label>
                <select
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                  style={{ background: '#f5f5f5' }}
                >
                  <option>Semua</option>
                  {niches.map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Urutkan</label>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                  style={{ background: '#f5f5f5' }}
                >
                  <option>Terbaru</option>
                  <option>Harga Terendah</option>
                  <option>Harga Tertinggi</option>
                  <option>Followers Terbanyak</option>
                </select>
              </div>
            </div>

            <button
              onClick={applyFilters}
              className="pill-btn-primary w-full justify-center py-3 mt-6"
            >
              Terapkan Filter
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
