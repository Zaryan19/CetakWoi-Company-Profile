import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { COMPANY_INFO } from '../../constants/navigation';
import { generateWaLink } from '../../utils/whatsapp';

const EASE_OUT = [0.23, 1, 0.32, 1];

const FEATURED_PRODUCTS = [
  {
    id: 'box-makanan',
    title: 'Box Makanan Custom',
    specs: 'Ivory / duplex · Laminasi doff atau glossy',
    price: 'Mulai Rp1.250/pcs',
    moq: 'Minimal 500 pcs',
    leadTime: 'Estimasi 3–4 hari kerja',
    image: '/images/14.png',
    imageAlt: 'Contoh cetak box makanan custom bahan ivory laminasi doff',
  },
  {
    id: 'brosur-a5',
    title: 'Brosur A5 Full Color',
    specs: 'Art paper 150 gsm · Satu atau dua sisi',
    price: 'Mulai Rp450/lembar',
    moq: 'Minimal 500 lembar',
    leadTime: 'Estimasi 2–3 hari kerja',
    image: '/images/23.png',
    imageAlt: 'Contoh cetak brosur A5 full color art paper 150 gsm',
  },
  {
    id: 'stiker-label',
    title: 'Stiker Label Produk',
    specs: 'Vinyl / bontak / transparan · Potong sesuai bentuk',
    price: 'Mulai Rp8.500/lembar A3+',
    moq: 'Minimal 5 lembar A3+',
    leadTime: 'Estimasi 1–2 hari kerja',
    image: '/images/15.png',
    imageAlt: 'Contoh cetak stiker label produk vinyl potong sesuai bentuk',
  },
  {
    id: 'paper-bag',
    title: 'Paper Bag Custom',
    specs: 'Kraft / art carton · Handle tali atau plong',
    price: 'Mulai Rp3.800/pcs',
    moq: 'Minimal 300 pcs',
    leadTime: 'Estimasi 4–5 hari kerja',
    image: '/images/16.png',
    imageAlt: 'Contoh cetak paper bag custom kraft dan art carton handle tali',
  },
  {
    id: 'kalender-meja',
    title: 'Kalender Meja',
    specs: '12 lembar · Spiral kawat · Dudukan hardboard',
    price: 'Mulai Rp14.500/pcs',
    moq: 'Minimal 100 pcs',
    leadTime: 'Estimasi 5–7 hari kerja',
    image: '/images/20.png',
    imageAlt: 'Contoh cetak kalender meja 12 lembar spiral kawat dudukan hardboard',
  },
  {
    id: 'banner-outdoor',
    title: 'Banner Outdoor',
    specs: 'Flexi 340 gsm · Mata ayam',
    price: 'Mulai Rp25.000/m²',
    moq: 'Tanpa minimal order',
    leadTime: 'Estimasi 1 hari kerja',
    image: '/images/18.png',
    imageAlt: 'Contoh cetak banner outdoor flexi 340 gsm dengan mata ayam',
  },
];

export const FeaturedProductsSection = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="produk" aria-labelledby="featured-products-heading" className="bg-[#F8FAFC] border-b border-[#E2E8F0] py-12 lg:py-16 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-2xl mb-8 space-y-2">
          <h2
            id="featured-products-heading"
            className="text-2xl sm:text-[1.75rem] lg:text-[2rem] font-bold tracking-[-0.02em] leading-[1.18] text-[#0F172A]"
          >
            Yang paling sering dipesan
          </h2>
          <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed">
            Harga bisa berubah mengikuti ukuran, bahan, jumlah, dan finishing. Angka di bawah ini harga mulai, bukan harga final untuk semua spesifikasi.
          </p>
        </div>

        {/* 6 Product Spec Cards with Crisp Thumbnails */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURED_PRODUCTS.map((product, idx) => {
            const waUrl = generateWaLink(
              `Halo ${COMPANY_INFO.name}, saya ingin tanya harga untuk ${product.title} (${product.specs}).`
            );

            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{
                  duration: 0.35,
                  delay: shouldReduceMotion ? 0 : (idx % 3) * 0.05,
                  ease: EASE_OUT,
                }}
                className="card-interactive bg-white border border-[#E2E8F0] rounded-[6px] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="h-40 w-full bg-[#E2E8F0] overflow-hidden border-b border-[#E2E8F0]">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      loading="lazy"
                      className="img-hover-zoom w-full h-full object-cover object-center"
                    />
                  </div>

                  <div className="p-4 space-y-3">
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-[#0F172A]">
                        {product.title}
                      </h3>
                      <p className="text-xs text-[#334155] leading-relaxed">
                        {product.specs}
                      </p>
                    </div>

                    <dl className="pt-2.5 border-t border-[#E2E8F0] space-y-1.5 text-xs">
                      <div className="flex items-baseline justify-between gap-2">
                        <dt className="text-[#64748B]">Harga mulai</dt>
                        <dd className="font-mono font-semibold text-[#0F172A] tabular-nums">
                          {product.price}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-2">
                        <dt className="text-[#64748B]">Ketentuan order</dt>
                        <dd className="text-[#334155] font-medium">{product.moq}</dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-2">
                        <dt className="text-[#64748B]">Waktu produksi</dt>
                        <dd className="text-[#334155]">{product.leadTime}</dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className="px-4 py-3 border-t border-[#E2E8F0] bg-[#F8FAFC]/60">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-xs font-semibold text-[#0F172A] hover:underline"
                  >
                    Tanya hitungan harga →
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Button */}
        <div className="mt-7 flex justify-start sm:justify-center">
          <Link
            to="/services"
            className="inline-flex items-center justify-center h-10 px-5 bg-[#0F172A] hover:bg-[#1E293B] active:scale-[0.98] text-white text-sm font-semibold rounded-[6px] transition-[background-color,transform] duration-150"
          >
            Lihat Semua Produk
          </Link>
        </div>

      </div>
    </section>
  );
};

export default FeaturedProductsSection;
