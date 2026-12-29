import { ArrowUpRight, MapPin } from 'lucide-react';
import { site } from '@/lib/site';
import { Brand, SiteNav, HeaderActions } from '@/components/site-nav';
export { Footer } from '@/components/site-footer';

export function BookButton({
  children = 'Book an appointment',
}: {
  children?: React.ReactNode;
}) {
  return (
    <a className="button" href={site.booking} target="_blank" rel="noreferrer">
      {children}
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <Brand />
      <SiteNav />
      <HeaderActions />
    </header>
  );
}

const ctaCopy = {
  en: {
    eyebrow: 'Ready when you are',
    lineOne: 'More comfortable days.',
    lineTwo: 'More of what you love.',
    text: 'Let’s talk about getting you there.',
    book: 'Book an appointment',
  },
  es: {
    eyebrow: 'Cuando usted esté listo',
    lineOne: 'Días más cómodos.',
    lineTwo: 'Más de lo que le gusta.',
    text: 'Hablemos de cómo llegar ahí.',
    book: 'Reservar una cita',
  },
};
export function VisitCTA({ lang = 'en' }: { lang?: 'en' | 'es' }) {
  const copy = ctaCopy[lang];
  return (
    <section className="visit-cta" id="visit">
      <div className="container cta-inner">
        <div>
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2>
            {copy.lineOne}
            <br />
            {copy.lineTwo}
          </h2>
          <p>{copy.text}</p>
        </div>
        <div className="cta-actions">
          <BookButton>{copy.book}</BookButton>
          <a className="phone-link" href={site.tel}>
            {site.phone} <ArrowUpRight size={22} />
          </a>
          <a
            className="small address-link"
            href={site.directions}
            target="_blank"
            rel="noreferrer"
          >
            <MapPin size={16} /> Ehrlich Road · Tampa, FL
          </a>
        </div>
      </div>
    </section>
  );
}

export function FAQ({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  return (
    <div className="faq-list">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: items.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: { '@type': 'Answer', text: item.answer },
            })),
          }),
        }}
      />
      {items.map((item) => (
        <details key={item.question}>
          <summary>
            {item.question}
            <span aria-hidden="true">+</span>
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
