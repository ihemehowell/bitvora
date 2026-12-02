import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import {
  projects,
  portfolioFilters,
  featuredProduct,
  whatsappLink,
} from '@/Data/Data';
import { ProjectGrid } from '@/components/ProjectGrid';
import { ProjectFilters } from '@/components/ProjectFilters';

const SITE = 'https://www.bitvoratech.com';

export const metadata: Metadata = {
  title: 'Our Portfolio | Websites & Apps Built by Bitvoratech',
  description:
    'Client websites and apps built by Bitvoratech in Nigeria, plus concept builds and demos that show how we work.',
  // Filtered URLs (?category=...) all point back to the main page for search engines.
  alternates: { canonical: '/projects' },
  openGraph: {
    type: 'website',
    url: `${SITE}/projects`,
    siteName: 'Bitvoratech',
    title: 'Our Portfolio | Bitvoratech',
    description:
      'Client websites and apps built by Bitvoratech in Nigeria, plus concept builds and demos.',
    images: [{ url: '/og-projects.png', width: 1200, height: 630, alt: 'Bitvoratech portfolio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Portfolio | Bitvoratech',
    description: 'Client websites and apps built by Bitvoratech in Nigeria.',
    images: ['/og-projects.png'],
  },
};

type SearchParams = { category?: string; q?: string };

const imageUrl = (image: unknown) => {
  const src = typeof image === 'string' ? image : (image as { src?: string })?.src ?? '';
  return src.startsWith('http') ? src : src ? `${SITE}${src}` : undefined;
};

export default async function Page({
  searchParams,
}: {
  // Next 15+: searchParams is a Promise. On Next 14, remove the Promise<> and the await.
  searchParams: Promise<SearchParams>;
}) {
  const { category: rawCategory, q: rawQuery } = await searchParams;

  const category = rawCategory && portfolioFilters.includes(rawCategory) ? rawCategory : 'All';
  const query = (rawQuery ?? '').trim().slice(0, 80);
  const needle = query.toLowerCase();

  const filtered = projects.filter((p) => {
    const matchCat = category === 'All' || p.category === category;
    const matchQuery =
      !needle ||
      p.title.toLowerCase().includes(needle) ||
      p.category.toLowerCase().includes(needle);
    return matchCat && matchQuery;
  });

  const clientProjects = filtered.filter((p) => p.kind === 'client');
  const conceptProjects = filtered.filter((p) => p.kind === 'concept');
  const isFiltering = category !== 'All' || query !== '';

  // Structured data always describes the full portfolio, not the filtered view.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Bitvoratech portfolio',
    itemListElement: projects.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'CreativeWork',
        name: p.title,
        url: p.href,
        genre: p.category,
        image: imageUrl(p.image),
        creator: { '@type': 'Organization', name: 'Bitvoratech', url: SITE },
      },
    })),
  };

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        // "<" is escaped so project text can never close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      {/* Hero */}
      <section className="pt-16 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent pointer-events-none" />
        <div className="dotted-grid absolute inset-0 pointer-events-none opacity-40" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl flex flex-col items-start gap-6">
            <span className="text-primary text-sm font-medium mono mb-3 block tracking-widest uppercase">
              Our Portfolio
            </span>
            <h1 className="text-5xl md:text-[72px] font-bold text-foreground mb-4 leading-none">
              Our <span className="text-primary">work</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl">
              Selected client work, plus concepts and experiments we build to sharpen our craft.
            </p>
          </div>
        </div>
      </section>

      {/* Search + filters (client component, state lives in the URL) */}
      <section className="pb-10">
        <div className="container mx-auto px-6">
          <Suspense fallback={<div className="h-28" aria-hidden />}>
            <ProjectFilters filters={portfolioFilters} />
          </Suspense>

          {isFiltering && (
            <p className="text-sm text-muted-foreground mt-4" aria-live="polite">
              {filtered.length} project{filtered.length !== 1 ? 's' : ''}
              {query && (
                <span>
                  {' '}matching <strong>{query}</strong>
                </span>
              )}
            </p>
          )}
        </div>
      </section>

      {/* Client work */}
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

      {/* Our product: hidden while searching or filtering so it doesn't crowd results */}
      {!isFiltering && (
        <section id="product" className="py-10 border-t border-border">
          <div className="container mx-auto px-6">
            <div className="rounded-3xl border border-border bg-card relative overflow-hidden p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent pointer-events-none" />
              <div className="relative max-w-xl">
                <p className="text-sm font-medium text-primary mb-2">{featuredProduct.label}</p>
                <h2 className="text-3xl font-bold text-foreground mb-3">{featuredProduct.name}</h2>
                <p className="text-muted-foreground">{featuredProduct.description}</p>
              </div>
              <div className="relative shrink-0">
                <p className="text-sm text-muted-foreground mb-3">Demo stores</p>
                <ul className="flex flex-col gap-2">
                  {featuredProduct.demoStores.map((store) => (
                    <li key={store.href}>
                      <a
                        href={store.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-6 px-5 py-3 rounded-xl border border-border hover:border-primary/40 text-foreground transition-colors"
                      >
                        <span>
                          <span className="font-medium">{store.name}</span>
                          <span className="text-muted-foreground text-sm"> · {store.niche}</span>
                        </span>
                        <ExternalLink size={14} aria-hidden />
                      </a>
                    </li>
                  ))}
                </ul>
                <a
                  href={featuredProduct.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 text-sm text-primary hover:underline"
                >
                  Learn about Bitvora Stores
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Concepts and demos */}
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

      {/* Empty state */}
      {filtered.length === 0 && (
        <section className="py-10 border-t border-border">
          <div className="container mx-auto px-6 py-20 text-center">
            <p className="text-muted-foreground mb-5">
              No projects match {query ? <>“{query}”</> : 'these filters'}
              {category !== 'All' && <> in {category}</>}.
            </p>
            <Link
              href="/projects"
              className="inline-flex items-center px-5 py-2.5 rounded-xl border border-border text-foreground hover:border-primary/40 transition-colors"
            >
              Clear filters
            </Link>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="rounded-3xl border border-border bg-card relative overflow-hidden p-10 md:p-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent pointer-events-none" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                Like what you see?
              </h2>
              <p className="text-muted-foreground max-w-md">
                Let&apos;s build something you&apos;re proud of. Tell us about your project and we&apos;ll
                take it from there.
              </p>
            </div>
            <div className="relative flex flex-wrap gap-3 shrink-0">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary hover:opacity-90 text-primary-foreground font-semibold rounded-xl transition-opacity"
              >
                Get a quote <ArrowRight size={16} aria-hidden />
              </Link>
              <a
                href={whatsappLink('Hi Bitvoratech, I saw your portfolio and I would like to discuss a project.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-border hover:border-primary/40 text-foreground rounded-xl transition-colors"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}