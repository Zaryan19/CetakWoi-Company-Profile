import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FileText, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { COMPANY_INFO } from '../constants/navigation';
import { generateWaLink } from '../utils/whatsapp';
import ClosingWorkshopCta from '../components/home/ClosingWorkshopCta';

const EASE_OUT = [0.23, 1, 0.32, 1];

const CATEGORY_TABS = [
  { id: 'all', label: 'Semua Kategori' },
  { id: 'packaging', label: 'Packaging & Label' },
  { id: 'promosi', label: 'Promosi Usaha' },
  { id: 'kantor', label: 'Kantor & Sekolah' },
  { id: 'event', label: 'Event & Display' },
  { id: 'personal', label: 'Undangan & Personal' },
];

const SERVICES_CATALOG = [
  {
    id: 'box-makanan',
    category: 'packaging',
    categoryLabel: 'Packaging & Label',
    detailSlug: 'packaging-printing',
    title: 'Box Makanan & Dus Produk',
    description: 'Dus katering, box ayam geprek, kotak kue, dan box skincare dengan karton kokoh serta opsi lapisan dalam anti minyak.',
    materials: 'Ivory 300 gsm, Kraft food grade, Duplex · Laminasi doff/glossy',
    price: 'Mulai Rp1.250/pcs',
    moq: 'Minimal 500 pcs',
    leadTime: '3–4 hari kerja',
    image: '/images/14.png',
    imageAlt: 'Contoh cetak box makanan custom bahan ivory laminasi doff',
  },
  {
    id: 'paper-bag',
    category: 'packaging',
    categoryLabel: 'Packaging & Label',
    detailSlug: 'packaging-printing',
    title: 'Paper Bag Custom',
    description: 'Tas kertas berlogo untuk toko ritel, oleh-oleh, dan bingkisan acara dengan handle tali kur atau lubang plong.',
    materials: 'Kraft coklat 150–200 gsm, Art Carton 230–260 gsm',
    price: 'Mulai Rp3.800/pcs',
    moq: 'Minimal 300 pcs',
    leadTime: '4–5 hari kerja',
    image: '/images/16.png',
    imageAlt: 'Contoh cetak paper bag custom bahan kraft dan art carton',
  },
  {
    id: 'stiker-label',
    category: 'packaging',
    categoryLabel: 'Packaging & Label',
    detailSlug: 'packaging-printing',
    title: 'Stiker Label Produk & Hang Tag',
    description: 'Label botol minuman tahan air, stiker toples, segel kemasan, dan hang tag baju dengan potongan mengikuti bentuk.',
    materials: 'Vinyl waterproof, Bontak, Transparan · Kiss-cut / Die-cut',
    price: 'Mulai Rp8.500/lembar A3+',
    moq: 'Minimal 5 lembar A3+',
    leadTime: '1–2 hari kerja',
    image: '/images/15.png',
    imageAlt: 'Contoh cetak stiker label produk vinyl waterproof potong bentuk',
  },
  {
    id: 'brosur-flyer',
    category: 'promosi',
    categoryLabel: 'Promosi Usaha',
    detailSlug: 'marketing-collaterals',
    title: 'Brosur A5, Flyer & Poster',
    description: 'Cetakan promosi sebar massal, brosur lipat tiga untuk meja resepsionis, daftar menu, dan poster dinding toko.',
    materials: 'Art Paper 120–150 gsm, Art Carton 210 gsm · 1 atau 2 sisi',
    price: 'Mulai Rp450/lembar',
    moq: 'Minimal 500 lembar',
    leadTime: '2–3 hari kerja',
    image: '/images/23.png',
    imageAlt: 'Contoh cetak brosur A5 full color art paper 150 gsm',
  },
  {
    id: 'kalender-katalog',
    category: 'promosi',
    categoryLabel: 'Promosi Usaha',
    detailSlug: 'commercial-printing',
    title: 'Kalender Meja & Katalog Produk',
    description: 'Kalender meja tahunan untuk relasi bisnis serta katalog produk berwarna tajam untuk pegangan tim sales.',
    materials: 'Art Carton 230–260 gsm · Spiral kawat · Dudukan hardboard',
    price: 'Mulai Rp14.500/pcs',
    moq: 'Minimal 100 pcs',
    leadTime: '5–7 hari kerja',
    image: '/images/20.png',
    imageAlt: 'Contoh cetak kalender meja 12 lembar spiral kawat dudukan hardboard',
  },
  {
    id: 'stationery-kantor',
    category: 'kantor',
    categoryLabel: 'Kantor & Sekolah',
    detailSlug: 'corporate-branding',
    title: 'Kop Surat, Amplop, Map & Nota',
    description: 'Perlengkapan administrasi kantor dan sekolah: kop surat resmi, amplop berkop, map folder berkantung, dan buku agenda.',
    materials: 'HVS 100 gsm, Art Carton 310 gsm, NCR · Emboss / Poly emas',
    price: 'Mulai Rp2.200/set',
    moq: 'Minimal 200 lembar/set',
    leadTime: '3–5 hari kerja',
    image: '/images/26.png',
    imageAlt: 'Contoh cetak kop surat, amplop, map folder, dan kartu nama kantor',
  },
  {
    id: 'company-profile',
    category: 'kantor',
    categoryLabel: 'Kantor & Sekolah',
    detailSlug: 'commercial-printing',
    title: 'Company Profile & Annual Report',
    description: 'Buku profil perusahaan, laporan tahunan, dan modul pelatihan dengan jilid jahit benang, lem panas, atau hardcover.',
    materials: 'Art Paper 150 gsm, Bookpaper, Cover Hardcover tekstur',
    price: 'Mulai Rp28.000/buku',
    moq: 'Minimal 100 buku',
    leadTime: '5–7 hari kerja',
    image: '/images/22.png',
    imageAlt: 'Contoh cetak buku company profile dan laporan tahunan hardcover',
  },
  {
    id: 'banner-display',
    category: 'event',
    categoryLabel: 'Event & Display',
    detailSlug: 'large-format-printing',
    title: 'Banner Outdoor, Roll Banner & Backdrop',
    description: 'Spanduk depan toko, X-banner, roll banner pameran, backdrop panggung, dan ID card peserta acara.',
    materials: 'Flexi 340 gsm, Albatros laminasi, PVC ID Card · Mata ayam',
    price: 'Mulai Rp25.000/m²',
    moq: 'Tanpa minimal order',
    leadTime: '1–2 hari kerja',
    image: '/images/18.png',
    imageAlt: 'Contoh cetak banner outdoor flexi 340 gsm dan display pameran',
  },
  {
    id: 'undangan-personal',
    category: 'personal',
    categoryLabel: 'Undangan & Personal',
    detailSlug: 'commercial-printing',
    title: 'Undangan, Buku Kenangan & Souvenir',
    description: 'Cetak undangan formal maupun santai, buku tahunan sekolah, kartu ucapan, serta paket souvenir acara komunitas.',
    materials: 'Kertas tekstur impor, Art Carton 260–310 gsm · Poly / Emboss',
    price: 'Mulai Rp4.500/pcs',
    moq: 'Minimal 100 pcs',
    leadTime: '4–6 hari kerja',
    image: '/images/21.png',
    imageAlt: 'Contoh cetak undangan, buku kenangan, dan kartu ucapan custom',
  },
];

export const Services = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const shouldReduceMotion = useReducedMotion();
  const activeCategory = searchParams.get('category') || 'all';

  const validCategory = CATEGORY_TABS.some((t) => t.id === activeCategory) ? activeCategory : 'all';

  const filteredItems =
    validCategory === 'all'
      ? SERVICES_CATALOG
      : SERVICES_CATALOG.filter((item) => item.category === validCategory);

  const handleCategoryChange = (id) => {
    if (id === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: id });
    }
  };

  const designWaUrl = generateWaLink(
    `Halo ${COMPANY_INFO.name}, saya belum punya file siap cetak dan ingin tanya opsi bantuan desain.`
  );

  return (
    <div className="w-full bg-white text-[#334155]">

      {/* 1. Compact Navy Page Hero */}
      <section className="bg-[#0F172A] text-white border-b border-[#1E293B] py-10 sm:py-12 lg:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94A3B8]">
              LAYANAN &amp; PRODUK CETAK
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-bold tracking-[-0.025em] leading-[1.12] text-white">
              Pilihan produk cetak untuk kemasan, promosi, kantor, dan acara.
            </h1>
            <p className="text-sm sm:text-[15px] text-[#CBD5E1] leading-relaxed">
              Angka di bawah ini adalah harga mulai sebagai gambaran awal. Harga final menyesuaikan ukuran, bahan, jumlah, dan finishing yang dipilih.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Filterable Services Catalog */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0] py-10 lg:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter kategori layanan"
            className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = validCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`h-9 px-3.5 text-xs font-semibold rounded-[6px] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#0F172A] text-white border border-[#0F172A]'
                      : 'bg-white text-[#334155] border border-[#E2E8F0] hover:border-[#0F172A] hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredItems.map((item, idx) => {
              const quoteUrl = generateWaLink(
                `Halo ${COMPANY_INFO.name}, saya ingin minta hitungan harga untuk ${item.title} (${item.materials}).`
              );

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: shouldReduceMotion ? 0 : (idx % 3) * 0.04,
                    ease: EASE_OUT,
                  }}
                  className="card-interactive bg-white border border-[#E2E8F0] rounded-[6px] overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="h-40 w-full bg-[#E2E8F0] overflow-hidden border-b border-[#E2E8F0]">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        className="img-hover-zoom w-full h-full object-cover object-center"
                      />
                    </div>

                    <div className="p-4 sm:p-5 space-y-3">
                      <div className="space-y-1">
                        <span className="text-[11px] font-mono text-[#64748B]">
                          {item.categoryLabel}
                        </span>
                        <h2 className="text-base sm:text-[17px] font-bold text-[#0F172A]">
                          {item.title}
                        </h2>
                        <p className="text-xs text-[#334155] leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <dl className="pt-3 border-t border-[#E2E8F0] space-y-1.5 text-xs">
                        <div className="flex items-baseline justify-between gap-2">
                          <dt className="text-[#64748B] shrink-0">Bahan</dt>
                          <dd className="text-[#334155] text-right truncate" title={item.materials}>
                            {item.materials}
                          </dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-2">
                          <dt className="text-[#64748B]">Harga mulai</dt>
                          <dd className="font-mono font-semibold text-[#0F172A] tabular-nums">
                            {item.price}
                          </dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-2">
                          <dt className="text-[#64748B]">Order &amp; estimasi</dt>
                          <dd className="text-[#334155]">
                            {item.moq} · {item.leadTime}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  <div className="px-4 sm:px-5 py-3 border-t border-[#E2E8F0] bg-[#F8FAFC]/70 flex items-center justify-between gap-3">
                    <a
                      href={quoteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] hover:underline"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#F97316]" />
                      <span>Tanya Harga</span>
                    </a>
                    <Link
                      to={`/services/${item.detailSlug}`}
                      className="text-xs font-medium text-[#64748B] hover:text-[#0F172A]"
                    >
                      Detail spesifikasi →
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>

        </div>
      </section>

      {/* 3. Panduan File Cetak & Bantuan Desain */}
      <section aria-labelledby="file-guide-heading" className="bg-white border-b border-[#E2E8F0] py-12 lg:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-[#E2E8F0] rounded-[6px] bg-[#F8FAFC] p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2">
              <div className="flex items-center gap-2 text-[#0F172A]">
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <h2 id="file-guide-heading" className="text-base sm:text-lg font-bold">
                  Panduan File Cetak &amp; Bantuan Desain
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                Format file yang kami terima: <strong className="text-[#0F172A]">PDF, AI, CDR, PSD, PNG, dan JPG resolusi tinggi</strong>. Setiap file dicek gratis sebelum naik cetak agar tidak ada teks terpotong atau gambar pecah. Belum punya desain? Kirim referensi dan teks yang mau dicantumkan, bantuan desain tersedia mulai <strong className="text-[#0F172A]">Rp75.000</strong>.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href={designWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-10 px-4 bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs sm:text-sm font-semibold rounded-[6px] transition-colors"
              >
                <span>Konsultasi File &amp; Desain</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Shared Closing CTA */}
      <ClosingWorkshopCta />

    </div>
  );
};

export default Services;
