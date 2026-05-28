import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';

const navLinks = [
  { label: 'Beranda', href: '/' },
  { label: 'Marketplace', href: '/marketplace' },
  { label: 'Seller Hub', href: '/seller-hub' },
  { label: 'Blog', href: '/blog' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.9)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid #e5e5e5',
          height: '72px',
        }}
      >
        <div className="container-main h-full flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0">
            <span className="text-xl font-medium tracking-tight">
              Akun<span style={{ color: '#6e2c82' }}>Ku</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="relative text-sm font-normal transition-opacity duration-300 hover:opacity-60"
                style={{
                  borderBottom: isActive(link.href) ? '2px solid #000' : '2px solid transparent',
                  paddingBottom: '4px',
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="#"
              className="text-sm font-medium transition-opacity duration-300 hover:opacity-60"
            >
              Masuk
            </Link>
            <Link
              to="#"
              className="pill-btn-primary text-sm"
            >
              Daftar
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden flex flex-col justify-center items-center w-10 h-10"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <span className="block w-6 h-0.5 bg-black mb-2" />
            <span className="block w-6 h-0.5 bg-black" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-white transition-transform duration-400 lg:hidden ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="container-main h-full flex flex-col">
          {/* Close button */}
          <div className="flex justify-end pt-5">
            <button
              onClick={() => setMobileOpen(false)}
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ background: '#f5f5f5' }}
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 flex flex-col justify-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-3xl font-normal transition-opacity duration-300 hover:opacity-60"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTAs */}
          <div className="pb-10 flex flex-col gap-4">
            <Link
              to="#"
              className="text-center text-base font-medium py-3 rounded-full border"
              style={{ borderColor: '#e5e5e5' }}
            >
              Masuk
            </Link>
            <Link
              to="#"
              className="pill-btn-primary text-center text-base justify-center"
            >
              Daftar
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
