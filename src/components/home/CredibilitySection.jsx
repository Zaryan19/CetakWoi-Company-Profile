import React from 'react';
import { COMPANY_STATS, CLIENTS_DATA } from '../../data/mockData';

export const CredibilitySection = () => (
  <section aria-labelledby="credibility-heading" className="bg-[#F4F4F5]/60 text-[#1A1A1A] border-b border-[#E4E4E7] py-12 lg:py-16">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

      {/* Asymmetric Company Intro + Factual Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-1.5">
          <span className="text-xs font-medium uppercase tracking-wider text-[#114576]">
            Tentang Perusahaan
          </span>
          <h2
            id="credibility-heading"
            className="text-2xl sm:text-[1.75rem] lg:text-[2rem] font-bold tracking-[-0.02em] leading-[1.2] text-[#1A1A1A]"
          >
            Mitra percetakan komersial untuk operasional bisnis.
          </h2>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <p className="text-sm sm:text-[15px] text-[#52525B] leading-relaxed">
            Beroperasi dari workshop di Kawasan Industri Pulogadung, PrintingGo menangani produksi cetak komersial bagi perusahaan, jaringan restoran, toko ritel, dan penyelenggara acara. Mulai dari kemasan produk hingga materi promosi dan dokumen korporat, seluruh tahap dikerjakan dalam satu alur produksi yang terkoordinasi.
          </p>

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-[#E4E4E7]">
            {COMPANY_STATS.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <dd className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1A1A1A] tabular-nums">
                  {stat.value}
                </dd>
                <dt className="text-xs font-semibold text-[#1A1A1A]">{stat.label}</dt>
                <p className="text-[11px] text-[#52525B] leading-snug">{stat.description}</p>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Client Logos Strip */}
      <div className="pt-6 border-t border-[#E4E4E7] flex flex-col sm:flex-row sm:items-center gap-4">
        <span className="text-xs font-medium text-[#52525B] shrink-0">
          Klien &amp; mitra usaha:
        </span>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5 flex-1">
          {CLIENTS_DATA.map((client) => (
            <div
              key={client.id}
              className="h-9 px-2 bg-white border border-[#E4E4E7] rounded-[4px] flex items-center justify-center"
              title={client.name}
            >
              <img
                src={client.logo}
                alt={`Logo ${client.name}`}
                loading="lazy"
                className="max-h-6 max-w-full object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-opacity duration-150"
              />
            </div>
          ))}
        </div>
      </div>

    </div>
  </section>
);

export default CredibilitySection;
