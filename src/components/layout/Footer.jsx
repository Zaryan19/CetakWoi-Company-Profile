import React from 'react';
import { Link } from 'react-router-dom';
import { FOOTER_LINKS, COMPANY_INFO } from '../../constants/navigation';
import { generateWaLink } from '../../utils/whatsapp';

const CURRENT_YEAR = 2026;

export const Footer = () => {
  const waUrl = generateWaLink(
    `Halo ${COMPANY_INFO.name}, saya ingin berkonsultasi mengenai kebutuhan cetak.`
  );

  return (
    <footer className="w-full bg-[#0F172A] text-[#CBD5E1] border-t border-[#1E293B] pb-20 md:pb-0">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Col 1: Brand & Workshop Description */}
          <div className="md:col-span-5 space-y-3">
            <Link to="/" className="inline-block text-lg font-bold tracking-[-0.03em] text-white">
              {COMPANY_INFO.name}
            </Link>
            <p className="text-xs sm:text-[13px] text-[#94A3B8] leading-relaxed max-w-md">
              {COMPANY_INFO.name} adalah workshop percetakan di {COMPANY_INFO.address}. Kami melayani cetak packaging, promosi, kebutuhan kantor, sekolah, event, dan personal untuk pelanggan di {COMPANY_INFO.operatingArea}.
            </p>
          </div>

          {/* Col 2: Menu */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Menu
            </h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-xs sm:text-[13px] text-[#CBD5E1] hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Kontak & Jam Operasional */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Kontak &amp; Jam Operasional
            </h3>
            <div className="space-y-2 text-xs sm:text-[13px] text-[#CBD5E1]">
              <p>
                <span className="text-[#94A3B8]">WhatsApp: </span>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:underline"
                >
                  {COMPANY_INFO.whatsappDisplay}
                </a>
              </p>
              <p>
                <span className="text-[#94A3B8]">Email: </span>
                <a href={`mailto:${COMPANY_INFO.email}`} className="text-white hover:underline">
                  {COMPANY_INFO.email}
                </a>
              </p>
              <p>
                <span className="text-[#94A3B8]">Instagram: </span>
                <span>{COMPANY_INFO.instagram}</span>
              </p>
              <p className="pt-1 text-xs text-[#94A3B8]">
                Jam operasional: {COMPANY_INFO.workingHours}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 pt-5 border-t border-[#1E293B] text-xs text-[#94A3B8]">
          <p>
            © {CURRENT_YEAR} {COMPANY_INFO.name}. Harga dan estimasi produksi dapat berubah mengikuti spesifikasi pesanan.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
