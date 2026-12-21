import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Mail } from 'lucide-react';
import { COMPANY_INFO } from '../../constants/navigation';
import { generateWaLink } from '../../utils/whatsapp';

export const CtaSection = () => {
  const discussUrl = generateWaLink(
    'Halo PrintingGo, saya ingin mendiskusikan produk, spesifikasi, dan penawaran harga untuk kebutuhan cetak bisnis kami.'
  );

  return (
    <section aria-labelledby="final-cta-heading" className="bg-white text-[#1A1A1A] py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="border border-[#E4E4E7] rounded-[4px] bg-[#F4F4F5] p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl space-y-2.5">
            <h2
              id="final-cta-heading"
              className="text-2xl sm:text-[1.75rem] lg:text-[2rem] font-bold tracking-[-0.02em] leading-[1.18] text-[#1A1A1A]"
            >
              Punya Kebutuhan Cetak untuk Bisnis Anda?
            </h2>
            <p className="text-sm sm:text-[15px] text-[#52525B] leading-relaxed">
              Ceritakan kebutuhan cetak Anda kepada tim PrintingGo. Kami siap membantu mendiskusikan produk, spesifikasi, dan penawaran harga.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch gap-2.5 shrink-0 min-w-[240px]">
            <a
              href={discussUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-[#1A1A1A] text-white text-sm font-semibold rounded-[4px] hover:bg-black active:bg-neutral-800 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>Hubungi Kami via WhatsApp</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center h-10 px-5 bg-white text-[#1A1A1A] text-xs font-semibold rounded-[4px] border border-[#E4E4E7] hover:border-[#1A1A1A] transition-colors"
            >
              Isi Form Permintaan Harga
            </Link>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="inline-flex items-center justify-center gap-1.5 text-xs text-[#52525B] hover:text-[#1A1A1A] pt-0.5"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default CtaSection;
