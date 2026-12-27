import { SectionHeading } from './ui';
import { JsonLd } from './JsonLd';
import { faqJsonLd } from '../lib/seo';
import type { Faq } from '../data/seo-content';

export function FaqSection({
  faqs,
  title = 'Frequently asked questions',
  eyebrow = 'Good to know',
  className = '',
  contained = true,
}: {
  faqs: Faq[];
  title?: string;
  eyebrow?: string;
  className?: string;
  contained?: boolean;
}) {
  return (
    <section className={`${contained ? 'container-page ' : ''}${className}`.trim()}>
      <JsonLd data={faqJsonLd(faqs)} />
      <SectionHeading eyebrow={eyebrow} title={title} />
      <div className="grid gap-3 md:grid-cols-2">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-2xl border border-ink-900/10 bg-white/75 p-5 shadow-soft"
          >
            <summary className="cursor-pointer list-none font-semibold text-ink-900 marker:hidden">
              <span className="flex items-start justify-between gap-3">
                <span>{faq.question}</span>
                <span className="text-brand-700 transition group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-ink-900/65">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
