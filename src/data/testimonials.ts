export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    quote: 'Proses beli akun TikTok sangat mulus. Seller responsif, akun sesuai deskripsi, dan transfer kredensial aman. Garansi 30 hari juga bikin tenang.',
    author: 'Andi Pratama',
    role: 'Pemilik UMKM Fashion',
    avatar: '/images/avatar-1.jpg',
  },
  {
    id: '2',
    quote: 'Sudah 3 kali jual akun di AkunKu. Proses verifikasi cepat, penarikan dana lancar, dan tim support sangat membantu. Platform terbaik untuk jual beli akun.',
    author: 'Siti Rahmawati',
    role: 'Social Media Manager',
    avatar: '/images/avatar-2.jpg',
  },
  {
    id: '3',
    quote: 'Sistem escrownya bikin transaksi jadi aman. Dana baru dilepas setelah akun berhasil diterima. Recommended banget untuk pembeli pertama kali!',
    author: 'Budi Santoso',
    role: 'Digital Marketer',
    avatar: '/images/avatar-3.jpg',
  },
  {
    id: '4',
    quote: 'Dari nol sampai punya 3 akun berkualitas untuk agency klien. Filter dan search marketplace sangat membantu mencari akun sesuai budget dan kebutuhan.',
    author: 'Maya Indah',
    role: 'Founder Media Agency',
    avatar: '/images/avatar-4.jpg',
  },
];

export const stats = [
  { value: '15,000+', label: 'Akun Terjual' },
  { value: '8,500+', label: 'Seller Aktif' },
  { value: 'Rp 12M+', label: 'Nilai Transaksi' },
  { value: '99.2%', label: 'Tingkat Kepuasan' },
];

export const howItWorksSteps = [
  {
    id: '1',
    title: 'Pilih Akun',
    description: 'Telusuri ribuan akun terverifikasi dengan filter niche, followers, dan harga.',
    icon: 'Search',
    color: '#6e2c82',
  },
  {
    id: '2',
    title: 'Nego & Bayar',
    description: 'Hubungi seller, negosiasi harga, dan bayar melalui sistem escrow AkunKu.',
    icon: 'MessageCircle',
    color: '#0cc0df',
  },
  {
    id: '3',
    title: 'Terima & Gunakan',
    description: 'Akun diteruskan setelah pembayaran terverifikasi. Garansi 30 hari aktif otomatis.',
    icon: 'CheckCircle',
    color: '#111111',
  },
];

export const securityFeatures = [
  {
    id: '1',
    title: 'Escrow Terjamin',
    description: 'Dana disimpan aman hingga akun diterima dan diverifikasi buyer.',
    icon: 'Shield',
  },
  {
    id: '2',
    title: 'Verifikasi Manual',
    description: 'Tim AkunKu memeriksa setiap akun sebelum listing aktif.',
    icon: 'UserCheck',
  },
  {
    id: '3',
    title: 'Garansi 30 Hari',
    description: 'Jaminan penggantian atau refund jika akun bermasalah.',
    icon: 'RefreshCw',
  },
  {
    id: '4',
    title: 'Enkripsi SSL',
    description: 'Semua data transaksi dilindungi enkripsi AES-256.',
    icon: 'Lock',
  },
];
