import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS_DATA } from '../../data/mockData';

export const PortfolioSection = () => {
  const [leadProject, ...otherProjects] = PROJECTS_DATA;

  return (
    <section aria-labelledby="portfolio-heading" className="bg-[#F4F4F5]/60 text-[#1A1A1A] border-b border-[#E4E4E7] py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E4E4E7]">
          <div className="space-y-1.5">
            <span className="text-xs font-medium uppercase tracking-wider text-[#114576]">
              Portofolio Pilihan
            </span>
            <h2
              id="portfolio-heading"
              className="text-2xl sm:text-[1.75rem] lg:text-[2rem] font-bold tracking-[-0.02em] leading-[1.18] text-[#1A1A1A]"
            >
              Contoh hasil produksi untuk klien bisnis.
            </h2>
          </div>
          <Link
            to="/projects"
            className="text-xs font-semibold text-[#1A1A1A] hover:text-[#114576] inline-flex items-center gap-1 shrink-0"
          >
            <span>Lihat semua proyek</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Lead Editorial Project (Horizontal Feature) */}
        {leadProject && (
          <article className="group grid grid-cols-1 lg:grid-cols-12 border border-[#E4E4E7] rounded-[4px] overflow-hidden bg-white hover:border-[#1A1A1A] transition-colors duration-150">
            <Link
              to={`/projects/${leadProject.slug}`}
              className="lg:col-span-7 aspect-[16/10] bg-[#F4F4F5] overflow-hidden"
            >
              <img
                src={leadProject.thumbnail}
                alt={`${leadProject.title} untuk ${leadProject.client}`}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            </Link>
            <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono text-[#52525B]">
                  <span>{leadProject.client}</span>
                  <span className="uppercase text-[#114576] font-medium">{leadProject.category}</span>
                </div>
                <h3 className="text-xl font-bold tracking-tight text-[#1A1A1A]">
                  <Link to={`/projects/${leadProject.slug}`} className="hover:underline">
                    {leadProject.title}
                  </Link>
                </h3>
                <p className="text-sm text-[#52525B] leading-relaxed">
                  {leadProject.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E4E4E7] flex items-center justify-between text-xs">
                <span className="text-[#52525B]">
                  {leadProject.quantity} · {leadProject.material}
                </span>
                <Link
                  to={`/projects/${leadProject.slug}`}
                  className="font-semibold text-[#1A1A1A] hover:text-[#114576] shrink-0"
                >
                  Detail
                </Link>
              </div>
            </div>
          </article>
        )}

        {/* Remaining 3 Projects (Structured Editorial Row) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {otherProjects.map((project) => (
            <article
              key={project.id}
              className="group border border-[#E4E4E7] rounded-[4px] overflow-hidden bg-white hover:border-[#1A1A1A] transition-colors duration-150 flex flex-col"
            >
              <Link
                to={`/projects/${project.slug}`}
                className="block aspect-[16/10] bg-[#F4F4F5] overflow-hidden border-b border-[#E4E4E7]"
              >
                <img
                  src={project.thumbnail}
                  alt={`${project.title} untuk ${project.client}`}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </Link>

              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#52525B]">
                    <span className="truncate">{project.client}</span>
                    <span className="uppercase text-[#114576] font-medium shrink-0">{project.category}</span>
                  </div>
                  <h3 className="text-base font-bold tracking-tight text-[#1A1A1A]">
                    <Link to={`/projects/${project.slug}`} className="hover:underline">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-[#52525B] leading-relaxed line-clamp-2">
                    {project.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E4E4E7] flex items-center justify-between text-xs">
                  <span className="text-[#52525B] font-mono">{project.quantity}</span>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="font-semibold text-[#1A1A1A] hover:text-[#114576]"
                  >
                    Lihat Detail
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PortfolioSection;
