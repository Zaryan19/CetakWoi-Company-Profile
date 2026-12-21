import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

const EASE_OUT = [0.23, 1, 0.32, 1];

const PORTFOLIO_ITEMS = [
  {
    id: 1,
    title: 'Box ayam geprek untuk usaha kuliner di Jakarta Timur',
    specs: '1.000 pcs · Ivory 300 gsm · Laminasi doff · Selesai 4 hari kerja',
    image: '/images/2.png',
    alt: 'Hasil cetak box ayam geprek Ivory 300 gsm laminasi doff',
  },
  {
    id: 2,
    title: 'Brosur promosi klinik',
    specs: '2.000 lembar · A5 · Art paper 150 gsm · Cetak dua sisi',
    image: '/images/23.png',
    alt: 'Hasil cetak brosur promosi klinik ukuran A5 art paper 150 gsm dua sisi',
  },
  {
    id: 3,
    title: 'Label botol minuman',
    specs: '500 lembar A3+ · Vinyl waterproof · Cutting mengikuti bentuk',
    image: '/images/15.png',
    alt: 'Hasil cetak stiker label botol minuman vinyl waterproof potong sesuai bentuk',
  },
  {
    id: 4,
    title: 'Kalender meja perusahaan',
    specs: '300 pcs · 12 lembar · Spiral kawat · Dudukan hardboard',
    image: '/images/20.png',
    alt: 'Hasil cetak kalender meja perusahaan 12 lembar spiral kawat dudukan hardboard',
  },
];

export const PortfolioSection = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="hasil-cetak" aria-labelledby="portfolio-heading" className="bg-[#F8FAFC] border-b border-[#E2E8F0] py-12 lg:py-16 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl space-y-2">
            <h2
              id="portfolio-heading"
              className="text-2xl sm:text-[1.75rem] lg:text-[2rem] font-bold tracking-[-0.02em] leading-[1.18] text-[#0F172A]"
            >
              Beberapa pekerjaan terakhir kami
            </h2>
            <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed">
              Foto di bawah ini hasil produksi asli, bukan gambar contoh dari internet.
            </p>
          </div>
          <Link
            to="/projects"
            className="text-xs font-semibold text-[#0F172A] hover:underline shrink-0"
          >
            Lihat semua hasil cetak →
          </Link>
        </div>

        {/* 4 Technical Portfolio Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PORTFOLIO_ITEMS.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{
                duration: 0.35,
                delay: shouldReduceMotion ? 0 : (idx % 2) * 0.06,
                ease: EASE_OUT,
              }}
              className="card-interactive group bg-white border border-[#E2E8F0] rounded-[6px] overflow-hidden"
            >
              <div className="aspect-[16/10] bg-[#E2E8F0] overflow-hidden border-b border-[#E2E8F0]">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="img-hover-zoom w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="p-4 sm:p-5 space-y-1.5">
                <h3 className="text-base font-bold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="text-xs font-mono text-[#64748B] leading-relaxed">
                  {item.specs}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PortfolioSection;
