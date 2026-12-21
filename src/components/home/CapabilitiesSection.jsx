import React from 'react';
import { FACILITY_SPECS } from '../../data/mockData';

const PRODUCTION_DETAILS = [
  {
    label: 'Proses Cetak',
    detail: 'Cetak offset 5 warna untuk pesanan jumlah besar dan cetak large format beresolusi tinggi untuk media luar ruang.',
  },
  {
    label: 'Pilihan Bahan',
    detail: 'Karton kraft khusus pangan, art carton, art paper, duplex, kardus bergelombang, stiker vinyl, hingga bahan spanduk impor.',
  },
  {
    label: 'Finishing & Jilid',
    detail: 'Laminasi doff dan glossy, lapisan anti minyak, poly emas/perak, emboss, jahit benang, jilid lem panas, dan hardcover.',
  },
  {
    label: 'Kontrol Kualitas',
    detail: 'Pengecekan file pracetak, pemantauan keseragaman warna selama mesin berjalan, dan pemeriksaan kerapian sebelum pengemasan.',
  },
];

export const CapabilitiesSection = () => (
  <section aria-labelledby="capabilities-heading" className="bg-white text-[#1A1A1A] border-b border-[#E4E4E7] py-12 lg:py-16">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

        {/* Left 6 Cols: Real Facility Photos & Specs */}
        <div className="lg:col-span-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <figure className="border border-[#E4E4E7] rounded-[4px] overflow-hidden bg-[#F4F4F5]">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="/images/41.png"
                  alt="Fasilitas workshop percetakan PrintingGo di Kawasan Industri Pulogadung"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-3.5 py-2.5 bg-white border-t border-[#E4E4E7] text-xs text-[#52525B]">
                Workshop produksi Pulogadung (2.500 m²)
              </figcaption>
            </figure>

            <figure className="border border-[#E4E4E7] rounded-[4px] overflow-hidden bg-[#F4F4F5]">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="/images/42.png"
                  alt="Tim operator percetakan PrintingGo memeriksa hasil cetakan"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-3.5 py-2.5 bg-white border-t border-[#E4E4E7] text-xs text-[#52525B]">
                Pengecekan hasil cetak oleh tim operator
              </figcaption>
            </figure>
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-3 border border-[#E4E4E7] rounded-[4px] bg-white divide-x divide-y divide-[#E4E4E7]">
            {FACILITY_SPECS.map((spec) => (
              <div key={spec.label} className="p-3.5">
                <dd className="text-sm font-bold text-[#1A1A1A] tabular-nums">{spec.value}</dd>
                <dt className="text-[11px] text-[#52525B] mt-0.5">{spec.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        {/* Right 6 Cols: Production Processes, Materials & Finishing */}
        <div className="lg:col-span-6 space-y-5">
          <div className="space-y-1.5">
            <span className="text-xs font-medium uppercase tracking-wider text-[#114576]">
              Kapabilitas Produksi
            </span>
            <h2
              id="capabilities-heading"
              className="text-2xl sm:text-[1.75rem] lg:text-[2rem] font-bold tracking-[-0.02em] leading-[1.18] text-[#1A1A1A]"
            >
              Dukungan mesin, bahan, dan finishing untuk hasil konsisten.
            </h2>
          </div>

          <dl className="divide-y divide-[#E4E4E7] border-t border-b border-[#E4E4E7]">
            {PRODUCTION_DETAILS.map((item) => (
              <div key={item.label} className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                <dt className="sm:col-span-4 text-xs sm:text-sm font-semibold text-[#1A1A1A]">
                  {item.label}
                </dt>
                <dd className="sm:col-span-8 text-xs sm:text-[13px] text-[#52525B] leading-relaxed">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>

      </div>
    </div>
  </section>
);

export default CapabilitiesSection;
