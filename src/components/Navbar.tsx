import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onBookCatering: () => void;
}

const NAV_LINKS = [
  { label: 'Our Story', href: '#story' },
  { label: 'Menu & Catering', href: '#menu' },
  { label: 'Order Info', href: '#order-info' },
  { label: 'Location & Hours', href: '#location' },
];

export function Navbar({ cartCount, onOpenCart, onBookCatering }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleBookClick = () => {
    setMobileMenuOpen(false);
    onBookCatering();
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0B192C]/88 backdrop-blur-md border-b border-[#C5A059]/20 shadow-[0_8px_32px_rgba(0,0,0,0.28)]'
          : 'bg-gradient-to-b from-[#0B192C]/85 via-[#0B192C]/45 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-6">
        {/* Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#FAF8F5] hover:text-[#C5A059] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
        >
          The Bluebay Bistro
        </a>

        {/* Desktop Smooth-Scroll Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#FAF8F5]/85"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#C5A059] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#C5A059] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions: Catering CTA + Cart Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleBookClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wide bg-[#C5A059] text-[#0B192C] rounded-sm hover:bg-[#D5B26E] active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F5]"
          >
            Book Catering / Event
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open order cart${cartCount > 0 ? `, ${cartCount} items` : ''}`}
            className="relative inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#C5A059]/40 bg-[#0B192C]/60 text-[#FAF8F5] hover:border-[#C5A059] hover:text-[#C5A059] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
          >
            <ShoppingBag className="w-5 h-5" strokeWidth={1.75} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1.5 flex items-center justify-center rounded-full bg-[#C5A059] text-[#0B192C] text-[11px] font-bold tabular-nums shadow-sm">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#FAF8F5]/20 text-[#FAF8F5] hover:border-[#C5A059] hover:text-[#C5A059] transition-colors shrink-0 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Sheet */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B192C]/98 backdrop-blur-xl border-b border-[#C5A059]/25 px-6 py-6">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-[#FAF8F5]/90 hover:text-[#C5A059] py-1.5 border-b border-[#FAF8F5]/10 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleBookClick}
              className="mt-2 w-full py-3 px-5 text-sm font-semibold bg-[#C5A059] text-[#0B192C] rounded-sm hover:bg-[#D5B26E] transition-colors cursor-pointer"
            >
              Book Catering / Event
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
