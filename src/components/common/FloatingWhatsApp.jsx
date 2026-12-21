import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { generateWaLink } from '../../utils/whatsapp';

/**
 * Floating WhatsApp CTA Button (FR-08) — Light Editorial Theme
 * Fixed to bottom-right across all pages for direct B2B consultation.
 */
export const FloatingWhatsApp = ({
  customMessage = 'Halo PrintingGo, saya ingin berkonsultasi mengenai kebutuhan cetak & packaging perusahaan kami.',
}) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const waUrl = generateWaLink(customMessage);

  return (
    <aside
      aria-label="Konsultasi WhatsApp"
      className="hidden md:flex fixed bottom-5 right-5 z-40 items-center gap-2.5 select-none"
    >
      {/* Contextual hint bubble */}
      {showTooltip && (
        <div className="flex items-center gap-2 bg-white text-[#1A1A1A] text-xs py-2 px-3 rounded-[4px] border border-[#E4E4E7] shadow-sm">
          <span>Konsultasi Cepat via WhatsApp</span>
          <button
            type="button"
            onClick={() => setShowTooltip(false)}
            className="text-[#52525B] hover:text-[#1A1A1A] ml-1"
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
        className="group relative flex items-center justify-center w-12 h-12 bg-[#1A1A1A] text-white rounded-full border border-[#1A1A1A] shadow-sm hover:bg-[#114576] hover:border-[#114576] transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] focus:ring-offset-2 focus:ring-offset-white"
        aria-label="Chat WhatsApp dengan tim PrintingGo"
      >
        <MessageCircle className="w-5 h-5" />
      </a>
    </aside>
  );
};

export default FloatingWhatsApp;
