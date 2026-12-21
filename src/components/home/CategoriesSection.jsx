import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { generateWaLink } from '../../utils/whatsapp';
import { COMPANY_INFO } from '../../constants/navigation';

const EASE_OUT = [0.23, 1, 0.32, 1];

const NEED_CATEGORIES = [
  {
    id: 'packaging',
    number: '01',
    title: 'Packaging & Label',
    items: 'Box makanan, dus produk, paper bag, stiker label, dan hang tag.',
    image: '/images/14.png',
    imageAlt: 'Contoh hasil cetak packaging box makanan dan label produk',
    to: '/services?category=packaging',
  },
  {
    id: 'promosi',
    number: '02',
    title: 'Promosi Usaha',
    items: 'Brosur, flyer, poster, katalog, kalender, dan kartu nama.',
    image: '/images/24.png',
    imageAlt: 'Contoh hasil cetak brosur, katalog, dan materi promosi usaha',
    to: '/services?category=promosi',
  },
  {
    id: 'kantor',
    number: '03',
    title: 'Kantor & Sekolah',
    items: 'Kop surat, amplop, map, nota, company profile, dan buku agenda.',
    image: '/images/26.png',
    imageAlt: 'Contoh hasil cetak kop surat, map dokumen, dan kartu nama kantor',
    to: '/services?category=kantor',
  },
  {
    id: 'event',
    number: '04',
    title: 'Event & Display',
    items: 'Banner, X-banner, roll banner, backdrop, dan ID card.',
    image: '/images/17.png',
    imageAlt: 'Contoh hasil cetak roll banner, spanduk, dan display pameran',
    to: '/services?category=event',
  },
  {
    id: 'personal',
    number: '05',
    title: 'Undangan & Personal',
    items: 'Undangan, buku kenangan, kartu ucapan, dan souvenir acara.',
    image: '/images/21.png',
    imageAlt: 'Contoh hasil cetak buku kenangan, undangan, dan kartu ucapan',
    to: '/services?category=personal',
  },
];

export const CategoriesSection = () => {
  const shouldReduceMotion = useReducedMotion();

  const customWaUrl = generateWaLink(
    `Halo ${COMPANY_INFO.name}, saya ingin menanyakan produk cetak di luar daftar kategori di website.`
  );

  return (
    <section id="kategori" aria-labelledby="categories-heading" className="bg-white border-b border-[#E2E8F0] py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-2xl mb-8 space-y-2">
          <h2
            id="categories-heading"
            className="text-2xl sm:text-[1.75rem] lg:text-[2rem] font-bold tracking-[-0.02em] leading-[1.18] text-[#0F172A]"
          >
            Mau cetak apa hari ini?
          </h2>
          <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed">
            Pilih berdasarkan kebutuhanmu. Kalau produk yang dicari tidak ada di daftar,{' '}
            <a
              href={customWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0F172A] font-semibold underline decoration-[#CBD5E1] underline-offset-4 hover:decoration-[#0F172A]"
            >
              tanyakan saja lewat WhatsApp
            </a>
            .
          </p>
        </div>

        {/* Asymmetric 5-Card Grid with Compact Real Thumbnails */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          {NEED_CATEGORIES.map((cat, idx) => {
            const spanClass = idx < 2 ? 'md:col-span-3' : 'md:col-span-2';
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{
                  duration: 0.35,
                  delay: shouldReduceMotion ? 0 : idx * 0.04,
                  ease: EASE_OUT,
                }}
                className={spanClass}
              >
                <Link
                  to={cat.to}
                  className="card-interactive h-full flex items-start gap-3.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[6px] p-4"
                >
                  <div className="w-20 h-20 shrink-0 rounded-[4px] overflow-hidden border border-[#E2E8F0] bg-white">
                    <img
                      src={cat.image}
                      alt={cat.imageAlt}
                      loading="lazy"
                      className="img-hover-zoom w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono font-semibold text-[#64748B]">
                        {cat.number}
                      </span>
                      <span className="text-[11px] text-[#64748B]">Detail →</span>
                    </div>
                    <h3 className="text-base font-bold text-[#0F172A] leading-snug">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-[#334155] leading-relaxed">
                      {cat.items}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default CategoriesSection;
