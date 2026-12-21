import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '../../constants/navigation';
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
    'Halo PrintingGo, saya ingin berkonsultasi mengenai kebutuhan cetak & produksi korporat.'
  );

  return (
    <>
      <header className="sticky top-0 z-50 w-full h-16 bg-white/95 backdrop-blur-sm border-b border-[#E4E4E7]">
        <div className="max-w-6xl h-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* Brand Wordmark */}
          <NavLink
            to="/"
            className="flex items-baseline gap-2 group focus:outline-none"
            aria-label="PrintingGo Homepage"
          >
            <span className="text-lg sm:text-xl font-bold tracking-[-0.03em] text-[#1A1A1A]">
              PrintingGo<span className="text-[#114576]">.</span>
            </span>
          </NavLink>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `text-[13px] tracking-tight transition-colors duration-150 ${isActive
                    ? 'text-[#1A1A1A] font-semibold'
                    : 'text-[#52525B] hover:text-[#1A1A1A] font-normal'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Right Action */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-9 px-4 bg-[#1A1A1A] text-white text-xs font-semibold tracking-tight rounded-[4px] hover:bg-black/90 active:bg-neutral-800 transition-colors duration-150"
            >
              Minta Penawaran
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 -mr-2 text-[#52525B] hover:text-[#1A1A1A] focus:outline-none"
            aria-expanded={isOpen}
            aria-label="Toggle Navigation"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 h-[calc(100dvh-4rem)] z-50 bg-white border-t border-[#E4E4E7] px-5 py-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] flex flex-col justify-between overflow-y-auto">
          <nav className="flex flex-col divide-y divide-[#E4E4E7] border-b border-[#E4E4E7]">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `min-h-[48px] flex items-center justify-between text-sm tracking-tight ${
                    isActive ? 'text-[#1A1A1A] font-bold' : 'text-[#52525B] hover:text-[#1A1A1A] font-medium'
                  }`
                }
              >
                <span>{link.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#52525B]" />
              </NavLink>
            ))}
          </nav>

          <div className="pt-5 mt-auto space-y-2.5">
            <a
              href={quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 flex items-center justify-center gap-2 px-4 bg-[#1A1A1A] text-white text-sm font-semibold rounded-[4px] hover:bg-black active:bg-neutral-800 transition-colors"
            >
              <span>Minta Penawaran via WhatsApp</span>
            </a>
            <p className="text-center text-xs text-[#52525B]">
              Senin - Jumat, 08:30 - 17:30 WIB
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
