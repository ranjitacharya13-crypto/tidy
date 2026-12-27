import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { LayoutGrid, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { api, getErrorMessage } from '../lib/api';
import type { Category, Service } from '../types';
import { ServiceCard } from '../components/ServiceCard';
import { Button, EmptyState, ErrorState, Skeleton } from '../components/ui';

const sortOptions = [
  { value: 'popular', label: 'Most popular' },
  { value: 'rating', label: 'Top rated' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
];

export function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get('q') ?? '';
  const category = searchParams.get('category') ?? '';
  const popular = searchParams.get('popular') === 'true';
  const sort = searchParams.get('sort') ?? 'popular';

  const [query, setQuery] = useState(q);
  const [categories, setCategories] = useState<Category[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setQuery(q);
  }, [q]);

  useEffect(() => {
    api
      .get<{ categories: Category[] }>('/categories')
      .then((response) => setCategories(response.data.categories))
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (category) params.set('category', category);
    if (popular) params.set('popular', 'true');
    params.set('sort', sort);
    params.set('limit', '60');

    api
      .get<{ services: Service[] }>(`/services?${params.toString()}`)
      .then((response) => {
        if (!active) return;
        setServices(response.data.services);
        setError(null);
      })
      .catch((requestError) => {
        if (active) setError(getErrorMessage(requestError));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [q, category, popular, sort]);

  const activeCategory = categories.find((item) => item.slug === category);

  const heading = useMemo(() => {
    if (q) return `Results for “${q}”`;
    if (activeCategory) return activeCategory.name;
    if (popular) return 'Popular services';
    return 'All services';
  }, [q, activeCategory, popular]);

  const updateParams = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams);
    for (const [key, value] of Object.entries(updates)) {
      if (value === null || value === '') next.delete(key);
      else next.set(key, value);
    }
    setSearchParams(next);
  };

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    updateParams({ q: query.trim() || null });
  };

  const clearFilters = () => {
    setQuery('');
    setSearchParams(new URLSearchParams());
  };

  const hasFilters = Boolean(q || category || popular);

  return (
    <div className="container-page py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">
            Service catalogue
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {heading}
          </h1>
          <p className="mt-1.5 text-sm text-ink-900/55">
            {loading
              ? 'Loading services…'
              : `${services.length} service${services.length === 1 ? '' : 's'} available to book`}
            {activeCategory?.description ? ` · ${activeCategory.description}` : ''}
          </p>
        </div>
        <Link to="/">
          <Button variant="secondary" size="sm">
            Back to home
          </Button>
        </Link>
      </div>

      <div className="mt-6 flex flex-col gap-3 rounded-3xl border border-ink-900/10 bg-white/70 p-3 backdrop-blur lg:flex-row lg:items-center">
        <form onSubmit={submitSearch} className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-900/40" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search cleaning, pest control, electrician…"
            aria-label="Search services"
            className="h-11 w-full rounded-2xl border border-ink-900/10 bg-white pl-11 pr-10 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                updateParams({ q: null });
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink-900/40 hover:bg-ink-900/5"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </form>

        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="sr-only">
            Sort services
          </label>
          <div className="relative">
            <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-900/40" />
            <select
              id="sort"
              value={sort}
              onChange={(event) => updateParams({ sort: event.target.value })}
              className="h-11 appearance-none rounded-2xl border border-ink-900/10 bg-white pl-9 pr-8 text-xs font-semibold focus:border-brand-500 focus:outline-none"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          {hasFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              Reset
            </Button>
          )}
        </div>
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        <button
          onClick={() => updateParams({ category: null, popular: null })}
          className={`shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
            !category && !popular
              ? 'border-ink-900 bg-ink-900 text-cream'
              : 'border-ink-900/10 bg-white text-ink-800 hover:border-brand-300'
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <LayoutGrid className="h-3.5 w-3.5" /> All
          </span>
        </button>
        <button
          onClick={() => updateParams({ popular: popular ? null : 'true', category: null })}
          className={`shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
            popular
              ? 'border-coral bg-coral text-white'
              : 'border-ink-900/10 bg-white text-ink-800 hover:border-coral/40'
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5" /> Popular
          </span>
        </button>
        <span className="my-auto h-5 w-px shrink-0 bg-ink-900/10" />
        {categories.map((item) => (
          <button
            key={item.slug}
            onClick={() => updateParams({ category: category === item.slug ? null : item.slug, popular: null })}
            className={`shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
              category === item.slug
                ? 'border-ink-900 bg-ink-900 text-cream'
                : 'border-ink-900/10 bg-white text-ink-800 hover:border-brand-300'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <Skeleton key={index} className="h-72" />
            ))}
          </div>
        ) : error ? (
          <ErrorState message={error} onRetry={() => window.location.reload()} />
        ) : services.length === 0 ? (
          <EmptyState
            icon={<Search className="h-5 w-5" />}
            title="No services matched"
            description="Try a different keyword or clear the filters to browse the whole catalogue."
            action={
              <Button variant="secondary" size="sm" onClick={clearFilters}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                category={categories.find((item) => item.slug === service.categorySlug)}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
