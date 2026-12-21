import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock, Package, MessageCircle } from 'lucide-react';
import { SERVICES_DATA } from '../data/mockData';
import { COMPANY_INFO } from '../constants/navigation';
import { generateWaLink } from '../utils/whatsapp';

export const ServiceDetail = () => {
  const { slug } = useParams();
  const service = SERVICES_DATA.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="w-full bg-white text-[#0F172A] py-24 text-center">
        <div className="max-w-md mx-auto px-4 space-y-5">
          <span className="text-xs font-mono uppercase tracking-widest text-[#64748B]">404</span>
          <h1 className="text-2xl font-bold">Layanan Tidak Ditemukan</h1>
          <p className="text-sm text-[#334155]">
            Layanan yang kamu cari tidak tersedia atau tautan sudah berubah.
          </p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 h-10 px-5 bg-[#0F172A] text-white text-xs font-semibold rounded-[6px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Daftar Layanan</span>
          </Link>
        </div>
      </div>
    );
  }

  const quoteUrl = generateWaLink(
    `Halo ${COMPANY_INFO.name}, saya membaca detail layanan ${service.title} di website. Boleh bantu hitungkan harga dan rekomendasi bahannya?`
  );

  return (
    <div className="w-full bg-white text-[#334155]">

      {/* 1. Navy Header & Breadcrumbs */}
      <section className="bg-[#0F172A] text-white border-b border-[#1E293B] py-10 sm:py-12 lg:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <nav className="flex items-center gap-2 text-xs text-[#94A3B8] overflow-x-auto whitespace-nowrap scrollbar-none" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <span>/</span>
            <span className="text-white font-medium truncate">{service.title}</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-bold tracking-[-0.025em] leading-[1.12] text-white">
              {service.title}
            </h1>
            <p className="text-sm sm:text-[15px] text-[#CBD5E1] leading-relaxed">
              {service.fullDescription}
            </p>

            <div className="pt-3 border-t border-[#1E293B] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-[#CBD5E1]">
              <span className="inline-flex items-center gap-2">
                <Package className="w-4 h-4 text-[#94A3B8]" />
                <span>Minimal order: <strong className="text-white">{service.moq}</strong></span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#94A3B8]" />
                <span>Estimasi: <strong className="text-white">{service.leadTime}</strong></span>
              </span>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={quoteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-[#F97316] hover:bg-[#EA580C] active:scale-[0.98] text-white text-sm font-semibold rounded-[6px] transition-[background-color,transform] duration-150"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Tanya Harga via WhatsApp</span>
              </a>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-transparent text-white text-sm font-medium rounded-[6px] border border-white/25 hover:border-white hover:bg-white/10 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Semua Layanan</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Detailed Specs */}
      <section className="bg-white border-b border-[#E2E8F0] py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          {/* Applications */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
              Penggunaan yang paling sering dipesan
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {service.applications.map((app) => (
                <div
                  key={app}
                  className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[6px] flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#0F172A] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-[#334155]">{app}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Materials & Finishing */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6 border-t border-[#E2E8F0]">
            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                Pilihan bahan &amp; material
              </h2>
              <ul className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-[6px] bg-white">
                {service.materials.map((mat) => (
                  <li key={mat} className="p-3.5 text-xs sm:text-sm text-[#334155]">
                    {mat}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                Pilihan lapisan &amp; finishing
              </h2>
              <ul className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-[6px] bg-white">
                {service.finishingOptions.map((fin) => (
                  <li key={fin} className="p-3.5 text-xs sm:text-sm text-[#334155]">
                    {fin}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Size Options */}
          <div className="p-5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[6px] space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-[#0F172A]">
              Pilihan ukuran &amp; bentuk custom
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-[#334155]">
              {service.sizeOptions.map((sz) => (
                <li key={sz} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0F172A] shrink-0 mt-1.5" />
                  <span>{sz}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Real Production Gallery */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
              Contoh hasil produksi
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {(service.gallery || ['/images/14.png', '/images/15.png', '/images/16.png']).map((imgSrc, idx) => (
                <figure
                  key={imgSrc}
                  className="border border-[#E2E8F0] rounded-[6px] overflow-hidden bg-[#F8FAFC]"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={imgSrc}
                      alt={`Dokumentasi hasil produksi ${service.title} ${idx + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <figcaption className="px-3.5 py-2 bg-white border-t border-[#E2E8F0] text-xs text-[#64748B]">
                    {service.title} · Foto #{idx + 1}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default ServiceDetail;
