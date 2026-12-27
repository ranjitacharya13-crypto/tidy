import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CalendarDays, Clock3 } from 'lucide-react';
import { BLOG_POSTS } from '../data/seo-content';
import { serviceBySlug } from '../data/catalog';
import { articleJsonLd } from '../lib/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { JsonLd } from '../components/JsonLd';
import { SectionHeading } from '../components/ui';

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function BlogPostPage() {
  const { slug = '' } = useParams();
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    return (
      <div className="container-page py-16 text-center">
        <h1 className="font-display text-3xl font-semibold text-ink-900">Article not found</h1>
        <p className="mt-3 text-sm text-ink-900/60">Browse the Tidy blog for available guides.</p>
        <Link
          to="/blog"
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-ink-900 px-6 text-sm font-semibold text-cream"
        >
          Back to blog <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const relatedPosts = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(0, 3);
  const relatedServices = post.relatedServices
    .map((serviceSlug) => serviceBySlug(serviceSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <article className="container-page py-6">
      <JsonLd
        data={articleJsonLd({
          headline: post.title,
          description: post.excerpt,
          path: `/blog/${post.slug}`,
          image: post.image,
          datePublished: post.datePublished,
          dateModified: post.dateModified,
        })}
      />
      <Breadcrumbs items={[{ label: 'Blog', to: '/blog' }, { label: post.title }]} />

      <header className="max-w-3xl">
        <span className="chip border-brand-200/80 bg-white/70 text-brand-800">Home care guide</span>
        <h1 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-900/70">{post.excerpt}</p>
        <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium text-ink-900/55">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4 text-brand-700" /> Published {formatDate(post.datePublished)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock3 className="h-4 w-4 text-brand-700" /> Updated {formatDate(post.dateModified)}
          </span>
          <span>Tidy Editorial</span>
        </div>
      </header>

      <img
        src={post.image}
        alt={post.title}
        width={1200}
        height={800}
        fetchPriority="high"
        className="mt-8 aspect-[16/9] w-full rounded-[1.75rem] border border-white/70 object-cover shadow-card"
      />

      <div className="mx-auto mt-10 max-w-3xl space-y-8">
        {post.sections.map((section) => (
          <section key={section.heading} aria-labelledby={section.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}>
            <h2
              id={section.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}
              className="font-display text-2xl font-semibold text-ink-900"
            >
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-sm leading-relaxed text-ink-900/75">
                {paragraph}
              </p>
            ))}
            {section.bullets && (
              <ul className="mt-4 space-y-2 rounded-2xl border border-ink-900/10 bg-white/70 p-5">
                {section.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-sm text-ink-900/75">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" aria-hidden="true" />
                    {bullet}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {relatedServices.length > 0 && (
          <section className="rounded-2xl border border-brand-200 bg-brand-50/70 p-6" aria-labelledby="article-services-heading">
            <h2 id="article-services-heading" className="font-display text-xl font-semibold text-ink-900">
              Matching Tidy services
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {relatedServices.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-brand-800 shadow-sm transition hover:bg-brand-100"
                >
                  {service.name} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      <section className="mt-16" aria-labelledby="more-guides-heading">
        <SectionHeading
          id="more-guides-heading"
          eyebrow="Keep reading"
          title="More home care guides"
          action={
            <Link to="/blog" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
              All guides <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="grid gap-4 md:grid-cols-3">
          {relatedPosts.map((item) => (
            <Link
              key={item.slug}
              to={`/blog/${item.slug}`}
              className="rounded-2xl border border-ink-900/10 bg-white/75 p-5 transition hover:border-brand-300"
            >
              <h3 className="font-display text-base font-semibold leading-snug text-ink-900">{item.title}</h3>
              <p className="mt-2 line-clamp-2 text-xs text-ink-900/60">{item.excerpt}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-700">
                Read guide <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-[2rem] bg-ink-950 p-8 text-cream sm:p-12" aria-labelledby="post-cta-heading">
        <h2 id="post-cta-heading" className="font-display text-3xl font-semibold">
          A Better Home Starts With Tidy.
        </h2>
        <p className="mt-2 max-w-xl text-sm text-cream/60">
          Compare inclusions and demo package pricing, then book a two-hour slot that fits your schedule.
        </p>
        <Link
          to="/services"
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-brand-500 px-6 text-sm font-semibold text-ink-950 transition hover:bg-brand-400"
        >
          Book Your Service <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </article>
  );
}
