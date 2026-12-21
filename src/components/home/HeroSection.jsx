import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { generateWaLink } from '../../utils/whatsapp';

export const HeroSection = () => {
  const shouldReduceMotion = useReducedMotion();

  const consultUrl = generateWaLink(
    'Halo PrintingGo, saya ingin berkonsultasi mengenai kebutuhan desain dan percetakan untuk bisnis kami.'
  );

  return (
    <section className="bg-white text-[#1A1A1A] border-b border-[#E4E4E7] py-10 sm:py-14 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

          {/* Left 7 Cols: Company Introduction & Primary CTA */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-5"
          >
            <p className="text-xs font-medium uppercase tracking-wider text-[#114576]">
              Percetakan Komersial &amp; Desain Bisnis
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[3rem] font-bold tracking-[-0.025em] leading-[1.12] text-[#1A1A1A]">
              Solusi Desain dan Percetakan untuk Kebutuhan Bisnis.
            </h1>

            <p className="text-sm sm:text-base text-[#52525B] leading-relaxed max-w-xl">
              Mulai dari desain hingga produksi, PrintingGo membantu perusahaan dan pelaku usaha memenuhi kebutuhan cetak untuk produk, promosi, dan identitas bisnis.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href={consultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-[#1A1A1A] text-white text-sm font-semibold rounded-[4px] hover:bg-black active:bg-neutral-800 transition-colors duration-150"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>Konsultasikan Kebutuhan Cetak</span>
              </a>
              <Link
                to="/projects"
                className="inline-flex items-center justify-center h-11 px-5 bg-white text-[#1A1A1A] text-sm font-medium rounded-[4px] border border-[#E4E4E7] hover:border-[#1A1A1A] hover:bg-[#F4F4F5] transition-colors duration-150"
              >
                Lihat Portofolio
              </Link>
            </div>
          </motion.div>

          {/* Right 5 Cols: Real Production Visual */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <figure className="border border-[#E4E4E7] rounded-[4px] overflow-hidden bg-[#F4F4F5]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/images/1.png"
                  alt="Area produksi mesin cetak komersial PrintingGo di Pulogadung"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="px-4 py-2.5 bg-white border-t border-[#E4E4E7] flex items-center justify-between gap-2 text-xs text-[#52525B]">
                <span className="font-medium text-[#1A1A1A]">Workshop Pulogadung, Jakarta Timur</span>
                <span>Produksi Offset &amp; Large Format</span>
              </figcaption>
            </figure>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
