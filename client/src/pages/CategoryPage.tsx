import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Clock3, Sparkles, Star } from 'lucide-react';
import { api, getErrorMessage } from '../lib/api';
import type { Category, Service } from '../types';
import { accentFor } from '../lib/theme';
import { formatCurrency } from '../lib/format';
import { CategoryIcon } from '../components/CategoryIcon';
import { ServiceCard } from '../components/ServiceCard';
import { Button, ErrorState, Skeleton } from '../components/ui';

export function CategoryPage() {
  const { slug = '' } = useParams();
  const navigate = useNavigate();
  const [category, setCategory] = useState<Category | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .get<{ category: Category; services: Service[] }>(`/categories/${slug}`)
      .then((response) => {
        if (!active) return;
        setCategory(response.data.category);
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
  }, [slug]);

  if (loading) {
    return (
      <div className="container-page py-10">
        <Skeleton className="h-48" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <Skeleton key={index} className="h-72" />
          ))}
        </div>
      </div>
    );
  }

  if (error || !category) {
    return (
      <div className="container-page py-16">
        <ErrorState message={error ?? 'Category not found'} />
        <div className="mt-4 text-center">
          <Button variant="secondary" onClick={() => navigate('/services')}>
            Browse all services
          </Button>
        </div>
      </div>
    );
  }

  const accent = accentFor(category.accent);

  return (
    <div className="container-page py-8">
      <nav className="flex items-center gap-1.5 text-xs font-medium text-ink-900/50">
        <Link to="/" className="hover:text-ink-900">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link to="/services" className="hover:text-ink-900">
          Services
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-ink-900">{category.name}</span>
      </nav>

      <div
        className={`mt-4 overflow-hidden rounded-[2rem] border border-ink-900/10 bg-gradient-to-br ${accent.gradient} p-6 sm:p-10`}
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${accent.soft}`}>
              <Sparkles className="h-3.5 w-3.5" /> {category.tagline}
            </span>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
              {category.name}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-900/65">
              {category.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="chip">
                <Clock3 className="h-3.5 w-3.5" /> {services.length} services
              </span>
              <span className="chip">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> Demo ratings
              </span>
              <span className="chip">From {formatCurrency(category.startingPrice)}</span>
            </div>
          </div>
          <span className={`hidden h-32 w-32 place-items-center rounded-[2rem] bg-white/60 sm:grid ${accent.text}`}>
            <CategoryIcon name={category.icon} className="h-16 w-16" />
          </span>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <h2 className="font-display text-2xl font-semibold">Book a service</h2>
        <Link
          to="/services"
          className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
        >
          <ArrowLeft className="h-4 w-4" /> All services
        </Link>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {services.map((service, index) => (
          <ServiceCard key={service.id} service={service} category={category} index={index} />
        ))}
      </div>
    </div>
  );
}
