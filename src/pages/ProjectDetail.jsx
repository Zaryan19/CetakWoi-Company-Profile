import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, CheckCircle2 } from 'lucide-react';
import { PROJECTS_DATA } from '../data/mockData';
import { COMPANY_INFO } from '../constants/navigation';
import { generateWaLink } from '../utils/whatsapp';

export const ProjectDetail = () => {
  const { slug } = useParams();
  const project = PROJECTS_DATA.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="w-full bg-white text-[#0F172A] py-24 text-center">
        <div className="max-w-md mx-auto px-4 space-y-5">
          <span className="text-xs font-mono uppercase tracking-widest text-[#64748B]">404</span>
          <h1 className="text-2xl font-bold">Proyek Tidak Ditemukan</h1>
          <p className="text-sm text-[#334155]">
            Studi kasus yang kamu cari tidak tersedia atau tautan sudah berubah.
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 h-10 px-5 bg-[#0F172A] text-white text-xs font-semibold rounded-[6px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Hasil Cetak</span>
          </Link>
        </div>
      </div>
    );
  }

  const quoteUrl = generateWaLink(
    `Halo ${COMPANY_INFO.name}, saya membaca studi kasus "${project.title}" (${project.client}). Kami ingin menanyakan pesanan serupa.`
  );

  return (
    <div className="w-full bg-white text-[#334155]">

      {/* 1. Navy Header & Breadcrumbs */}
      <section className="bg-[#0F172A] text-white border-b border-[#1E293B] py-10 sm:py-12 lg:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <nav className="flex items-center gap-2 text-xs text-[#94A3B8] overflow-x-auto whitespace-nowrap scrollbar-none" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link to="/projects" className="hover:text-white transition-colors">Our Projects</Link>
            <span>/</span>
            <span className="text-white font-medium truncate">{project.client}</span>
          </nav>

          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-mono text-[#94A3B8]">
              {project.category.toUpperCase()} · {project.year} · {project.client}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-bold tracking-[-0.025em] leading-[1.12] text-white">
              {project.title}
            </h1>
            <p className="text-sm sm:text-[15px] text-[#CBD5E1] leading-relaxed">
              {project.summary}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Case Study Specs & Story */}
      <section className="bg-white border-b border-[#E2E8F0] py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          {/* Specs Ledger */}
          <dl className="grid grid-cols-2 lg:grid-cols-4 border border-[#E2E8F0] rounded-[6px] bg-[#F8FAFC] divide-x divide-y lg:divide-y-0 divide-[#E2E8F0]">
            <div className="p-4">
              <dt className="text-[11px] font-mono text-[#64748B]">JUMLAH PESANAN</dt>
              <dd className="text-sm sm:text-base font-bold text-[#0F172A] mt-1">{project.quantity}</dd>
            </div>
            <div className="p-4">
              <dt className="text-[11px] font-mono text-[#64748B]">BAHAN</dt>
              <dd className="text-sm sm:text-base font-bold text-[#0F172A] mt-1">{project.material}</dd>
            </div>
            <div className="p-4">
              <dt className="text-[11px] font-mono text-[#64748B]">FINISHING</dt>
              <dd className="text-sm sm:text-base font-bold text-[#0F172A] mt-1">{project.finishing}</dd>
            </div>
            <div className="p-4">
              <dt className="text-[11px] font-mono text-[#64748B]">WAKTU SELESAI</dt>
              <dd className="text-sm sm:text-base font-bold text-[#0F172A] mt-1">{project.timeline}</dd>
            </div>
          </dl>

          {/* Challenge & Solution */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="p-5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[6px] space-y-2">
              <span className="text-xs font-mono font-semibold text-[#64748B]">KEBUTUHAN KLIEN</span>
              <p className="text-sm text-[#334155] leading-relaxed">{project.challenge}</p>
            </div>
            <div className="p-5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[6px] space-y-2">
              <span className="text-xs font-mono font-semibold text-[#0F172A]">PENGERJAAN DI WORKSHOP</span>
              <p className="text-sm text-[#334155] leading-relaxed">{project.solution}</p>
            </div>
          </div>

          {/* Outcome */}
          <div className="p-5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[6px] flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h2 className="text-sm sm:text-base font-bold text-[#0F172A]">Hasil Akhir</h2>
              <p className="text-sm text-[#334155] leading-relaxed">{project.outcome}</p>
            </div>
          </div>

          {/* Documentation Photos */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
              Dokumentasi hasil cetakan
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {(project.documentation || ['/images/33.png', '/images/34.png']).map((imgSrc, idx) => (
                <figure
                  key={imgSrc}
                  className="border border-[#E2E8F0] rounded-[6px] overflow-hidden bg-[#F8FAFC]"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={imgSrc}
                      alt={`Dokumentasi ${project.title} ${idx + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <figcaption className="px-4 py-2.5 bg-white border-t border-[#E2E8F0] text-xs text-[#64748B]">
                    {project.client} · Dokumentasi #{idx + 1}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href={quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-[#F97316] hover:bg-[#EA580C] active:scale-[0.98] text-white text-sm font-semibold rounded-[6px] transition-[background-color,transform] duration-150"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Tanya Pesanan Serupa via WhatsApp</span>
            </a>
            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-white text-[#0F172A] text-sm font-medium rounded-[6px] border border-[#E2E8F0] hover:border-[#0F172A] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Lihat Hasil Cetak Lainnya</span>
            </Link>
          </div>

        </div>
      </section>

    </div>
  );
};

export default ProjectDetail;
