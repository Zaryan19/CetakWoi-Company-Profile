import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const ORDER_STEPS = [
  {
    number: '01',
    title: 'Konsultasi Kebutuhan',
    description:
      'Sampaikan jenis produk, jumlah pesanan, dan jadwal pemakaian yang dibutuhkan.',
  },
  {
    number: '02',
    title: 'Diskusi Desain dan Spesifikasi',
    description:
      'Tim kami memeriksa file desain serta merekomendasikan bahan, ukuran, dan finishing.',
  },
  {
    number: '03',
    title: 'Penawaran Harga',
    description:
      'Anda menerima rincian biaya dan estimasi waktu pengerjaan secara jelas sebelum produksi.',
  },
  {
    number: '04',
    title: 'Proses Produksi',
    description:
      'Setelah spesifikasi dan contoh disetujui, pesanan dicetak dan diproses di workshop kami.',
  },
  {
    number: '05',
    title: 'Penyelesaian dan Pengiriman',
    description:
      'Hasil cetak dicek kerapiannya, dipacking aman, lalu dikirim ke alamat kantor atau gudang Anda.',
  },
];

export const ProcessSection = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="process-heading" className="bg-white text-[#1A1A1A] border-b border-[#E4E4E7] py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="max-w-2xl mb-8 space-y-1.5">
          <span className="text-xs font-medium uppercase tracking-wider text-[#114576]">
            Cara Pemesanan
          </span>
          <h2
            id="process-heading"
            className="text-2xl sm:text-[1.75rem] lg:text-[2rem] font-bold tracking-[-0.02em] leading-[1.18] text-[#1A1A1A]"
          >
            Alur pemesanan dari konsultasi hingga pengiriman.
          </h2>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {ORDER_STEPS.map((step, idx) => (
            <motion.li
              key={step.number}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.35, delay: shouldReduceMotion ? 0 : idx * 0.04 }}
              className="border-t-2 border-[#E4E4E7] hover:border-[#1A1A1A] transition-colors pt-4 space-y-2"
            >
              <span className="text-xs font-mono font-semibold text-[#114576]">
                {step.number}
              </span>
              <h3 className="text-sm font-bold text-[#1A1A1A] leading-snug">
                {step.title}
              </h3>
              <p className="text-xs text-[#52525B] leading-relaxed">
                {step.description}
              </p>
            </motion.li>
          ))}
        </ol>

      </div>
    </section>
  );
};

export default ProcessSection;
