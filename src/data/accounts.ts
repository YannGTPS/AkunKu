export interface Account {
  id: string;
  username: string;
  platform: 'TikTok' | 'Instagram' | 'YouTube' | 'X' | 'Facebook';
  niche: string;
  followers: string;
  following?: string;
  posts: string;
  age: string;
  engagementRate?: string;
  avgLikes?: string;
  price: string;
  image: string;
  description: string;
  seller: {
    name: string;
    avatar: string;
    verified: boolean;
    joinDate: string;
    transactions: number;
    rating: number;
    reviews: number;
  };
  featured?: boolean;
}

export const accounts: Account[] = [
  {
    id: '1',
    username: '@fashion_daily',
    platform: 'TikTok',
    niche: 'Fashion',
    followers: '125K',
    following: '234',
    posts: '340',
    age: '2 tahun',
    engagementRate: '4.2%',
    avgLikes: '5.2K',
    price: 'Rp 4.500.000',
    image: '/images/account-tiktok-fashion.jpg',
    description: 'Akun TikTok fashion dengan audience aktif dan engaged. Konten daily OOTD, fashion tips, dan styling hacks. Followers mayoritas perempuan usia 18-34 tahun. Akun tumbuh organik tanpa bot atau fake followers. Siap dipindahkan dengan email dan nomor yang dapat diganti.',
    seller: { name: 'Arya Wijaya', avatar: '/images/avatar-1.jpg', verified: true, joinDate: 'Maret 2024', transactions: 156, rating: 4.8, reviews: 23 },
    featured: true,
  },
  {
    id: '2',
    username: '@foodie_jakarta',
    platform: 'Instagram',
    niche: 'Food',
    followers: '89K',
    following: '580',
    posts: '280',
    age: '1.5 tahun',
    engagementRate: '5.1%',
    avgLikes: '4.8K',
    price: 'Rp 3.200.000',
    image: '/images/account-instagram-food.jpg',
    description: 'Akun Instagram food review Jakarta dengan konten aesthetic. Review street food, cafe hits, dan resep simple. Audience dominan Jakarta dan sekitarnya. Banyak kolaborasi dengan UMKM kuliner.',
    seller: { name: 'Dina Putri', avatar: '/images/avatar-2.jpg', verified: true, joinDate: 'Januari 2024', transactions: 89, rating: 4.9, reviews: 18 },
    featured: true,
  },
  {
    id: '3',
    username: '@gamingpro',
    platform: 'YouTube',
    niche: 'Gaming',
    followers: '250K',
    following: '45',
    posts: '150',
    age: '3 tahun',
    engagementRate: '3.8%',
    avgLikes: '12K',
    price: 'Rp 12.000.000',
    image: '/images/account-youtube-gaming.jpg',
    description: 'Channel YouTube gaming dengan 250K subscribers. Konten gameplay, review game, dan live streaming highlights. Monetization aktif, AdSense menghasilkan Rp 5-8 juta/bulan. Audience global dengan dominasi Indonesia dan Malaysia.',
    seller: { name: 'Rian Saputra', avatar: '/images/avatar-3.jpg', verified: true, joinDate: 'Juni 2023', transactions: 42, rating: 4.7, reviews: 15 },
    featured: true,
  },
  {
    id: '4',
    username: '@techinsider',
    platform: 'X',
    niche: 'Technology',
    followers: '45K',
    following: '312',
    posts: '1.200',
    age: '2.5 tahun',
    engagementRate: '2.9%',
    avgLikes: '1.3K',
    price: 'Rp 2.800.000',
    image: '/images/account-x-tech.jpg',
    description: 'Akun X/Twitter tech news dengan followers aktif dan engaged. Coverage terbaru seputar gadget, AI, startup Indonesia. Banyak retweet dan quote dari akun besar. Cocok untuk brand tech atau agency.',
    seller: { name: 'Lina Hartati', avatar: '/images/avatar-4.jpg', verified: false, joinDate: 'Agustus 2024', transactions: 34, rating: 4.5, reviews: 12 },
    featured: false,
  },
  {
    id: '5',
    username: '@learnwithme',
    platform: 'TikTok',
    niche: 'Education',
    followers: '78K',
    following: '120',
    posts: '200',
    age: '1 tahun',
    engagementRate: '6.3%',
    avgLikes: '4.9K',
    price: 'Rp 2.100.000',
    image: '/images/account-tiktok-edu.jpg',
    description: 'Akun TikTok edukasi dengan konten tips belajar, motivasi, dan life hacks. Audience pelajar dan mahasiswa. Growth rate tinggi, rata-rata 2K followers baru per minggu. Konten viral potensial tinggi.',
    seller: { name: 'Arya Wijaya', avatar: '/images/avatar-1.jpg', verified: true, joinDate: 'Maret 2024', transactions: 156, rating: 4.8, reviews: 23 },
    featured: false,
  },
  {
    id: '6',
    username: '@travelbali',
    platform: 'Instagram',
    niche: 'Travel',
    followers: '156K',
    following: '890',
    posts: '420',
    age: '3 tahun',
    engagementRate: '4.5%',
    avgLikes: '7.1K',
    price: 'Rp 6.800.000',
    image: '/images/account-instagram-food.jpg',
    description: 'Akun Instagram travel fokus Bali dan Indonesia. Konten foto landscape, hotel review, dan travel tips. Banyak kolaborasi dengan hotel dan travel agency. Audience internasional 40%.',
    seller: { name: 'Dina Putri', avatar: '/images/avatar-2.jpg', verified: true, joinDate: 'Januari 2024', transactions: 89, rating: 4.9, reviews: 18 },
    featured: false,
  },
  {
    id: '7',
    username: '@motovlog_id',
    platform: 'YouTube',
    niche: 'Automotive',
    followers: '95K',
    following: '67',
    posts: '85',
    age: '2 tahun',
    engagementRate: '5.2%',
    avgLikes: '8.5K',
    price: 'Rp 5.500.000',
    image: '/images/account-youtube-gaming.jpg',
    description: 'Channel YouTube motovlog Indonesia dengan konten touring, review motor, dan tips berkendara. Subscriber loyal, view duration tinggi. Banyak endorse dari brand motor dan apparel.',
    seller: { name: 'Rian Saputra', avatar: '/images/avatar-3.jpg', verified: true, joinDate: 'Juni 2023', transactions: 42, rating: 4.7, reviews: 15 },
    featured: false,
  },
  {
    id: '8',
    username: '@cryptoind',
    platform: 'X',
    niche: 'Finance',
    followers: '32K',
    following: '156',
    posts: '3.400',
    age: '1.5 tahun',
    engagementRate: '3.1%',
    avgLikes: '980',
    price: 'Rp 1.800.000',
    image: '/images/account-x-tech.jpg',
    description: 'Akun X crypto dan finance Indonesia. Analisis market, berita crypto, dan tips investasi. Audience trader dan investor aktif. Engagement tinggi saat market volatile.',
    seller: { name: 'Lina Hartati', avatar: '/images/avatar-4.jpg', verified: false, joinDate: 'Agustus 2024', transactions: 34, rating: 4.5, reviews: 12 },
    featured: false,
  },
  {
    id: '9',
    username: '@dancecover',
    platform: 'TikTok',
    niche: 'Entertainment',
    followers: '210K',
    following: '89',
    posts: '520',
    age: '2.5 tahun',
    engagementRate: '7.8%',
    avgLikes: '16.4K',
    price: 'Rp 8.900.000',
    image: '/images/account-tiktok-fashion.jpg',
    description: 'Akun TikTok dance cover viral dengan 210K followers. Konten K-pop dance cover, trending dances, dan choreography. Audience dominan Gen Z. Banyak brand collaboration dari fashion dan beauty.',
    seller: { name: 'Arya Wijaya', avatar: '/images/avatar-1.jpg', verified: true, joinDate: 'Maret 2024', transactions: 156, rating: 4.8, reviews: 23 },
    featured: false,
  },
];

export const platforms = [
  { name: 'TikTok', count: '5,200+ akun', icon: 'Music2' },
  { name: 'Instagram', count: '3,800+ akun', icon: 'Camera' },
  { name: 'YouTube', count: '2,100+ akun', icon: 'Play' },
  { name: 'X / Twitter', count: '1,900+ akun', icon: 'Twitter' },
  { name: 'Facebook', count: '980+ akun', icon: 'Facebook' },
];

export const niches = [
  'Fashion', 'Gaming', 'Education', 'Food', 'Travel',
  'Business', 'Entertainment', 'Health', 'Technology', 'Automotive', 'Finance'
];
