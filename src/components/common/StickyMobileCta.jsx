import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { generateWaLink } from '../../utils/whatsapp';

export const StickyMobileCta = () => {
  const quoteUrl = generateWaLink(
    'Halo PrintingGo, saya ingin minta estimasi harga cetak untuk kebutuhan bisnis kami.'
  );

  return (
    <div
      aria-label="Aksi Cepat Mobile"
      className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-white/95 backdrop-blur-sm border-t border-[#E4E4E7] px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]"
    >
      <div className="flex items-center gap-2.5">
        <a
          href={quoteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 h-11 inline-flex items-center justify-center gap-2 bg-[#1A1A1A] text-white text-sm font-semibold rounded-[4px] active:bg-neutral-800 transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-emerald-400" />
          <span>Minta Penawaran</span>
        </a>
        <Link
          to="/contact"
          className="h-11 px-4 inline-flex items-center justify-center bg-white text-[#1A1A1A] text-sm font-medium border border-[#E4E4E7] rounded-[4px] active:bg-[#F4F4F5] transition-colors"
        >
          Form
        </Link>
      </div>
    </div>
  );
};

export default StickyMobileCta;
