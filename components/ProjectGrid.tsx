import Link from 'next/link';
import { PortfolioCard } from '@/components/PortfolioCard';
import type { Project } from '@/Data/Data';

// Server component: no framer-motion here, so the grid ships as plain HTML.
export function ProjectGrid({
  items,
  concept = false,
}: {
  items: Project[];
  concept?: boolean;
}) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((project, index) => (
        <div key={project.id} className="relative">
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
        </div>
      ))}
    </div>
  );
}
