import { useParams, Link } from 'react-router-dom';
import { Heart, MessageCircle, Star, CheckCircle } from 'lucide-react';
import { accounts } from '@/data/accounts';
import AccountCard from '@/components/AccountCard';
import { useState } from 'react';

export default function AccountDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [wishlisted, setWishlisted] = useState(false);

  const account = accounts.find((a) => a.id === id);
  const similarAccounts = accounts
    .filter((a) => a.id !== id && (a.platform === account?.platform || a.niche === account?.niche))
    .slice(0, 3);

  if (!account) {
    return (
      <main style={{ paddingTop: '72px' }} className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-normal">Akun tidak ditemukan</h2>
          <Link to="/marketplace" className="mt-4 inline-block text-sm underline">
            Kembali ke Marketplace
          </Link>
        </div>
      </main>
    );
  }

  const stats = [
    { label: 'Followers', value: account.followers },
    { label: 'Following', value: account.following || '-' },
    { label: 'Posts', value: account.posts },
    { label: 'Account Age', value: account.age },
    { label: 'Engagement Rate', value: account.engagementRate || '-' },
    { label: 'Avg Likes', value: account.avgLikes || '-' },
  ];

  return (
    <main style={{ paddingTop: '72px' }}>
      {/* Breadcrumb */}
      <div className="container-main" style={{ padding: '24px' }}>
        <nav className="text-xs" style={{ color: '#a0a0a0' }}>
          <Link to="/marketplace" className="hover:underline">Marketplace</Link>
          <span className="mx-2">&rarr;</span>
          <Link to={`/marketplace?platform=${account.platform}`} className="hover:underline">
            {account.platform}
          </Link>
          <span className="mx-2">&rarr;</span>
          <span>{account.username}</span>
        </nav>
      </div>

      {/* Account Hero */}
      <div className="container-main" style={{ padding: '0 24px 48px' }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left - Images */}
          <div>
            <div
              className="rounded-2xl overflow-hidden"
              style={{ background: '#f5f5f5', aspectRatio: '16/9' }}
            >
              <img
                src={account.image}
                alt={account.username}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right - Info */}
          <div>
            {/* Platform Badge */}
            <span
              className="inline-block text-xs px-4 py-1.5 rounded-full"
              style={{ background: '#f5f5f5' }}
            >
              {account.platform} Account
            </span>

            {/* Username */}
            <h1
              className="font-normal mt-3"
              style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.1 }}
            >
              {account.username}
            </h1>

            {/* Niche */}
            <span
              className="inline-block text-xs px-3 py-1 rounded-xl mt-3 text-white"
              style={{ background: '#6e2c82' }}
            >
              {account.niche}
            </span>

            {/* Price */}
            <div
              className="mt-4 font-mono-data font-medium"
              style={{ fontSize: 'clamp(24px, 3vw, 36px)', color: '#6e2c82' }}
            >
              {account.price}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-3 mt-6">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-xl"
                  style={{ background: '#f5f5f5' }}
                >
                  <p className="text-xs" style={{ color: '#a0a0a0' }}>{stat.label}</p>
                  <p className="text-sm font-medium mt-1">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* CTA Row */}
            <div className="flex gap-3 mt-8">
              <button
                className="pill-btn-lg flex-1 justify-center"
              >
                Beli Sekarang
              </button>
              <button
                className="pill-btn px-6 justify-center"
                style={{
                  background: '#f5f5f5',
                  color: '#000000',
                  border: '1px solid #e5e5e5',
                }}
              >
                Nego Harga
              </button>
              <button
                onClick={() => setWishlisted(!wishlisted)}
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 shrink-0"
                style={{
                  background: wishlisted ? '#6e2c82' : '#f5f5f5',
                }}
              >
                <Heart
                  size={18}
                  style={{
                    color: wishlisted ? '#fff' : '#000',
                    fill: wishlisted ? '#fff' : 'none',
                  }}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Seller Info */}
      <div className="container-main" style={{ padding: '0 24px' }}>
        <div
          className="flex flex-col sm:flex-row items-start sm:items-center gap-6 p-8 rounded-2xl"
          style={{ background: '#f5f5f5' }}
        >
          <img
            src={account.seller.avatar}
            alt={account.seller.name}
            className="w-16 h-16 rounded-full object-cover shrink-0"
            style={{ background: '#e5e5e5' }}
          />
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="font-normal text-lg">{account.seller.name}</h4>
              {account.seller.verified && (
                <span
                  className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full text-white"
                  style={{ background: '#0cc0df' }}
                >
                  <CheckCircle size={10} /> Terverifikasi
                </span>
              )}
            </div>
            <p className="text-sm mt-1" style={{ color: '#a0a0a0' }}>
              Bergabung sejak {account.seller.joinDate} &bull; {account.seller.transactions} transaksi berhasil
            </p>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star
                    key={i}
                    size={14}
                    style={{
                      color: i < Math.floor(account.seller.rating) ? '#f59e0b' : '#d4d4d4',
                      fill: i < Math.floor(account.seller.rating) ? '#f59e0b' : 'none',
                    }}
                  />
                ))}
              </div>
              <span className="text-sm font-medium">{account.seller.rating}</span>
              <span className="text-xs" style={{ color: '#a0a0a0' }}>
                ({account.seller.reviews} reviews)
              </span>
            </div>
          </div>
          <button
            className="pill-btn-primary flex items-center gap-2"
          >
            <MessageCircle size={16} />
            Chat Seller
          </button>
        </div>
      </div>

      {/* Account Description */}
      <div className="container-main" style={{ padding: '48px 24px' }}>
        <h3 className="font-normal text-2xl mb-6">Deskripsi Akun</h3>
        <div
          className="text-base leading-relaxed"
          style={{ color: '#444', lineHeight: 1.8 }}
        >
          {account.description.split('\n\n').map((paragraph, i) => (
            <p key={i} className="mb-4">{paragraph}</p>
          ))}
        </div>
      </div>

      {/* Similar Accounts */}
      {similarAccounts.length > 0 && (
        <div className="container-main" style={{ padding: '48px 24px 80px' }}>
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-normal text-2xl">Akun Serupa</h3>
            <Link
              to="/marketplace"
              className="text-sm font-medium transition-opacity duration-300 hover:opacity-60"
            >
              Lihat Semua &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {similarAccounts.map((a) => (
              <AccountCard key={a.id} account={a} />
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
