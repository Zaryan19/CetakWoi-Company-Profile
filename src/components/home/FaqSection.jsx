import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const EASE_OUT = [0.23, 1, 0.32, 1];

const FAQ_ITEMS = [
  {
    q: 'Kenapa harga tidak langsung tercantum semua?',
    a: 'Karena harga percetakan dipengaruhi ukuran, bahan, jumlah, warna, dan finishing. Kirim spesifikasinya, kami hitungkan harga yang sesuai kebutuhanmu.',
  },
  {
    q: 'Bisa order sedikit dulu?',
    a: 'Bisa untuk produk tertentu. Minimum order tiap produk berbeda, misalnya banner mulai 1 m², sedangkan packaging mulai 500 pcs.',
  },
  {
    q: 'Kalau belum punya desain bagaimana?',
    a: 'Kirim contoh referensi dan isi yang mau ditampilkan. Kami bantu buatkan desain sederhana atau arahkan ke pilihan template yang tersedia. Biaya desain mulai Rp75.000, tergantung tingkat kesulitan.',
  },
  {
    q: 'Berapa lama pengerjaannya?',
    a: 'Produk standar biasanya 2–5 hari kerja setelah desain dan pembayaran disepakati. Produk dengan finishing khusus bisa lebih lama, estimasinya kami sampaikan sebelum order.',
  },
  {
    q: 'Bisa kirim ke luar kota?',
    a: 'Bisa. Pengiriman memakai JNE Trucking, Deliveree, Lalamove, & Dakota Cargo. Ongkir dihitung berdasarkan berat, volume, dan kota tujuan.',
  },
  {
    q: 'Kalau hasil cetak salah bagaimana?',
    a: 'Hubungi kami maksimal 2×24 jam setelah barang diterima dan kirim foto atau videonya. Kalau kesalahan berasal dari produksi kami, pesanan akan dicetak ulang atau diselesaikan sesuai ketentuan yang berlaku.',
  },
];

export const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-white border-b border-[#E2E8F0] py-12 lg:py-16 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 4 Cols */}
          <div className="lg:col-span-4 space-y-2">
            <h2
              id="faq-heading"
              className="text-2xl sm:text-[1.75rem] lg:text-[2rem] font-bold tracking-[-0.02em] leading-[1.18] text-[#0F172A]"
            >
              Sering ditanyakan sebelum order
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              Hal-hal teknis yang paling sering ditanyakan pelanggan sebelum mengirim file cetak.
            </p>
          </div>

          {/* Right 8 Cols: Interactive Accordion */}
          <div className="lg:col-span-8 border border-[#E2E8F0] rounded-[6px] divide-y divide-[#E2E8F0] bg-white">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => toggleItem(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    className="w-full px-4 sm:px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F8FAFC] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F97316]"
                  >
                    <span className="text-sm sm:text-[15px] font-semibold text-[#0F172A]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#F97316]' : 'text-[#64748B]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${idx}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.22,
                          ease: EASE_OUT,
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 sm:px-5 pb-4 pt-0.5 text-xs sm:text-sm text-[#334155] leading-relaxed">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default FaqSection;
