import React from 'react';
import { User } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE_OUT = [0.23, 1, 0.32, 1];

const CUSTOMER_NOTES = [
  {
    id: 1,
    type: 'company',
    monogram: 'DAK',
    quote:
      'Box-nya kokoh, warnanya juga sesuai desain. Kemarin repeat order lagi buat stok bulan ini.',
    clientName: 'Dapur Ayam Kriuk',
    meta: 'Jakarta Timur',
    order: 'Box makanan 1.000 pcs',
  },
  {
    id: 2,
    type: 'company',
    monogram: 'KT',
    quote:
      'Awalnya bingung pilih bahan buat label botol. Dibantu dijelasin bedanya, hasilnya nempel bagus dan tidak gampang luntur.',
    clientName: 'Kopi Tuju Roastery',
    meta: 'Bekasi',
    order: 'Stiker vinyl label botol',
  },
  {
    id: 3,
    type: 'individual',
    quote:
      'Brosurnya selesai sebelum acara. Ada satu file yang resolusinya kurang, untung dikabari dulu sebelum dicetak.',
    clientName: 'Rina Hartati',
    meta: 'Panitia Seminar',
    order: 'Brosur A5 1.500 lembar',
  },
];

export const TestimonialsSection = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="testimonials-heading" className="bg-[#F8FAFC] border-b border-[#E2E8F0] py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="max-w-2xl mb-8">
          <h2
            id="testimonials-heading"
            className="text-2xl sm:text-[1.75rem] lg:text-[2rem] font-bold tracking-[-0.02em] leading-[1.18] text-[#0F172A]"
          >
            Kata pelanggan yang sudah cetak di sini
          </h2>
        </div>

        {/* Grounded B2B Company + Individual Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CUSTOMER_NOTES.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{
                duration: 0.35,
                delay: shouldReduceMotion ? 0 : idx * 0.05,
                ease: EASE_OUT,
              }}
              className="bg-white border border-[#E2E8F0] rounded-[6px] p-4 sm:p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <span className="inline-block text-[11px] font-mono text-[#64748B] bg-[#F8FAFC] border border-[#E2E8F0] px-2 py-0.5 rounded-[4px]">
                  {item.order}
                </span>
                <blockquote className="text-sm text-[#0F172A] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="pt-3.5 border-t border-[#E2E8F0] flex items-center gap-3">
                {item.type === 'company' ? (
                  <div
                    className="w-9 h-9 shrink-0 rounded-[6px] bg-[#0F172A] text-white flex items-center justify-center text-[11px] font-mono font-bold tracking-tight"
                    aria-label={`Logo ${item.clientName}`}
                  >
                    {item.monogram}
                  </div>
                ) : (
                  <div
                    className="w-9 h-9 shrink-0 rounded-full bg-[#F1F5F9] border border-[#E2E8F0] text-[#475569] flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <User className="w-4 h-4" />
                  </div>
                )}

                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#0F172A] truncate">
                    {item.clientName}
                  </div>
                  <div className="text-[11px] text-[#64748B] truncate">
                    {item.meta}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;
