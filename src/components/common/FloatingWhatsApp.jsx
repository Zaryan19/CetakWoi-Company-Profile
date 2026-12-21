import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { COMPANY_INFO } from '../../constants/navigation';
import { generateWaLink } from '../../utils/whatsapp';

export const FloatingWhatsApp = ({
  customMessage = `Halo ${COMPANY_INFO.name}, saya ingin tanya harga cetak untuk kebutuhan bisnis kami.`,
}) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const waUrl = generateWaLink(customMessage);

  return (
    <aside
      aria-label="Tanya Harga via WhatsApp"
      className="hidden md:flex fixed bottom-5 right-5 z-40 items-center gap-2.5 select-none"
    >
      {showTooltip && (
        <div className="flex items-center gap-2 bg-white text-[#0F172A] text-xs py-2 px-3 rounded-[6px] border border-[#E2E8F0] shadow-sm">
          <span>Tanya harga via WhatsApp</span>
          <button
            type="button"
            onClick={() => setShowTooltip(false)}
            className="text-[#64748B] hover:text-[#0F172A] ml-1"
            aria-label="Tutup pesan bantuan"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        className="flex items-center justify-center w-12 h-12 bg-[#F97316] hover:bg-[#EA580C] active:scale-[0.96] text-white rounded-full shadow-md transition-[background-color,transform] duration-150 focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:ring-offset-2 focus:ring-offset-white"
        aria-label={`Chat WhatsApp dengan admin ${COMPANY_INFO.name}`}
      >
        <MessageCircle className="w-5 h-5" />
      </a>
    </aside>
  );
};

export default FloatingWhatsApp;
