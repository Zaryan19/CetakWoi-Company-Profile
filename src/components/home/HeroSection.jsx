import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { COMPANY_INFO } from '../../constants/navigation';
import { generateWaLink } from '../../utils/whatsapp';

const EASE_OUT = [0.23, 1, 0.32, 1];

export const HeroSection = () => {
  const shouldReduceMotion = useReducedMotion();

  const quoteUrl = generateWaLink(
    `Halo ${COMPANY_INFO.name}, saya ingin tanya harga cetak packaging, brosur, atau kebutuhan promosi.`
  );

  return (
    <section className="bg-[#0F172A] text-white border-b border-[#1E293B] py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

          {/* Left 7 Cols: Copy & Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: EASE_OUT }}
            className="lg:col-span-7 space-y-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94A3B8]">
              PERCETAKAN DI {COMPANY_INFO.city.toUpperCase()}
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] leading-[1.12] text-white">
              Cetak packaging, brosur, dan kebutuhan promosi tanpa ribet.
            </h1>

            <p className="text-sm sm:text-[15px] text-[#CBD5E1] leading-relaxed max-w-xl">
              Kirim desain dan spesifikasinya, kami bantu cek bahan, hitungkan harga, lalu produksi di workshop kami. Belum punya desain? Ceritakan kebutuhanmu dulu, nanti kami bantu arahkan.
            </p>

            {/* Primary Orange CTA + Clean White Outline Secondary CTA */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href={quoteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-[#F97316] hover:bg-[#EA580C] active:scale-[0.98] text-white text-sm font-semibold rounded-[6px] transition-[background-color,transform] duration-150"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Tanya Harga via WhatsApp</span>
              </a>
              <Link
                to="/projects"
                className="inline-flex items-center justify-center h-11 px-5 bg-transparent text-white text-sm font-medium rounded-[6px] border border-white/30 hover:border-white hover:bg-white/10 active:scale-[0.98] transition-[background-color,border-color,transform] duration-150"
              >
                Lihat Hasil Cetak
              </Link>
            </div>

            {/* 3 Short Operational Notes */}
            <p className="pt-3 border-t border-[#1E293B] text-xs sm:text-[13px] text-[#94A3B8] leading-relaxed">
              Mulai dari <span className="text-[#E2E8F0] font-medium">100 pcs</span> · Estimasi{' '}
              <span className="text-[#E2E8F0] font-medium">2–5 hari kerja</span> · Bisa kirim ke{' '}
              <span className="text-[#E2E8F0] font-medium">{COMPANY_INFO.operatingArea}</span>
            </p>
          </motion.div>

          {/* Right 5 Cols: Real Production Photo Frame */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: shouldReduceMotion ? 0 : 0.06, ease: EASE_OUT }}
            className="lg:col-span-5"
          >
            <figure className="rounded-[6px] overflow-hidden border border-[#1E293B] bg-[#1E293B]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/images/1.png"
                  alt="Proses produksi cetak offset dan packaging di workshop PrintingGo"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="px-4 py-2.5 bg-[#0F172A] border-t border-[#1E293B] flex items-center justify-between gap-2 text-xs text-[#94A3B8]">
                <span className="text-[#E2E8F0] font-medium">Produksi di workshop sendiri</span>
                <span>{COMPANY_INFO.city}</span>
              </figcaption>
            </figure>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
