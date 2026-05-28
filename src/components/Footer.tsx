import { Link } from 'react-router-dom';
import { Instagram, Twitter, Youtube } from 'lucide-react';

const footerLinks = {
  platform: {
    title: 'Platform',
    links: [
      { label: 'TikTok', href: '/marketplace?platform=TikTok' },
      { label: 'Instagram', href: '/marketplace?platform=Instagram' },
      { label: 'YouTube', href: '/marketplace?platform=YouTube' },
      { label: 'X/Twitter', href: '/marketplace?platform=X' },
      { label: 'Facebook', href: '/marketplace?platform=Facebook' },
    ],
  },
  help: {
    title: 'Bantuan',
    links: [
      { label: 'Cara Kerja', href: '/#how-it-works' },
      { label: 'Keamanan', href: '/#security' },
      { label: 'FAQ', href: '#' },
      { label: 'Syarat & Ketentuan', href: '#' },
      { label: 'Kebijakan Privasi', href: '#' },
    ],
  },
  community: {
    title: 'Komunitas',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'Forum', href: '#' },
      { label: 'Affiliate Program', href: '#' },
      { label: 'Reseller', href: '#' },
    ],
  },
  contact: {
    title: 'Kontak',
    links: [
      { label: 'support@akunku.id', href: 'mailto:support@akunku.id' },
      { label: 'WhatsApp', href: '#' },
      { label: 'Telegram', href: 'https://t.me/csakunku' },
    ],
  },
};

export default function Footer() {
  return (
    <footer style={{ background: '#030303', color: '#ffffff' }}>
      <div className="container-main pt-20 pb-10">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-1 lg:pr-4">
            <Link to="/" className="inline-block">
              <span className="text-xl font-medium">
                Akun<span style={{ color: '#6e2c82' }}>Ku</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: '#a0a0a0' }}>
              Platform jual beli akun media sosial terpercaya di Indonesia. Verifikasi manual, escrow terjamin.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a href="#" className="transition-colors duration-300 hover:text-white" style={{ color: '#a0a0a0' }}>
                <Instagram size={20} />
              </a>
              <a href="#" className="transition-colors duration-300 hover:text-white" style={{ color: '#a0a0a0' }}>
                <Twitter size={20} />
              </a>
              <a href="#" className="transition-colors duration-300 hover:text-white" style={{ color: '#a0a0a0' }}>
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h4 className="text-sm font-medium mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm transition-colors duration-300 hover:text-white"
                      style={{ color: '#a0a0a0' }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div
          className="mt-16 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4"
          style={{ borderTop: '1px solid #333' }}
        >
          <p className="text-xs" style={{ color: '#a0a0a0' }}>
            &copy; 2025 AkunKu. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: '#a0a0a0' }}>
            Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
}
