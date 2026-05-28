import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import type { Account } from '@/data/accounts';
import { useState } from 'react';

interface AccountCardProps {
  account: Account;
  featured?: boolean;
}

const platformColors: Record<string, string> = {
  TikTok: '#000000',
  Instagram: '#E4405F',
  YouTube: '#FF0000',
  X: '#000000',
  Facebook: '#1877F2',
};

export default function AccountCard({ account, featured = false }: AccountCardProps) {
  const [wishlisted, setWishlisted] = useState(false);

  return (
    <div
      className={`group card-hover ${featured ? 'lg:col-span-2' : ''}`}
      style={{
        background: '#f5f5f5',
        borderRadius: '16px',
        overflow: 'hidden',
      }}
    >
      {/* Thumbnail */}
      <div
        className="relative overflow-hidden"
        style={{
          aspectRatio: featured ? '21/9' : '16/9',
          background: '#e5e5e5',
        }}
      >
        <img
          src={account.image}
          alt={account.username}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Platform Badge */}
        <div
          className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
          style={{
            background: 'rgba(0,0,0,0.7)',
            color: '#ffffff',
          }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: platformColors[account.platform] || '#666' }}
          />
          {account.platform}
        </div>
        {/* Wishlist */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setWishlisted(!wishlisted);
          }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
          style={{
            background: wishlisted ? '#6e2c82' : 'rgba(0,0,0,0.5)',
          }}
        >
          <Heart
            size={14}
            className="transition-colors duration-300"
            style={{ color: wishlisted ? '#fff' : '#fff', fill: wishlisted ? '#fff' : 'none' }}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Niche Tag */}
        <span
          className="inline-block text-xs px-3 py-1 rounded-xl"
          style={{ background: '#e5e5e5' }}
        >
          {account.niche}
        </span>

        {/* Username */}
        <h3 className="text-lg font-normal mt-2">{account.username}</h3>

        {/* Stats */}
        <div className="flex flex-wrap gap-4 mt-3">
          <div>
            <p className="text-xs" style={{ color: '#a0a0a0' }}>Followers</p>
            <p className="text-sm font-medium font-mono-data">{account.followers}</p>
          </div>
          <div>
            <p className="text-xs" style={{ color: '#a0a0a0' }}>Posts</p>
            <p className="text-sm font-medium font-mono-data">{account.posts}</p>
          </div>
          <div>
            <p className="text-xs" style={{ color: '#a0a0a0' }}>Age</p>
            <p className="text-sm font-medium font-mono-data">{account.age}</p>
          </div>
        </div>

        {/* Price Row */}
        <div className="flex items-center justify-between mt-4 pt-4" style={{ borderTop: '1px solid #e5e5e5' }}>
          <span
            className="text-lg font-medium font-mono-data"
            style={{ color: '#6e2c82' }}
          >
            {account.price}
          </span>
          <Link
            to={`/account/${account.id}`}
            className="text-sm font-medium transition-opacity duration-300 hover:opacity-60"
          >
            Detail &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
