import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE_OUT = [0.23, 1, 0.32, 1];

const REASONS = [
  {
    number: '01',
    title: 'Dibantu pilih bahan',
    detail:
      'Tidak semua produk cocok memakai bahan yang sama. Kami bantu sesuaikan bahan dan finishing dengan fungsi serta budgetmu.',
  },
  {
    number: '02',
    title: 'Spesifikasi jelas sebelum produksi',
    detail:
      'Ukuran, bahan, jumlah, harga, dan estimasi selesai dibahas di awal. Tidak ada perubahan diam-diam di tengah jalan.',
  },
  {
    number: '03',
    title: 'Produksi di workshop sendiri',
    detail:
      'Pesanan dikerjakan dan dicek di tempat kami, jadi progresnya lebih mudah dipantau.',
  },
  {
    number: '04',
    title: 'Ada penyelesaian kalau kami yang salah',
    detail:
      'Kalau hasil cetak tidak sesuai kesepakatan karena kesalahan produksi, ajukan komplain maksimal 2×24 jam setelah barang diterima. Kami cek dulu, lalu cetak ulang atau beri solusi sesuai ketentuan.',
    highlight: true,
  },
];

export const WhyHereSection = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="why-here-heading" className="bg-white border-b border-[#E2E8F0] py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

          {/* Left 5 Cols: Headline + Real Workshop Inspection Visual */}
          <div className="lg:col-span-5 space-y-5">
            <h2
              id="why-here-heading"
              className="text-2xl sm:text-[1.75rem] lg:text-[2rem] font-bold tracking-[-0.02em] leading-[1.18] text-[#0F172A]"
            >
              Sebelum naik cetak, file-mu kami cek dulu.
            </h2>

            <figure className="border border-[#E2E8F0] rounded-[6px] overflow-hidden bg-[#F8FAFC]">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="/images/42.png"
                  alt="Tim operator mengecek ketajaman warna dan file cetak di workshop"
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="px-4 py-2.5 bg-white border-t border-[#E2E8F0] text-xs text-[#64748B]">
                Pengecekan file dan warna sebelum produksi berjalan di workshop kami.
              </figcaption>
            </figure>
          </div>

          {/* Right 7 Cols: Asymmetric Editorial Grid (3 Light Spec Cells + 1 Navy Highlight Cell) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {REASONS.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{
                  duration: 0.35,
                  delay: shouldReduceMotion ? 0 : idx * 0.05,
                  ease: EASE_OUT,
                }}
                className={`rounded-[6px] p-4 sm:p-5 space-y-2 ${
                  item.highlight
                    ? 'sm:col-span-2 bg-[#0F172A] text-white border border-[#0F172A]'
                    : idx === 2
                      ? 'sm:col-span-2 bg-[#F8FAFC] border border-[#E2E8F0]'
                      : 'bg-[#F8FAFC] border border-[#E2E8F0]'
                }`}
              >
                <div className="flex items-baseline gap-2.5">
                  <span
                    className={`text-xs font-mono font-semibold ${
                      item.highlight ? 'text-[#94A3B8]' : 'text-[#64748B]'
                    }`}
                  >
                    {item.number}
                  </span>
                  <h3
                    className={`text-base font-bold ${
                      item.highlight ? 'text-white' : 'text-[#0F172A]'
                    }`}
                  >
                    {item.title}
                  </h3>
                </div>
                <p
                  className={`text-xs sm:text-sm leading-relaxed ${
                    item.highlight ? 'text-[#CBD5E1]' : 'text-[#334155]'
                  }`}
                >
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyHereSection;
