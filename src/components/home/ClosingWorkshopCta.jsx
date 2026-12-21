import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, MapPin, Clock, Mail, AtSign, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../../constants/navigation';
import { generateWaLink } from '../../utils/whatsapp';

export const ClosingWorkshopCta = () => {
  const waUrl = generateWaLink(
    `Halo Admin ${COMPANY_INFO.name}, saya sudah punya rencana cetak. Berikut detail produk, ukuran, dan jumlahnya:`
  );

  return (
    <section aria-labelledby="closing-cta-heading" className="bg-[#F8FAFC] py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="bg-[#0F172A] text-white rounded-[8px] border border-[#1E293B] p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

          {/* Left 7 Cols: Conversion Copy + Orange CTA */}
          <div className="lg:col-span-7 space-y-4">
            <h2
              id="closing-cta-heading"
              className="text-2xl sm:text-[1.75rem] lg:text-[2rem] font-bold tracking-[-0.02em] leading-[1.18] text-white"
            >
              Sudah tahu mau cetak apa?
            </h2>
            <p className="text-sm sm:text-[15px] text-[#CBD5E1] leading-relaxed max-w-xl">
              Kirim produk, ukuran, jumlah, dan contoh desainnya lewat WhatsApp. Kami bantu cek spesifikasinya dan hitungkan harganya.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 px-6 bg-[#F97316] hover:bg-[#EA580C] active:scale-[0.98] text-white text-sm font-semibold rounded-[6px] transition-[background-color,transform] duration-150"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat Admin Sekarang</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center h-11 px-5 bg-transparent text-white text-sm font-medium rounded-[6px] border border-white/25 hover:border-white hover:bg-white/10 active:scale-[0.98] transition-[background-color,border-color,transform] duration-150"
              >
                Isi Form Permintaan Harga
              </Link>
            </div>
          </div>

          {/* Right 5 Cols: High-Contrast Workshop Info Card */}
          <div className="lg:col-span-5 bg-[#1E293B] border border-white/10 rounded-[6px] p-5 space-y-3.5 text-xs sm:text-[13px] text-[#CBD5E1]">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white pb-2.5 border-b border-white/10">
              Info Workshop &amp; Kontak
            </h3>

            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#94A3B8] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="block text-[11px] text-[#94A3B8]">Alamat Workshop</span>
                <span className="text-white">{COMPANY_INFO.address}</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#94A3B8] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="block text-[11px] text-[#94A3B8]">Jam Buka</span>
                <span className="text-white">{COMPANY_INFO.workingHours}</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-[#94A3B8] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="block text-[11px] text-[#94A3B8]">WhatsApp Admin</span>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:underline"
                >
                  {COMPANY_INFO.whatsappDisplay}
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-[#94A3B8] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block text-[11px] text-[#94A3B8]">Email</span>
                  <a href={`mailto:${COMPANY_INFO.email}`} className="text-white hover:underline block truncate">
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <AtSign className="w-4 h-4 text-[#94A3B8] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block text-[11px] text-[#94A3B8]">Instagram</span>
                  <span className="text-white">{COMPANY_INFO.instagram}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ClosingWorkshopCta;
