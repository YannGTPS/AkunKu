export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  thumbnail: string;
  author: { name: string; avatar: string };
  date: string;
  readTime: string;
  featured?: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Cara Memilih Akun TikTok yang Tepat untuk Bisnismu',
    excerpt: 'Panduan lengkap memilih akun TikTok sesuai kebutuhan bisnis, dari analisis niche hingga verifikasi kualitas followers.',
    content: `Memilih akun TikTok untuk bisnis bukanlah keputusan yang bisa diambil sembarangan. Ada banyak faktor yang perlu dipertimbangkan untuk memastikan akun tersebut benar-benar sesuai dengan kebutuhan dan tujuan bisnis Anda.\n\n## Analisis Niche dan Target Audience\n\nLangkah pertama adalah memahami niche akun tersebut. Apakah kontennya sejalan dengan produk atau layanan yang Anda tawarkan? Jika Anda menjual produk fashion, maka akun dengan niche fashion dan lifestyle akan lebih relevan dibandingkan akun gaming.\n\nPeriksa demografi followers akun tersebut. Platform analitik seperti Social Blade atau HypeAuditor bisa membantu Anda mendapatkan insight demografi audience. Pastikan mayoritas followers berada dalam range usia dan lokasi yang sesuai dengan target market Anda.\n\n## Verifikasi Kualitas Followers\n\nBanyak akun yang membeli followers bot untuk memperbesar angka. Ini bisa dideteksi dengan beberapa cara:\n\n- Perbandingan likes dan followers yang tidak wajar (engagement rate di bawah 1%)\n- Komentar yang generik atau tidak relevan\n- Pertumbuhan followers yang tiba-tiba dalam waktu singkat\n- Profil followers yang terlihat spam atau tidak aktif\n\nGunakan tool analitik untuk memeriksa authenticity rate followers. Akun dengan authenticity rate di atas 85% umumnya dianggap berkualitas baik.\n\n## Evaluasi Konten dan Engagement\n\nLihat 30 post terakhir akun tersebut. Perhatikan:\n\n- Konsistensi jadwal posting\n- Kualitas konten (video editing, audio, pencahayaan)\n- Engagement organik (komentar bermakna, shares, saves)\n- Tren pertumbuhan views dan likes\n\nAkun dengan engagement rate 3-8% umumnya dianggap sangat baik untuk TikTok.\n\n## Kesimpulan\n\nMembeli akun TikTok adalah investasi yang signifikan. Luangkan waktu untuk riset dan verifikasi sebelum memutuskan. Jangan tergiur oleh angka followers yang besar jika kualitas dan relevansi tidak sesuai dengan kebutuhan bisnis Anda.`,
    category: 'Strategi',
    thumbnail: '/images/blog-featured.jpg',
    author: { name: 'Tim AkunKu', avatar: '/images/avatar-1.jpg' },
    date: '15 Jan 2025',
    readTime: '8 menit',
    featured: true,
  },
  {
    id: '2',
    title: 'Panduan Lengkap Menjual Akun Media Sosial dengan Aman',
    excerpt: 'Langkah-langkah menjual akun media sosial secara legal dan aman melalui platform escrow.',
    content: 'Konten artikel tentang cara menjual akun media sosial dengan aman...',
    category: 'Tutorial',
    thumbnail: '/images/blog-strategy.jpg',
    author: { name: 'Tim AkunKu', avatar: '/images/avatar-2.jpg' },
    date: '10 Jan 2025',
    readTime: '6 menit',
  },
  {
    id: '3',
    title: '5 Tren Akun Media Sosial yang Paling Diminati di 2025',
    excerpt: 'Tren akun media sosial paling populer tahun ini dan prediksi niche yang akan berkembang.',
    content: 'Konten artikel tentang tren akun media sosial...',
    category: 'Insight',
    thumbnail: '/images/blog-featured.jpg',
    author: { name: 'Tim AkunKu', avatar: '/images/avatar-3.jpg' },
    date: '5 Jan 2025',
    readTime: '5 menit',
  },
  {
    id: '4',
    title: 'Cara Meningkatkan Harga Jual Akun TikTokmu',
    excerpt: 'Strategi meningkatkan valuasi akun TikTok sebelum dijual untuk mendapatkan harga terbaik.',
    content: 'Konten artikel tentang meningkatkan harga jual akun...',
    category: 'Strategi',
    thumbnail: '/images/blog-strategy.jpg',
    author: { name: 'Tim AkunKu', avatar: '/images/avatar-4.jpg' },
    date: '1 Jan 2025',
    readTime: '7 menit',
  },
  {
    id: '5',
    title: 'Memahami Sistem Escrow dan Perlindungan Transaksi',
    excerpt: 'Bagaimana sistem escrow bekerja dan mengapa penting untuk transaksi akun media sosial.',
    content: 'Konten artikel tentang sistem escrow...',
    category: 'Tutorial',
    thumbnail: '/images/blog-featured.jpg',
    author: { name: 'Tim AkunKu', avatar: '/images/avatar-1.jpg' },
    date: '28 Des 2024',
    readTime: '4 menit',
  },
  {
    id: '6',
    title: 'Studi Kasus: Dari 0 ke 100K Followers dalam 6 Bulan',
    excerpt: 'Kisah sukses grow akun TikTok dari nol hingga 100K followers dengan strategi konten yang tepat.',
    content: 'Konten artikel studi kasus...',
    category: 'Insight',
    thumbnail: '/images/blog-strategy.jpg',
    author: { name: 'Tim AkunKu', avatar: '/images/avatar-2.jpg' },
    date: '20 Des 2024',
    readTime: '10 menit',
  },
];
