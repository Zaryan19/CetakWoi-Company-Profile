import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { NAV_LINKS, COMPANY_INFO } from '../../constants/navigation';
import { generateWaLink } from '../../utils/whatsapp';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const quoteUrl = generateWaLink(
    `Halo ${COMPANY_INFO.name}, saya ingin tanya harga cetak. Berikut kebutuhan saya:`
  );

  return (
    <>
      <header className="sticky top-0 z-50 w-full h-16 bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]">
        <div className="max-w-6xl h-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">

          {/* Brand Name */}
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="text-lg sm:text-xl font-bold tracking-[-0.03em] text-[#0F172A] focus:outline-none"
            aria-label={`${COMPANY_INFO.name} Homepage`}
          >
            {COMPANY_INFO.name}
          </Link>

          {/* Desktop Navigation — 5 Multi-Page Routes with Clear Active Highlight */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Navigasi Utama">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `relative py-5 text-[13px] transition-colors duration-150 ${
                    isActive
                      ? 'text-[#0F172A] font-semibold after:content-[""] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#0F172A]'
                      : 'text-[#64748B] hover:text-[#0F172A] font-medium'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Primary CTA — 10% Orange Accent */}
          <div className="hidden md:flex items-center">
            <a
              href={quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-10 px-4 bg-[#F97316] hover:bg-[#EA580C] active:scale-[0.98] text-white text-xs sm:text-[13px] font-semibold rounded-[6px] transition-[background-color,transform] duration-150"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Tanya Harga via WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 -mr-2 text-[#0F172A] focus:outline-none"
            aria-expanded={isOpen}
            aria-label="Buka menu navigasi"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 h-[calc(100dvh-4rem)] z-50 bg-white border-t border-[#E2E8F0] px-5 py-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] flex flex-col justify-between overflow-y-auto">
          <nav className="flex flex-col divide-y divide-[#E2E8F0] border-b border-[#E2E8F0]">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `min-h-[48px] flex items-center justify-between text-sm px-2 rounded-[4px] ${
                    isActive
                      ? 'text-[#0F172A] font-bold bg-[#F8FAFC]'
                      : 'text-[#334155] hover:text-[#0F172A] font-medium'
                  }`
                }
              >
                <span>{link.name}</span>
                <span className="text-xs text-[#64748B]">→</span>
              </NavLink>
            ))}
          </nav>

          <div className="pt-5 mt-auto space-y-2.5">
            <a
              href={quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 flex items-center justify-center gap-2 px-4 bg-[#F97316] hover:bg-[#EA580C] active:scale-[0.98] text-white text-sm font-semibold rounded-[6px] transition-[background-color,transform] duration-150"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Tanya Harga via WhatsApp</span>
            </a>
            <p className="text-center text-xs text-[#64748B]">
              {COMPANY_INFO.workingHours}
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
