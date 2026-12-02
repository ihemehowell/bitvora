'use client';

import { useEffect, useRef, useState, useTransition } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Search, X } from 'lucide-react';

export function ProjectFilters({ filters }: { filters: string[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const urlQuery = params.get('q') ?? '';
  const activeFilter = params.get('category') ?? 'All';

  // Local state keeps typing instant; the URL updates after a short pause.
  const [query, setQuery] = useState(urlQuery);
  const lastPushed = useRef(urlQuery);

  // Follow the URL when it changes from outside (back button, "Clear filters" link).
  useEffect(() => {
    if (urlQuery !== lastPushed.current) {
      lastPushed.current = urlQuery;
      setQuery(urlQuery);
    }
  }, [urlQuery]);

  const update = (next: { q?: string; category?: string }) => {
    const sp = new URLSearchParams(params.toString());
    const q = next.q ?? sp.get('q') ?? '';
    const category = next.category ?? sp.get('category') ?? 'All';
    q ? sp.set('q', q) : sp.delete('q');
    category !== 'All' ? sp.set('category', category) : sp.delete('category');
    const qs = sp.toString();
    startTransition(() => {
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    });
  };

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed === lastPushed.current) return;
    const t = setTimeout(() => {
      lastPushed.current = trimmed;
      update({ q: trimmed });
    }, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  return (
    <div aria-busy={isPending}>
      <div className="relative mb-5 max-w-md">
        <input
          type="search"
          aria-label="Search projects"
          placeholder="Search projects..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full h-11 py-2 pl-10 pr-10 rounded-xl border border-border bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
        />
        <Search
          aria-hidden
          className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery('');
              lastPushed.current = '';
              update({ q: '' });
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X size={14} />
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => update({ category: filter })}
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
      </div>
    </div>
  );
}
