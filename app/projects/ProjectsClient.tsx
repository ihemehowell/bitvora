'use client';

import { useEffect, useState, useMemo } from 'react';
import { PortfolioCard } from '@/components/PortfolioCard';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Search, X, ArrowRight } from 'lucide-react';
import { projects, portfolioFilters } from '@/Data/Data';

type Project = (typeof projects)[number];

// Client work should live on the client's own domain, not a platform subdomain.
const PLATFORM_HOST = /\.(vercel\.app|onrender\.com|netlify\.app|pages\.dev)$/i;
function ProjectGrid({
  items,
  concept = false,
}: {
  items: Project[];
  concept?: boolean;
}) {
  return (
    <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <AnimatePresence mode="popLayout">
        {items.map((project, index) => (
          <motion.div
            key={project.id}
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ delay: index * 0.06 }}
            className="relative"
          >
            <Link
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title}${concept ? ' (concept)' : ''} (opens in a new tab)`}
            >
              <PortfolioCard {...project} index={index} />
            </Link>
            {concept && (
              <span className="absolute top-3 left-3 z-10 rounded-full border border-border bg-card/90 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
                Concept
              </span>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}

export default function ProjectsClient() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return projects.filter(p => {
      const matchCat = activeFilter === 'All' || p.category === activeFilter;
      const q = query.toLowerCase();
      const matchQuery = !q ||
          p.title?.toLowerCase().includes(q) ||
          p.category?.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [activeFilter, query]);

const clientProjects = useMemo(() => filtered.filter(p => p.kind === 'client'), [filtered]);
  const conceptProjects = useMemo(() => filtered.filter(p => p.kind === 'concept'), [filtered]);

  useEffect(() => {
    if (process.env.NODE_ENV === 'production') return;
    projects.filter(p => p.kind === 'client').forEach(p => {
      try {
        if (PLATFORM_HOST.test(new URL(p.href).hostname)) {
          console.warn(
            `[portfolio] "${p.title}" is tagged as client work but links to ${p.href}. ` +
              `Point it at the client's own domain or tag it as a concept.`
          );
        }
      } catch {
        /* relative or invalid href: ignore */
      }
    });
  }, []);

  return (
      <div className="min-h-screen">

        {/* ── Hero ── */}
        <section className="pt-16 pb-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-transparent to-transparent pointer-events-none" />
          <div className="dotted-grid absolute inset-0 pointer-events-none opacity-40" />
          <div className="container mx-auto px-6 relative z-10">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-3xl flex flex-col items-start justify-between gap-6"
            >
                        <span className="text-primary text-sm font-medium mono mb-3 block tracking-widest uppercase">
                            Our Portfolio
                        </span>
              <h1 className="text-5xl md:text-[72px] font-bold text-foreground mb-4 leading-none">
                Our <span className="text-primary">work</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl justify-end">
                Selected client work, plus concepts and experiments we build to sharpen our craft.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── Search + Filter ── */}
        <section className="pb-10">
          <div className="container mx-auto px-6">

            {/* Search */}
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="relative mb-5 max-w-md"
            >

              <input
                  type="search"
                  aria-label="Search projects"
                  placeholder="Search projects..."
                  value={query}
                  onChange={e => { setQuery(e.target.value); }}
                  className="w-full h-11 py-2 pl-10 pr-10 rounded-xl border border-border bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
              <Search aria-hidden className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              {query && (
                  <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => setQuery('')}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X size={14} />
                  </button>
              )}
            </motion.div>

            {/* Filter pills */}
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="flex flex-wrap gap-2 mx-auto max-w-max"
            >
              {portfolioFilters.map(filter => (
                  <button
                      key={filter}
                      type="button"
                      onClick={() => setActiveFilter(filter)}
                      aria-pressed={activeFilter === filter}
                      className={`px-4 py-1.5 rounded-full text-sm transition-colors duration-200 ${
                          activeFilter === filter
                              ? 'bg-primary text-primary-foreground font-medium'
                              : 'border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
                      }`}
                  >
                    {filter}
                  </button>
              ))}
            </motion.div>

            {/* Results count */}
            {(query || activeFilter !== 'All') && (
                <p className="text-sm text-muted-foreground mt-4" aria-live="polite">
                  {filtered.length} project{filtered.length !== 1 ? 's' : ''}
                  {query && <span> matching <strong>{query}</strong></span>}
                </p>
            )}
          </div>
        </section>

        {/* ── Client work ── */}
        {clientProjects.length > 0 && (
          <section id="client-work" className="py-10 border-t border-border">
            <div className="container mx-auto px-6">
              <div className="mb-8 max-w-2xl">
                <h2 className="text-3xl font-bold text-foreground mb-2">Client work</h2>
                <p className="text-muted-foreground">
                  Live sites we built for clients, shown with their permission.
                </p>
              </div>
              <ProjectGrid items={clientProjects} />
            </div>
          </section>
        )}

        {/* ── Concepts and demos ── */}
        {conceptProjects.length > 0 && (
          <section id="concepts" className="py-10 border-t border-border">
            <div className="container mx-auto px-6">
              <div className="mb-8 max-w-2xl">
                <h2 className="text-3xl font-bold text-foreground mb-2">Concepts and demos</h2>
                <p className="text-muted-foreground">
                  Practice builds, templates and experiments. These are not client projects.
                </p>
              </div>
              <ProjectGrid items={conceptProjects} concept />
            </div>
          </section>
        )}

        {filtered.length === 0 && (
          <section className="py-10 border-t border-border">
            <div className="container mx-auto px-6 py-20 text-center text-muted-foreground">
              No projects match your search.
            </div>
          </section>
        )}

        {/* ── CTA ── */}
        <section className="py-16 border-t border-border">
          <div className="container mx-auto px-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-3xl border border-border bg-card relative overflow-hidden p-10 md:p-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8"
            >
              <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-transparent to-transparent pointer-events-none" />
              <div className="relative">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                  Like what you see?
                </h2>
                <p className="text-muted-foreground max-w-md">
                  Let&apos;s build something you&apos;re proud of. Tell us about your project and we&apos;ll take it from there.
                </p>
              </div>
              <div className="relative flex flex-wrap gap-3 shrink-0">
                <Link href="/quote" className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary hover:opacity-90 text-primary-foreground font-semibold rounded-xl transition-all duration-300">
                  Get a quote <ArrowRight size={16} />
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 border border-border hover:border-primary/40 text-foreground rounded-xl transition-all duration-300">
                  Contact us
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

      </div>
  );
}