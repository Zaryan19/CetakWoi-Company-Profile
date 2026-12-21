import React from 'react';
import { FileText } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE_OUT = [0.23, 1, 0.32, 1];

const ORDER_STEPS = [
  {
    number: '01',
    title: 'Kirim kebutuhanmu',
    detail:
      'Sebutkan produk, ukuran, jumlah, bahan kalau sudah tahu, dan target tanggal selesai.',
  },
  {
    number: '02',
    title: 'Kami cek dan hitungkan',
    detail:
      'File desain kami periksa. Kalau ada yang kurang pas, kami kabari sebelum masuk produksi.',
  },
  {
    number: '03',
    title: 'Setujui harga dan desain',
    detail:
      'Produksi dimulai setelah spesifikasi, harga, dan desain final disepakati.',
  },
  {
    number: '04',
    title: 'Produksi dan pengiriman',
    detail:
      'Pesanan dikerjakan sesuai jadwal, lalu bisa diambil di workshop atau dikirim ke alamatmu.',
  },
];

export const OrderProcessSection = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="cara-order" aria-labelledby="order-process-heading" className="bg-white border-b border-[#E2E8F0] py-12 lg:py-16 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Header */}
        <div className="max-w-2xl">
          <h2
            id="order-process-heading"
            className="text-2xl sm:text-[1.75rem] lg:text-[2rem] font-bold tracking-[-0.02em] leading-[1.18] text-[#0F172A]"
          >
            Order-nya cukup lewat WhatsApp
          </h2>
        </div>

        {/* 4 Numbered Steps */}
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ORDER_STEPS.map((step, idx) => (
            <motion.li
              key={step.number}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{
                duration: 0.35,
                delay: shouldReduceMotion ? 0 : idx * 0.05,
                ease: EASE_OUT,
              }}
              className="border-t-2 border-[#0F172A] pt-4 space-y-2"
            >
              <span className="text-xs font-mono font-semibold text-[#64748B]">
                Langkah {step.number}
              </span>
              <h3 className="text-base font-bold text-[#0F172A]">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                {step.detail}
              </p>
            </motion.li>
          ))}
        </ol>

        {/* File Format Note */}
        <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[6px] p-4 flex items-start gap-3 text-xs sm:text-[13px] text-[#334155] leading-relaxed">
          <FileText className="w-4 h-4 text-[#0F172A] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong className="text-[#0F172A] font-semibold">File yang kami terima:</strong> PDF, AI, CDR, PSD, PNG, dan JPG resolusi tinggi. Belum punya desain? Tanyakan opsi bantuan desain saat konsultasi.
          </p>
        </div>

      </div>
    </section>
  );
};

export default OrderProcessSection;
