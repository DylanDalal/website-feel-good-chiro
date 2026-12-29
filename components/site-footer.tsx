'use client';
import { ArrowUpRight, Phone } from 'lucide-react';
import { Brand, useLocale } from '@/components/site-nav';
import { site } from '@/lib/site';

const copy = {
  en: {
    tagline: 'Good care. More life.',
    home: 'Your neighborhood chiropractor in Tampa',
    homeHref: '/',
    care: 'Find your feel good',
    careLinks: [
      ['Chiropractic care', '/chiropractic-care/'],
      ['Back pain', '/back-pain/'],
      ['Neck pain', '/neck-pain/'],
      ['Sciatica', '/sciatica/'],
      ['Acupuncture', '/acupuncture/'],
      ['Cox decompression', '/cox-spinal-decompression/'],
      ['Sports & rehabilitation', '/sports-chiropractic/'],
      ['Recovery & sauna', '/exercise-recovery/'],
      ['All care', '/care/'],
    ],
    practice: 'Make yourself at home',
    practiceLinks: [
      ['Meet Dr. Frankie', '/about-us/'],
      ['New patients & forms', '/new-patients/'],
      ['Patient reviews', '/reviews/'],
      ['Articles & resources', '/articles/'],
      ['Hours & directions', '/contact/'],
    ],
    vitamins: 'Vitamin orders ↗',
    contact: 'Come say hello',
    other: { label: 'Quiropráctico en Tampa: español', href: '/es/' },
    privacy: 'Privacy',
    signoff: 'Be well. Live well.',
    call: 'Call the office',
    book: 'Book a visit',
  },
  es: {
    tagline: 'Buen cuidado. Más vida.',
    home: 'Su quiropráctico de confianza en Tampa',
    homeHref: '/es/',
    care: 'Nuestro cuidado',
    careLinks: [
      ['Cuidado quiropráctico', '/es/quiropractica/'],
      ['Dolor de espalda', '/es/dolor-de-espalda/'],
      ['Dolor de cuello', '/es/dolor-de-cuello/'],
      ['Ciática', '/es/ciatica/'],
      ['Acupuntura', '/es/acupuntura/'],
      ['Descompresión Cox', '/es/descompresion-cox/'],
      ['Deporte y rehabilitación', '/es/quiropractica-deportiva/'],
      ['Recuperación y sauna', '/es/recuperacion/'],
      ['Todos los servicios', '/es/cuidado/'],
    ],
    practice: 'Está en su casa',
    practiceLinks: [
      ['Conozca al Dr. Frankie', '/es/conozca-al-dr-frankie/'],
      ['Nuevos pacientes y formularios', '/es/nuevos-pacientes/'],
      ['Horario y direcciones', '/es/visitanos/'],
    ],
    vitamins: 'Pedidos de vitaminas ↗',
    contact: 'Venga a saludarnos',
    other: { label: 'Tampa chiropractor: English', href: '/' },
    privacy: 'Privacidad (en inglés)',
    signoff: 'Cuídese. Viva bien.',
    call: 'Llamar a la oficina',
    book: 'Reservar una cita',
  },
};

export function Footer() {
  const { isEs } = useLocale();
  const t = isEs ? copy.es : copy.en;
  return (
    <footer className="site-footer" lang={isEs ? 'es' : 'en'}>
      <div className="footer-grid">
        <div>
          <Brand />
          <p>
            {t.tagline}
            <br />
            <a href={t.homeHref}>{t.home}</a>
          </p>
          <p className="small">
            <a href={t.other.href} hrefLang={isEs ? 'en' : 'es'}>
              {t.other.label}
            </a>
          </p>
        </div>
        <div>
          <h2>{t.care}</h2>
          {t.careLinks.map(([label, href]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </div>
        <div>
          <h2>{t.practice}</h2>
          {t.practiceLinks.map(([label, href]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
          <a
            href="https://www.designsforhealth.com/u/frankieamarillasdc"
            target="_blank"
            rel="noreferrer"
          >
            {t.vitamins}
          </a>
        </div>
        <div>
          <h2>{t.contact}</h2>
          <a href={site.directions} target="_blank" rel="noreferrer">
            {site.address}
            <br />
            {site.city}
          </a>
          <a href={site.tel}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a
            href="https://www.facebook.com/feelgoodchiro/"
            target="_blank"
            rel="noreferrer"
          >
            Facebook ↗
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Feel Good Chiropractic</span>
        <a href="/privacy/">{t.privacy}</a>
        <span>{t.signoff}</span>
      </div>
      <div className="mobile-actions">
        <a href={site.tel}>
          <Phone size={16} /> {t.call}
        </a>
        <a href={site.booking} target="_blank" rel="noreferrer">
          {t.book} <ArrowUpRight size={16} />
        </a>
      </div>
    </footer>
  );
}
