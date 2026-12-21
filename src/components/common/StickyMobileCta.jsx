import React from 'react';
import { MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../../constants/navigation';
import { generateWaLink } from '../../utils/whatsapp';

export const StickyMobileCta = () => {
  const quoteUrl = generateWaLink(
    `Halo ${COMPANY_INFO.name}, saya ingin tanya harga cetak untuk kebutuhan saya.`
  );

  return (
    <div
      aria-label="Aksi Cepat WhatsApp"
      className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-white/95 backdrop-blur-sm border-t border-[#E2E8F0] px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]"
    >
      <a
        href={quoteUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full h-11 inline-flex items-center justify-center gap-2 bg-[#F97316] hover:bg-[#EA580C] active:scale-[0.98] text-white text-sm font-semibold rounded-[6px] transition-[background-color,transform] duration-150"
      >
        <MessageCircle className="w-4 h-4" />
        <span>Tanya Harga via WhatsApp</span>
      </a>
    </div>
  );
};

export default StickyMobileCta;
