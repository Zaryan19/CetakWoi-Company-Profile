import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, ArrowUpRight, MessageCircle } from 'lucide-react';
import { NAV_LINKS, SERVICE_CATEGORIES, COMPANY_INFO } from '../../constants/navigation';
import { generateWaLink } from '../../utils/whatsapp';

/**
 * Editorial Corporate Footer — Light Editorial Theme
 * Clean, plain-language business copy without technical jargon or PDF download clutter.
 */
const CURRENT_YEAR = new Date().getFullYear();

export const Footer = () => {
  const waUrl = generateWaLink('Halo PrintingGo, saya ingin konsultasi mengenai kebutuhan cetak perusahaan kami.');

  return (
    <footer className="w-full bg-[#F4F4F5] border-t border-[#E4E4E7] text-[#1A1A1A] pb-20 md:pb-0">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        
        {/* Main Grid: 4 Columns (Brand, Navigasi, Layanan, Workshop & Kontak) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Column 1: Brand & B2B Positioning (4 cols) */}
          <div className="lg:col-span-4 space-y-3.5">
            <Link to="/" className="inline-flex items-baseline gap-2">
              <span className="text-lg font-bold tracking-[-0.03em] text-[#1A1A1A]">
                PrintingGo<span className="text-[#114576]">.</span>
              </span>
            </Link>

            <p className="text-xs sm:text-[13px] text-[#52525B] leading-relaxed max-w-xs">
              Percetakan komersial dan kemasan B2B dengan workshop produksi sendiri di Pulogadung. Dukungan proofing warna, kontrol kualitas 3 tahap, dan faktur pajak.
            </p>

            <div className="pt-1">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-9 text-xs font-semibold text-[#1A1A1A] bg-white border border-[#E4E4E7] px-3.5 rounded-[4px] hover:border-[#1A1A1A] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#114576]" />
                <span>Konsultasi via WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Column 2: Navigasi (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1A1A1A]">
              Navigasi
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-xs sm:text-[13px] text-[#52525B] hover:text-[#1A1A1A] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Layanan Utama (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1A1A1A]">
              Layanan Utama
            </h3>
            <ul className="space-y-2">
              {SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/services/${cat.slug}`}
                    className="text-xs sm:text-[13px] text-[#52525B] hover:text-[#1A1A1A] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Workshop & Kontak (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1A1A1A]">
              Workshop &amp; Kontak
            </h3>
            <div className="space-y-2.5 text-xs text-[#52525B]">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#1A1A1A] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#1A1A1A] shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-[#1A1A1A]">
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#1A1A1A] shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-[#1A1A1A] truncate">
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-3.5 h-3.5 text-[#1A1A1A] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.workingHours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Sub-footer */}
        <div className="mt-8 pt-5 border-t border-[#E4E4E7] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#52525B]">
          <p>© {CURRENT_YEAR} PrintingGo. Workshop Percetakan Komersial &amp; Kemasan B2B.</p>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#1A1A1A] font-medium hover:underline"
          >
            <span>Minta Estimasi Harga</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
