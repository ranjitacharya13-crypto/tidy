import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { BLOG_POSTS } from '../data/seo-content';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionHeading } from '../components/ui';

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function BlogPage() {
  return (
    <div className="container-page py-6">
      <Breadcrumbs items={[{ label: 'Blog' }]} />

      <span className="chip border-brand-200/80 bg-white/70 text-brand-800">Home care guides</span>
      <h1 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
        The Tidy Blog
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-900/70">
        Practical checklists, maintenance guidance and preparation tips to help you look after your
        home. Every guide links to the Tidy services that match the task.
      </p>

      <section className="mt-12" aria-label="Articles">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-white/70 bg-white/75 shadow-card transition hover:-translate-y-1 hover:shadow-lift"
            >
              <img
                src={post.image}
                alt={post.title}
                width={1200}
                height={800}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-5">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-brand-700">
                  <CalendarDays className="h-3.5 w-3.5" /> {formatDate(post.datePublished)}
                </p>
                <h2 className="mt-2 font-display text-lg font-semibold leading-snug text-ink-900">
                  <Link to={`/blog/${post.slug}`} className="hover:text-brand-800">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-ink-900/60">{post.excerpt}</p>
                <Link
                  to={`/blog/${post.slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-700"
                >
                  Read article <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-[2rem] border border-brand-200 bg-brand-50 p-8 sm:p-12" aria-labelledby="blog-cta-heading">
        <SectionHeading
          id="blog-cta-heading"
          eyebrow="Ready to get started?"
          title="Put the checklist into action."
          description="Browse Tidy’s service pages for inclusions, exclusions, demo package pricing and available slots."
          action={
            <Link
              to="/services"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-500 px-6 text-sm font-semibold text-ink-950 transition hover:bg-brand-400"
            >
              Explore services <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
      </section>
    </div>
  );
}
