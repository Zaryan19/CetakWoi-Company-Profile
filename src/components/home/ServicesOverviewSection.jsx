import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const SERVICE_CATEGORIES_OVERVIEW = [
  {
    id: 'design',
    slug: 'end-to-end-design',
    title: 'Desain & Pracetak',
    description:
      'Pemeriksaan file siap cetak, penyesuaian ukuran dan garis potong, hingga pembuatan desain kemasan atau materi promosi dari awal.',
    items: 'Cek file cetak, perbaikan logo, desain kemasan, dummy fisik',
    image: '/images/29.png',
    imageAlt: 'Layanan desain grafis dan pengecekan file pracetak PrintingGo',
    featured: true,
  },
  {
    id: 'packaging',
    slug: 'packaging-printing',
    title: 'Kemasan & Dus Produk',
    description:
      'Produksi dus makanan tahan minyak, box produk ritel, hampers, dan kemasan pengiriman dengan pilihan karton tebal yang kokoh.',
    items: 'Dus makanan, box skincare, dus hampers, karton pengiriman',
    image: '/images/14.png',
    imageAlt: 'Contoh produksi dus kemasan makanan dan box produk PrintingGo',
    featured: true,
  },
  {
    id: 'banners',
    slug: 'large-format-printing',
    title: 'Banner & Media Promosi',
    description:
      'Cetak ukuran besar untuk kebutuhan toko fisik, pameran, dan acara dengan tinta tahan cuaca untuk pemasangan dalam maupun luar ruangan.',
    items: 'Spanduk toko, roll banner, backdrop acara, papan nama',
    image: '/images/17.png',
    imageAlt: 'Contoh produksi spanduk, roll banner, dan papan nama toko',
    featured: false,
  },
  {
    id: 'stickers',
    slug: 'marketing-collaterals',
    title: 'Stiker, Label & Materi Sebar',
    description:
      'Stiker kemasan, label produk, stiker kaca toko, hingga brosur dan flyer promosi yang dipotong presisi untuk kebutuhan pemasaran.',
    items: 'Stiker label produk, stiker vinyl, brosur lipat, flyer promo',
    image: '/images/23.png',
    imageAlt: 'Contoh produksi stiker label dan brosur promosi',
    featured: false,
  },
  {
    id: 'commercial',
    slug: 'commercial-printing',
    title: 'Cetak Komersial & Korporat',
    description:
      'Pencetakan buku katalog, laporan tahunan, kalender, kop surat, map dokumen, dan kartu nama untuk kebutuhan administrasi perusahaan.',
    items: 'Katalog produk, annual report, kalender, map & kop surat',
    image: '/images/20.png',
    imageAlt: 'Contoh produksi buku katalog dan laporan tahunan perusahaan',
    featured: false,
  },
];

export const ServicesOverviewSection = () => {
  const topRow = SERVICE_CATEGORIES_OVERVIEW.slice(0, 2);
  const bottomRow = SERVICE_CATEGORIES_OVERVIEW.slice(2);

  return (
    <section aria-labelledby="services-overview-heading" className="bg-white text-[#1A1A1A] border-b border-[#E4E4E7] py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-5 border-b border-[#E4E4E7]">
          <div className="space-y-1.5 max-w-2xl">
            <span className="text-xs font-medium uppercase tracking-wider text-[#114576]">
              Layanan Kami
            </span>
            <h2
              id="services-overview-heading"
              className="text-2xl sm:text-[1.75rem] lg:text-[2rem] font-bold tracking-[-0.02em] leading-[1.18] text-[#1A1A1A]"
            >
              Lima kategori layanan cetak untuk kebutuhan bisnis.
            </h2>
          </div>
          <Link
            to="/services"
            className="text-xs font-semibold text-[#1A1A1A] hover:text-[#114576] inline-flex items-center gap-1 shrink-0"
          >
            <span>Lihat detail semua layanan</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Row 1: 2 Horizontal Editorial Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
          {topRow.map((svc) => (
            <Link
              key={svc.id}
              to={`/services/${svc.slug}`}
              className="group grid grid-cols-1 sm:grid-cols-12 border border-[#E4E4E7] rounded-[4px] overflow-hidden bg-white hover:border-[#1A1A1A] transition-colors duration-150"
            >
              <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto bg-[#F4F4F5] overflow-hidden">
                <img
                  src={svc.image}
                  alt={svc.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="sm:col-span-7 p-4 sm:p-5 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-[#1A1A1A] group-hover:text-[#114576] transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#52525B] leading-relaxed">
                    {svc.description}
                  </p>
                </div>
                <p className="pt-3 border-t border-[#E4E4E7] text-xs text-[#1A1A1A]">
                  <span className="text-[#52525B]">Dapat dipesan: </span>
                  {svc.items}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Row 2: 3 Compact Structured Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {bottomRow.map((svc) => (
            <Link
              key={svc.id}
              to={`/services/${svc.slug}`}
              className="group border border-[#E4E4E7] rounded-[4px] overflow-hidden bg-white hover:border-[#1A1A1A] transition-colors duration-150 flex flex-col"
            >
              <div className="aspect-[16/10] bg-[#F4F4F5] overflow-hidden border-b border-[#E4E4E7]">
                <img
                  src={svc.image}
                  alt={svc.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <h3 className="text-base sm:text-lg font-bold text-[#1A1A1A] group-hover:text-[#114576] transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#52525B] leading-relaxed">
                    {svc.description}
                  </p>
                </div>
                <p className="pt-3 border-t border-[#E4E4E7] text-xs text-[#1A1A1A]">
                  <span className="text-[#52525B]">Dapat dipesan: </span>
                  {svc.items}
                </p>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesOverviewSection;
