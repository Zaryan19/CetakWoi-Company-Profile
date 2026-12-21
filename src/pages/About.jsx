import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { FACILITY_SPECS } from '../data/mockData';
import { COMPANY_INFO } from '../constants/navigation';
import { generateWaLink } from '../utils/whatsapp';
import CountUp from '../components/common/CountUp';
import ClosingWorkshopCta from '../components/home/ClosingWorkshopCta';

const EASE_OUT = [0.23, 1, 0.32, 1];

const OPERATIONAL_FACTS = [
  { value: '12+', label: 'Tahun beroperasi', detail: 'Aktif melayani cetak usaha sejak 2012' },
  { value: '97%', label: 'Ketepatan jadwal', detail: 'Pengiriman selesai sesuai tenggat PO' },
  { value: '50.000+', label: 'Kapasitas bulanan', detail: 'Unit kemasan & cetak di workshop sendiri' },
  { value: '120+', label: 'Klien usaha', detail: 'Kuliner, toko ritel, perkantoran, dan acara' },
];

const WORK_STANDARDS = [
  {
    number: '01',
    title: 'Cek file sebelum naik cetak',
    detail:
      'Setiap file kami periksa dulu resolusi, ukuran, dan garis potongnya. Kalau ada teks mepet atau gambar pecah, kami kabari sebelum mesin jalan.',
  },
  {
    number: '02',
    title: 'Estimasi waktu yang jujur',
    detail:
      'Jadwal pengerjaan dihitung dari antrean nyata di workshop kami. Kalau tenggatmu mepet untuk acara atau buka cabang, kami sampaikan realistisnya sejak awal.',
  },
  {
    number: '03',
    title: 'Konsultasi bahan & finishing',
    detail:
      'Bingung pilih karton ivory, kraft, atau jenis laminasi? Ceritakan saja isi produk dan budgetmu, tim kami carikan kombinasi bahan yang awet dan paling pas.',
  },
  {
    number: '04',
    title: 'Garansi komplain jelas 2×24 jam',
    detail:
      'Kalau hasil cetak meleset dari kesepakatan karena kesalahan produksi kami, ajukan komplain maksimal 2×24 jam setelah barang diterima dengan foto atau video. Kami cek, lalu cetak ulang atau beri solusi sesuai ketentuan.',
    highlight: true,
  },
];

const WORKSHOP_CAPABILITIES = [
  {
    label: 'Cetak Offset 5 Warna',
    detail:
      'Untuk produksi kemasan makanan, box produk, brosur, katalog, dan kalender dalam jumlah menengah hingga puluhan ribu pcs dengan warna stabil antar batch.',
  },
  {
    label: 'Digital & Large Format',
    detail:
      'Melayani cetak stiker A3+ cutting, banner outdoor flexi 340 gsm, X-banner, roll banner, hingga backdrop panggung untuk kebutuhan promosi cepat.',
  },
  {
    label: 'Finishing di Tempat',
    detail:
      'Laminasi doff dan glossy, lapisan dalam anti minyak, potong sesuai bentuk (die-cut), poly emas/perak, emboss, spiral kawat, hingga jilid hardcover.',
  },
  {
    label: 'Quality Control 3 Tahap',
    detail:
      'Pengecekan file pracetak, pemantauan warna berkala saat mesin berjalan, dan sortir kerapian potong serta lem sebelum barang dipacking.',
  },
];

export const About = () => {
  const shouldReduceMotion = useReducedMotion();

  const waUrl = generateWaLink(
    `Halo ${COMPANY_INFO.name}, saya ingin berkonsultasi mengenai kebutuhan cetak atau kunjungan sampel ke workshop Pulogadung.`
  );

  return (
    <div className="w-full bg-white text-[#334155]">

      {/* 1. Navy Editorial Hero */}
      <section className="bg-[#0F172A] text-white border-b border-[#1E293B] py-10 sm:py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, ease: EASE_OUT }}
              className="lg:col-span-7 space-y-4 sm:space-y-5"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94A3B8]">
                TENTANG {COMPANY_INFO.name.toUpperCase()}
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.625rem] font-bold tracking-[-0.025em] leading-[1.12] text-white">
                Workshop percetakan di Jakarta Timur yang kerjakan pesananmu di tempat sendiri.
              </h1>

              <p className="text-sm sm:text-[15px] text-[#CBD5E1] leading-relaxed max-w-xl">
                Sejak 2012, kami membantu usaha kuliner, toko ritel, klinik, sekolah, dan kantor mencetak kemasan serta materi promosi dengan spesifikasi jelas sejak awal.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-[#F97316] hover:bg-[#EA580C] active:scale-[0.98] text-white text-sm font-semibold rounded-[6px] transition-[background-color,transform] duration-150"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Tanya Harga via WhatsApp</span>
                </a>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center h-11 px-5 bg-transparent text-white text-sm font-medium rounded-[6px] border border-white/30 hover:border-white hover:bg-white/10 active:scale-[0.98] transition-[background-color,border-color,transform] duration-150"
                >
                  Lihat Layanan Cetak
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: shouldReduceMotion ? 0 : 0.06, ease: EASE_OUT }}
              className="lg:col-span-5"
            >
              <figure className="rounded-[6px] overflow-hidden border border-[#1E293B] bg-[#1E293B]">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/41.png"
                    alt="Fasilitas workshop percetakan PrintingGo di Kawasan Industri Pulogadung"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <figcaption className="px-4 py-2.5 bg-[#0F172A] border-t border-[#1E293B] flex items-center justify-between text-xs text-[#94A3B8]">
                  <span className="text-[#E2E8F0] font-medium">Pulogadung, Jakarta Timur</span>
                  <span>Workshop 2.500 m²</span>
                </figcaption>
              </figure>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Operational Facts Strip */}
      <section aria-label="Fakta Operasional" className="bg-[#F8FAFC] border-b border-[#E2E8F0] py-7">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {OPERATIONAL_FACTS.map((fact) => (
              <div key={fact.label} className="space-y-0.5">
                <dd className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] tabular-nums">
                  <CountUp value={fact.value} />
                </dd>
                <dt className="text-xs font-semibold text-[#0F172A]">{fact.label}</dt>
                <p className="text-[11px] text-[#64748B] leading-snug">{fact.detail}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. Origin Story — Kenapa PrintingGo Ada */}
      <section aria-labelledby="origin-heading" className="bg-white border-b border-[#E2E8F0] py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <div className="lg:col-span-4 space-y-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Kenapa PrintingGo Ada
              </span>
              <h2
                id="origin-heading"
                className="text-2xl sm:text-[1.75rem] lg:text-[2rem] font-bold tracking-[-0.02em] leading-[1.18] text-[#0F172A]"
              >
                Berawal dari masalah cetak yang sering bikin tim usaha pusing.
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-4 text-sm sm:text-[15px] text-[#334155] leading-relaxed max-w-2xl">
              <p>
                Saat mulai menerima pesanan di tahun 2012, keluhan yang paling sering kami dengar dari pemilik usaha selalu mirip: warna berubah saat cetak ulang, dus makanan mudah lembek kena minyak, atau barang telat datang pas hari pembukaan cabang.
              </p>
              <p>
                Akar masalahnya sering kali sama. Banyak vendor melempar pesanan ke pihak ketiga tanpa cek file dulu, dan tidak menjelaskan perbedaan bahan dengan bahasa yang mudah dipahami.
              </p>
              <p>
                Karena itu kami membangun workshop sendiri di Kawasan Industri Pulogadung. Tujuannya sederhana: pelanggan bisa bicara langsung dengan tim yang paham bahan dan mesin, memastikan spesifikasi di awal, lalu menerima hasil cetak sesuai jadwal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Cara Kami Bekerja (Replaces Stiff Vision/Mission) */}
      <section aria-labelledby="standards-heading" className="bg-[#F8FAFC] border-b border-[#E2E8F0] py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-4 space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Cara Kami Bekerja
              </span>
              <h2
                id="standards-heading"
                className="text-2xl sm:text-[1.75rem] lg:text-[2rem] font-bold tracking-[-0.02em] leading-[1.18] text-[#0F172A]"
              >
                Empat aturan kerja yang kami pegang di setiap pesanan.
              </h2>
              <p className="text-sm text-[#334155] leading-relaxed">
                Standar praktis yang langsung terasa dari tahap konsultasi sampai barang tiba di alamatmu.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WORK_STANDARDS.map((item, idx) => (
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
                        ? 'sm:col-span-2 bg-white border border-[#E2E8F0]'
                        : 'bg-white border border-[#E2E8F0]'
                  }`}
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className={`text-xs font-mono font-semibold ${item.highlight ? 'text-[#94A3B8]' : 'text-[#64748B]'}`}>
                      {item.number}
                    </span>
                    <h3 className={`text-base font-bold ${item.highlight ? 'text-white' : 'text-[#0F172A]'}`}>
                      {item.title}
                    </h3>
                  </div>
                  <p className={`text-xs sm:text-sm leading-relaxed ${item.highlight ? 'text-[#CBD5E1]' : 'text-[#334155]'}`}>
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Workshop & Mesin Produksi */}
      <section aria-labelledby="workshop-heading" className="bg-white border-b border-[#E2E8F0] py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

            {/* Left 6 Cols: Real Workshop & Operator Photos + Specs */}
            <div className="lg:col-span-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <figure className="border border-[#E2E8F0] rounded-[6px] overflow-hidden bg-[#F8FAFC]">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src="/images/1.png"
                      alt="Mesin cetak offset 5 warna di area produksi PrintingGo"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="px-3.5 py-2 bg-white border-t border-[#E2E8F0] text-xs text-[#64748B]">
                    Area mesin offset &amp; produksi massal
                  </figcaption>
                </figure>

                <figure className="border border-[#E2E8F0] rounded-[6px] overflow-hidden bg-[#F8FAFC]">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src="/images/42.png"
                      alt="Tim operator PrintingGo memeriksa ketajaman warna hasil cetak"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="px-3.5 py-2 bg-white border-t border-[#E2E8F0] text-xs text-[#64748B]">
                    Inspeksi warna oleh tim operator
                  </figcaption>
                </figure>
              </div>

              <dl className="grid grid-cols-2 sm:grid-cols-3 border border-[#E2E8F0] rounded-[6px] bg-[#F8FAFC] divide-x divide-y divide-[#E2E8F0]">
                {FACILITY_SPECS.map((spec) => (
                  <div key={spec.label} className="p-3.5 bg-white">
                    <dd className="text-sm font-bold text-[#0F172A] tabular-nums">{spec.value}</dd>
                    <dt className="text-[11px] text-[#64748B] mt-0.5 leading-tight">{spec.label}</dt>
                  </div>
                ))}
              </dl>
            </div>

            {/* Right 6 Cols: Machines, Finishing, QC */}
            <div className="lg:col-span-6 space-y-5">
              <div className="space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  Workshop &amp; Mesin Produksi
                </span>
                <h2
                  id="workshop-heading"
                  className="text-2xl sm:text-[1.75rem] lg:text-[2rem] font-bold tracking-[-0.02em] leading-[1.18] text-[#0F172A]"
                >
                  Mesin offset, digital, dan finishing dalam satu atap.
                </h2>
              </div>

              <dl className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
                {WORKSHOP_CAPABILITIES.map((cap) => (
                  <div key={cap.label} className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                    <dt className="sm:col-span-4 text-xs sm:text-sm font-semibold text-[#0F172A]">
                      {cap.label}
                    </dt>
                    <dd className="sm:col-span-8 text-xs sm:text-[13px] text-[#334155] leading-relaxed">
                      {cap.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Shared Closing CTA */}
      <ClosingWorkshopCta />

    </div>
  );
};

export default About;
