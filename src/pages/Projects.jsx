import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { COMPANY_INFO } from '../constants/navigation';
import { generateWaLink } from '../utils/whatsapp';
import ClosingWorkshopCta from '../components/home/ClosingWorkshopCta';

const EASE_OUT = [0.23, 1, 0.32, 1];

const PROJECT_FILTERS = [
  { id: 'all', label: 'Semua' },
  { id: 'packaging', label: 'Packaging' },
  { id: 'promosi', label: 'Promosi' },
  { id: 'stiker', label: 'Stiker & Label' },
  { id: 'kantor', label: 'Kalender & Kantor' },
  { id: 'event', label: 'Event' },
];

const PORTFOLIO_CATALOG = [
  {
    id: 1,
    slug: 'dus-makanan-tahan-minyak-nusantara',
    category: 'packaging',
    categoryLabel: 'Packaging',
    title: 'Box ayam geprek & dus makanan tahan minyak',
    clientInfo: 'Usaha Kuliner · Jakarta Timur',
    quantity: '1.000 pcs',
    material: 'Ivory 300 gsm & Kraft food grade',
    finishing: 'Laminasi doff + lapisan dalam anti minyak',
    turnaround: '4 hari kerja',
    image: '/images/2.png',
    imageAlt: 'Hasil produksi box makanan custom ivory 300 gsm laminasi doff',
  },
  {
    id: 2,
    slug: null,
    category: 'promosi',
    categoryLabel: 'Promosi',
    title: 'Brosur promosi layanan klinik',
    clientInfo: 'Klinik Kesehatan · Jakarta Selatan',
    quantity: '2.000 lembar',
    material: 'Art paper 150 gsm (A5)',
    finishing: 'Cetak full color dua sisi + potong presisi',
    turnaround: '2 hari kerja',
    image: '/images/23.png',
    imageAlt: 'Hasil cetak brosur promosi klinik ukuran A5 art paper 150 gsm',
  },
  {
    id: 3,
    slug: null,
    category: 'stiker',
    categoryLabel: 'Stiker & Label',
    title: 'Label botol minuman dingin',
    clientInfo: 'Kopi & Minuman Kemasan · Bekasi',
    quantity: '500 lembar A3+',
    material: 'Stiker vinyl waterproof',
    finishing: 'Laminasi anti gores + kiss-cut sesuai bentuk',
    turnaround: '2 hari kerja',
    image: '/images/15.png',
    imageAlt: 'Hasil cetak stiker label botol minuman vinyl waterproof potong bentuk',
  },
  {
    id: 4,
    slug: null,
    category: 'kantor',
    categoryLabel: 'Kalender & Kantor',
    title: 'Kalender meja tahunan perusahaan',
    clientInfo: 'Perusahaan Distribusi · Jakarta Pusat',
    quantity: '300 pcs',
    material: 'Art carton 260 gsm (12 lembar)',
    finishing: 'Spiral kawat + dudukan hardboard linen',
    turnaround: '6 hari kerja',
    image: '/images/20.png',
    imageAlt: 'Hasil cetak kalender meja 12 lembar spiral kawat dudukan hardboard',
  },
  {
    id: 5,
    slug: 'papan-nama-dan-banner-toko-mitra',
    category: 'event',
    categoryLabel: 'Event',
    title: 'Signage, stiker kaca & banner 120 outlet ritel',
    clientInfo: 'Jaringan Toko Ritel · Jabodetabek',
    quantity: '120 lokasi toko',
    material: 'Stiker vinyl outdoor + flexi 340 gsm',
    finishing: 'Laminasi anti UV + mata ayam',
    turnaround: '3 minggu bertahap',
    image: '/images/3.png',
    imageAlt: 'Hasil produksi papan nama, stiker kaca, dan banner jaringan toko ritel',
  },
  {
    id: 6,
    slug: 'buku-laporan-tahunan-bank-sentosa',
    category: 'kantor',
    categoryLabel: 'Kalender & Kantor',
    title: 'Buku laporan tahunan hardcover eksklusif',
    clientInfo: 'Perbankan & Keuangan · Jakarta Selatan',
    quantity: '2.500 buku',
    material: 'Art paper 150 gsm + cover hardcover',
    finishing: 'Jahit benang + poly emas mengkilap',
    turnaround: '7 hari kerja',
    image: '/images/4.png',
    imageAlt: 'Hasil cetak buku laporan tahunan hardcover jahit benang poly emas',
  },
  {
    id: 7,
    slug: 'paket-promosi-acara-pameran-indotech',
    category: 'event',
    categoryLabel: 'Event',
    title: 'Paket perlengkapan promosi acara pameran',
    clientInfo: 'Penyelenggara Pameran · Tangerang',
    quantity: '10.000 paket',
    material: 'Art paper, tas kanvas, kartu PVC',
    finishing: 'Lipat mesin + lanyard peserta + packing set',
    turnaround: '5 hari kerja',
    image: '/images/5.png',
    imageAlt: 'Hasil cetak paket perlengkapan pameran berupa tas, buku panduan, dan ID card',
  },
  {
    id: 8,
    slug: null,
    category: 'packaging',
    categoryLabel: 'Packaging',
    title: 'Paper bag custom butik & oleh-oleh',
    clientInfo: 'Ritel Fashion & Bakery · Depok',
    quantity: '500 pcs',
    material: 'Art carton 230 gsm',
    finishing: 'Laminasi doff + handle tali kur hitam',
    turnaround: '5 hari kerja',
    image: '/images/16.png',
    imageAlt: 'Hasil cetak paper bag custom art carton 230 gsm laminasi doff handle tali',
  },
];

export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    activeFilter === 'all'
      ? PORTFOLIO_CATALOG
      : PORTFOLIO_CATALOG.filter((p) => p.category === activeFilter);

  return (
    <div className="w-full bg-white text-[#334155]">

      {/* 1. Compact Navy Hero */}
      <section className="bg-[#0F172A] text-white border-b border-[#1E293B] py-10 sm:py-12 lg:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94A3B8]">
              HASIL CETAK &amp; PORTOFOLIO
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-bold tracking-[-0.025em] leading-[1.12] text-white">
              Dokumentasi hasil produksi asli dari workshop kami.
            </h1>
            <p className="text-sm sm:text-[15px] text-[#CBD5E1] leading-relaxed">
              Lihat contoh pekerjaan kemasan, brosur, stiker label, kalender kantor, hingga kebutuhan event lengkap dengan spesifikasi bahan dan waktu pengerjaannya.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Filterable Portfolio Grid */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0] py-10 lg:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter kategori hasil cetak"
            className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
          >
            {PROJECT_FILTERS.map((f) => {
              const isActive = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(f.id)}
                  className={`h-9 px-3.5 text-xs font-semibold rounded-[6px] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#0F172A] text-white border border-[#0F172A]'
                      : 'bg-white text-[#334155] border border-[#E2E8F0] hover:border-[#0F172A] hover:text-[#0F172A]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          {/* 2-Column Technical Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredProjects.map((project, idx) => {
              const waUrl = generateWaLink(
                `Halo ${COMPANY_INFO.name}, saya tertarik membuat cetakan serupa "${project.title}" (${project.material}). Boleh minta estimasi harganya?`
              );

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: shouldReduceMotion ? 0 : (idx % 2) * 0.05,
                    ease: EASE_OUT,
                  }}
                  className="card-interactive bg-white border border-[#E2E8F0] rounded-[6px] overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/10] bg-[#E2E8F0] overflow-hidden border-b border-[#E2E8F0]">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        className="img-hover-zoom w-full h-full object-cover object-center"
                      />
                    </div>

                    <div className="p-4 sm:p-5 space-y-3">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#64748B]">
                          <span>{project.clientInfo}</span>
                          <span className="font-semibold text-[#0F172A] uppercase">
                            {project.categoryLabel}
                          </span>
                        </div>
                        <h2 className="text-base sm:text-[17px] font-bold text-[#0F172A]">
                          {project.slug ? (
                            <Link to={`/projects/${project.slug}`} className="hover:underline">
                              {project.title}
                            </Link>
                          ) : (
                            project.title
                          )}
                        </h2>
                      </div>

                      <dl className="pt-3 border-t border-[#E2E8F0] grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                        <div>
                          <dt className="text-[11px] text-[#64748B]">Jumlah</dt>
                          <dd className="font-mono font-semibold text-[#0F172A]">{project.quantity}</dd>
                        </div>
                        <div>
                          <dt className="text-[11px] text-[#64748B]">Waktu selesai</dt>
                          <dd className="font-medium text-[#334155]">{project.turnaround}</dd>
                        </div>
                        <div>
                          <dt className="text-[11px] text-[#64748B]">Bahan</dt>
                          <dd className="text-[#334155]">{project.material}</dd>
                        </div>
                        <div>
                          <dt className="text-[11px] text-[#64748B]">Finishing</dt>
                          <dd className="text-[#334155]">{project.finishing}</dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  <div className="px-4 sm:px-5 py-3 border-t border-[#E2E8F0] bg-[#F8FAFC]/70 flex items-center justify-between gap-3">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] hover:underline"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#F97316]" />
                      <span>Tanya pesanan serupa</span>
                    </a>
                    {project.slug && (
                      <Link
                        to={`/projects/${project.slug}`}
                        className="text-xs font-medium text-[#64748B] hover:text-[#0F172A]"
                      >
                        Lihat studi kasus →
                      </Link>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>

        </div>
      </section>

      {/* 3. Shared Closing CTA */}
      <ClosingWorkshopCta />

    </div>
  );
};

export default Projects;
