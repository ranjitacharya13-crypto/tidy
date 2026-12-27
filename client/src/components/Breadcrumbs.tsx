import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { breadcrumbJsonLd, type BreadcrumbItem } from '../lib/seo';
import { JsonLd } from './JsonLd';

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const { pathname } = useLocation();
  const all: BreadcrumbItem[] = [{ label: 'Home', to: '/' }, ...items];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(all, pathname)} />
      <nav aria-label="Breadcrumb" className="mb-5">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-ink-900/55">
          {all.map((item, index) => (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-1.5">
              {index > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-45" aria-hidden="true" />}
              {item.to && index < all.length - 1 ? (
                <Link to={item.to} className="transition hover:text-brand-700">
                  {item.label}
                </Link>
              ) : (
                <span className="text-ink-900/80" aria-current="page">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
