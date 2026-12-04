"use client";
import React, { useEffect, useRef, useState } from 'react';
import { Calendar, Building2, ArrowRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { db } from '../lib/firebase';
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import type { PortfolioProject as Project } from '@/types/portfolio';

interface PortfolioProps {
  initialProjects?: Project[];
  initialLoadError?: boolean;
}

export default function Portfolio({ initialProjects, initialLoadError = false }: PortfolioProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  const [visibleCount, setVisibleCount] = useState(isHomePage ? 8 : 1000);

  const getImages = (p: Project) => {
    if (p.images && p.images.length > 0) return p.images;
    if (p.image) return [p.image];
    return [];
  };

  const PortfolioCard = React.memo(
    ({ project, i, isHomePage }: { project: Project; i: number; isHomePage: boolean }) => {
      const [currentIdx, setCurrentIdx] = useState(0);
      const imgs = getImages(project);
      const imageLoadedRef = useRef<boolean[]>([]);

      useEffect(() => {
        if (imgs.length <= 1) return;
        const t = setInterval(() => {
          setCurrentIdx((prev) => {
            const next = (prev + 1) % imgs.length;
            if (!imageLoadedRef.current[next]) return prev;
            return next;
          });
        }, 2800 + (i % 8) * 350);
        return () => clearInterval(t);
      }, [imgs.length, i]);

      const delay = isHomePage ? `${(i % 4) * 60}ms` : undefined;

      return (
        <div
          className={`${
            isHomePage ? 'animate-on-scroll ' : ''
          }group relative flex flex-col bg-white border border-stone-200/90 hover:border-[#6B1724] shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 overflow-hidden`}
          style={{ transitionDelay: delay }}
        >
          {/* ── Photo Container & Frame ── */}
          <div className="p-2 bg-stone-100 border-b border-stone-200">
            <div className="relative w-full h-48 sm:h-52 overflow-hidden bg-stone-900 rounded-none border border-stone-300">
              {imgs.length > 0 ? (
                <>
                  {imgs.map((src, si) => (
                    <img
                      key={si}
                      src={src}
                      alt={project.title}
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                        si === currentIdx ? 'opacity-100' : 'opacity-0'
                      } group-hover:scale-105 transition-transform duration-700`}
                      loading={i < 4 && si === 0 ? 'eager' : 'lazy'}
                      fetchPriority={i < 2 && si === 0 ? 'high' : 'auto'}
                      decoding="async"
                      onLoad={() => {
                        imageLoadedRef.current[si] = true;
                      }}
                    />
                  ))}

                  {/* Gradient bottom shadow inside photo container */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

                  {/* Photo Indicators */}
                  {imgs.length > 1 && (
                    <div className="absolute bottom-2.5 left-0 right-0 flex justify-center gap-1.5 z-10 pointer-events-none">
                      {imgs.map((_, di) => (
                        <div
                          key={di}
                          className={`rounded-full transition-all duration-300 ${
                            di === currentIdx ? 'w-3 h-1.5 bg-[#FAF9F6] shadow-md' : 'w-1.5 h-1.5 bg-white/50'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="w-full h-full bg-stone-900 flex flex-col items-center justify-center p-4 text-center">
                  <ShieldCheck className="w-8 h-8 text-[#6B1724] mb-2" />
                  <span className="text-xs font-bold text-stone-300 uppercase tracking-widest">
                    BolteK Certified Safety Installation
                  </span>
                </div>
              )}

              {/* Badges on Top of Photo */}
              <div className="absolute top-2.5 left-2.5 right-2.5 flex flex-wrap gap-1.5 items-start z-10">
                <span
                  className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 text-white shadow-md font-heading"
                  style={{ backgroundColor: '#6B1724' }}
                >
                  {project.type || 'Project'}
                </span>
                {project.category && (
                  <span className="text-[10px] font-semibold text-stone-900 bg-white/90 backdrop-blur-md border border-white/40 px-2.5 py-1 capitalize shadow-sm">
                    {project.category}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* ── Content Container ── */}
          <div className="p-4 sm:p-5 flex flex-col justify-between flex-grow bg-white">
            <h4 className="font-heading font-bold text-stone-950 text-base leading-snug mb-3 group-hover:text-[#6B1724] transition-colors line-clamp-2">
              {project.title}
            </h4>

            <div className="space-y-2 pt-3 border-t border-stone-100 text-xs">
              <div className="flex items-center gap-2 text-stone-800 font-medium">
                <Building2 className="w-3.5 h-3.5 text-[#6B1724] flex-shrink-0" />
                <span className="truncate">{project.client || 'Client Confidential'}</span>
              </div>
              <div className="flex items-center gap-2 text-stone-600 font-semibold">
                <Calendar className="w-3.5 h-3.5 text-stone-400 flex-shrink-0" />
                <span>{project.date || 'Completed'}</span>
              </div>
            </div>
          </div>

          {/* ── Bottom Accent Bar ── */}
          <div
            className="h-1 w-full transition-all duration-300 group-hover:h-1.5"
            style={{ backgroundColor: '#6B1724' }}
          />
        </div>
      );
    }
  );
  PortfolioCard.displayName = 'PortfolioCard';

  const [allProjects, setAllProjects] = useState<Project[]>(initialProjects || []);
  const [loading, setLoading] = useState(initialProjects === undefined && !initialLoadError);
  const [loadError, setLoadError] = useState(initialLoadError);
  const [bgUrl, setBgUrl] = useState('');

  useEffect(() => {
    const fetchBg = async () => {
      try {
        const snap = await getDoc(doc(db, 'site_settings', 'backgrounds'));
        if (snap.exists() && snap.data().portfolio) {
          const val = String(snap.data().portfolio || '').trim();
          if (val.startsWith('/') || val.startsWith('./') || val.startsWith('assets/')) {
            setBgUrl(val);
          } else {
            setBgUrl('');
          }
        }
      } catch {}
    };
    fetchBg();
  }, []);

  useEffect(() => {
    if (initialProjects !== undefined || initialLoadError) return;
    const fetchProjects = async () => {
      try {
        const snap = await getDocs(collection(db, 'portfolio_projects'));
        const projects = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Project));
        projects.sort((a, b) => {
          const aTime = a.createdAt?.seconds || 0;
          const bTime = b.createdAt?.seconds || 0;
          return bTime - aTime;
        });
        setAllProjects(projects);
      } catch (err) {
        console.error(err);
        setLoadError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, [initialProjects, initialLoadError]);

  useEffect(() => {
    if (loading) return;

    const fallBackToPortfolio = () => {
      const targetId = window.location.hash.slice(1);
      if (!targetId.startsWith('portfolio-type-') || document.getElementById(targetId)) return;

      const portfolio = document.getElementById('portfolio');
      if (!portfolio) return;

      window.history.replaceState(window.history.state, '', '#portfolio');
      portfolio.scrollIntoView();
    };

    fallBackToPortfolio();
    window.addEventListener('hashchange', fallBackToPortfolio);
    return () => window.removeEventListener('hashchange', fallBackToPortfolio);
  }, [loading, allProjects, loadError]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [allProjects]);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="min-h-screen flex flex-col justify-center text-stone-900 relative py-16 sm:py-20 antialiased"
      style={{
        backgroundImage: `url(${bgUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Soft Ivory overlay */}
      <div className="absolute inset-0" style={{ background: 'rgba(250,249,246,0.95)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">

        {/* ── Section Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 animate-on-scroll">
          <div className="text-left">
            <span
              className="text-xs font-bold uppercase tracking-[0.2em] font-heading"
              style={{ color: '#6B1724' }}
            >
              Project Portfolio
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-stone-950 mt-2 mb-3 leading-[1.15]">
              Fire Safety <span style={{ color: '#6B1724' }}>Projects</span>
            </h2>
            <div className="section-divider mb-3" />
            <p className="text-stone-800 max-w-2xl text-base sm:text-lg leading-relaxed font-normal">
              Fire protection projects for commercial, healthcare, and industrial buildings across Nepal.
            </p>
          </div>
        </div>

        {/* ── Portfolio Grid ── */}
        {loading ? (
          <div className="text-center py-16">
            <div
              className="inline-block w-8 h-8 border-2 border-t-transparent rounded-full animate-spin mb-3"
              style={{ borderColor: '#6B1724', borderTopColor: 'transparent' }}
            />
            <p className="text-stone-600 text-sm font-medium">Loading portfolio from database…</p>
          </div>
        ) : loadError ? (
          <div className="text-center py-16 bg-white border border-stone-200 p-8">
            <p className="text-stone-800 text-base font-semibold">Portfolio projects are temporarily unavailable.</p>
            <p className="text-stone-600 text-sm mt-1">Please try again later or contact BolteK for project information.</p>
          </div>
        ) : allProjects.length === 0 ? (
          <div className="text-center py-16 bg-white border border-stone-200 p-8">
            <p className="text-stone-800 text-base font-semibold">No portfolio projects are published yet.</p>
          </div>
        ) : !isHomePage ? (
          (() => {
            const groups: Record<string, Project[]> = {};
            allProjects.forEach((p: Project) => {
              const key = (p.type || 'Other').trim() || 'Other';
              if (!groups[key]) groups[key] = [];
              groups[key].push(p);
            });

            const preferred = ['Installations', 'Maintenance', 'Trainings', 'Consulting', 'Other'];
            const orderedKeys = Array.from(
              new Set([
                ...preferred.filter((k) => groups[k]),
                ...Object.keys(groups).filter((k) => !preferred.includes(k)),
              ])
            );

            return (
              <div className="flex flex-col gap-14">
                {orderedKeys.map((key) => {
                  const typeSlug = key.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
                  return (
                    <section
                      id={`portfolio-type-${typeSlug}`}
                      key={key}
                      className="animate-on-scroll scroll-mt-28"
                    >
                      <div className="flex items-center justify-between mb-6 pb-2 border-b border-stone-300">
                        <div>
                          <h3 className="font-heading font-black text-2xl text-stone-950">{key}</h3>
                          <p className="text-xs sm:text-sm text-stone-600 font-medium">
                            {groups[key].length} {groups[key].length === 1 ? 'project' : 'projects'}
                          </p>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {groups[key].slice(0, visibleCount).map((project: Project, i: number) => (
                          <PortfolioCard
                            key={project.id || i}
                            project={project}
                            i={i}
                            isHomePage={false}
                          />
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            );
          })()
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {allProjects.slice(0, visibleCount).map((project, i) => (
              <PortfolioCard
                key={project.id || i}
                project={project}
                i={i}
                isHomePage={true}
              />
            ))}
          </div>
        )}

        {/* ── Bottom CTA ── */}
        {isHomePage ? (
          <div className="text-center mt-12 mb-4 animate-on-scroll">
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center gap-2 font-bold font-heading px-8 py-3.5 text-xs sm:text-sm tracking-wider uppercase border-2 transition-all duration-200 hover:scale-105 shadow-md hover:shadow-xl bg-white"
              style={{ color: '#6B1724', borderColor: '#6B1724' }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = '#6B1724';
                (e.currentTarget as HTMLElement).style.color = '#fff';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = '#fff';
                (e.currentTarget as HTMLElement).style.color = '#6B1724';
              }}
            >
              Explore Full Portfolio <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          !loading &&
          visibleCount < allProjects.length && (
            <div className="text-center mt-10">
              <button
                onClick={() => setVisibleCount((v) => v + 8)}
                className="font-bold font-heading px-8 py-3.5 transition-all duration-200 text-xs sm:text-sm tracking-wider uppercase border-2 bg-white"
                style={{ color: '#6B1724', borderColor: '#6B1724' }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = '#6B1724';
                  (e.currentTarget as HTMLElement).style.color = '#fff';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = '#fff';
                  (e.currentTarget as HTMLElement).style.color = '#6B1724';
                }}
              >
                Load More Projects
              </button>
            </div>
          )
        )}
      </div>
    </section>
  );
}
