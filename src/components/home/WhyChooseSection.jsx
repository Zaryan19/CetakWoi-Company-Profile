import React from 'react';

const REASONS = [
  {
    title: 'Desain dan cetak di satu tempat',
    detail:
      'Tim pracetak kami membantu memeriksa file desain, merapikan garis potong, dan menyiapkan tata letak sebelum masuk mesin cetak.',
  },
  {
    title: 'Beragam kategori produk cetak',
    detail:
      'Mulai dari dus kemasan, spanduk, stiker, brosur, hingga buku laporan perusahaan dapat ditangani oleh satu vendor yang sama.',
  },
  {
    title: 'Konsultasi spesifikasi dan bahan',
    detail:
      'Kami membantu memilih jenis kertas, ketebalan karton, dan lapisan finishing yang sesuai dengan fungsi produk dan anggaran Anda.',
  },
  {
    title: 'Mendukung berbagai skala kebutuhan bisnis',
    detail:
      'Melayani pesanan rutin jaringan ritel, kebutuhan acara pameran, hingga pengadaan cetak untuk kantor dan pabrik.',
  },
  {
    title: 'Alur produksi terkoordinasi di workshop sendiri',
    detail:
      'Tahap pracetak, cetak, pemotongan, hingga pengepakan dipantau langsung di fasilitas kami di Pulogadung agar jadwal lebih terjaga.',
  },
];

export const WhyChooseSection = () => (
  <section aria-labelledby="why-choose-heading" className="bg-[#F4F4F5]/60 text-[#1A1A1A] border-b border-[#E4E4E7] py-12 lg:py-16">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

        {/* Left 4 Cols */}
        <div className="lg:col-span-4 space-y-2">
          <span className="text-xs font-medium uppercase tracking-wider text-[#114576]">
            Alasan Memilih Kami
          </span>
          <h2
            id="why-choose-heading"
            className="text-2xl sm:text-[1.75rem] lg:text-[2rem] font-bold tracking-[-0.02em] leading-[1.2] text-[#1A1A1A]"
          >
            Praktis untuk tim pengadaan dan pemilik usaha.
          </h2>
          <p className="text-sm text-[#52525B] leading-relaxed">
            Fokus kami adalah memastikan spesifikasi jelas sejak awal sehingga proses cetak berjalan rapi tanpa bolak-balik revisi.
          </p>
        </div>

        {/* Right 8 Cols: Clean Hairline Index List */}
        <div className="lg:col-span-8 bg-white border border-[#E4E4E7] rounded-[4px] divide-y divide-[#E4E4E7]">
          {REASONS.map((item, idx) => (
            <div key={item.title} className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline">
              <div className="sm:col-span-5 flex items-baseline gap-3">
                <span className="text-xs font-mono font-semibold text-[#114576]">
                  0{idx + 1}
                </span>
                <h3 className="text-sm sm:text-[15px] font-bold text-[#1A1A1A]">
                  {item.title}
                </h3>
              </div>
              <p className="sm:col-span-7 text-xs sm:text-[13px] text-[#52525B] leading-relaxed pl-7 sm:pl-0">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  </section>
);

export default WhyChooseSection;
