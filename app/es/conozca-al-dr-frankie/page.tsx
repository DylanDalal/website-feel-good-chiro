import { Photo } from '@/components/photo';
import { ArrowUpRight } from 'lucide-react';
import { BookButton, VisitCTA } from '@/components/site-shell';
import { languageAlternates } from '@/lib/i18n';
import { ogImage } from '@/lib/seo';
import { person } from '@/app/about-us/page';
export const metadata = {
  title: 'Dr. Frankie Amarillas, Quiropráctico',
  description:
    'Conozca al Dr. Frankie Amarillas, quiropráctico en Tampa que habla español. Graduado de Palmer College, certificado en deporte y acupuntura.',
  alternates: {
    canonical: '/es/conozca-al-dr-frankie/',
    languages: languageAlternates('/es/conozca-al-dr-frankie'),
  },
  openGraph: {
    title: 'Dr. Frankie Amarillas | Feel Good Chiropractic Tampa',
    description:
      'Quiropráctico en Tampa que habla español. Conozca su formación y su manera de atender.',
    url: '/es/conozca-al-dr-frankie/',
    locale: 'es_US',
    images: [ogImage],
  },
};
export default function AboutEs() {
  return (
    <main id="main" lang="es">
      <section className="about-hero">
        <div className="container about-grid">
          <div>
            <h1>
              <span className="eyebrow">
                Conozca al Dr. Frankie Amarillas
              </span>{' '}
              Fácil de tratar.
              <br />
              Aquí para ayudar.
            </h1>
            <p className="page-lede">
              Un quiropráctico que le atiende en español, se toma en serio su
              cuidado y quiere saber qué significa para usted sentirse bien.
            </p>
            <BookButton>Reservar una cita</BookButton>
          </div>
          <figure className="real-portrait">
            <Photo
              src="/images/dr-frankie-headshot.jpg"
              alt="Dr. Frankie Amarillas, doctor en quiropráctica"
              width={235}
              height={313}
            />
            <figcaption>
              Dr. Frankie Amarillas
              <br />
              <span>DC · FIANM · CCSP · CAc</span>
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="section">
        <div className="container bio-grid">
          <div>
            <p className="eyebrow">
              Sentirse bien empieza por sentirse escuchado
            </p>
            <h2>
              Su cita es
              <br />
              una conversación.
            </h2>
          </div>
          <div className="prose">
            <p>
              El Dr. Frankie habla español con fluidez. Puede contarle sus
              síntomas, hacerle preguntas y conversar su cuidado directamente
              con él, sin intérprete.
            </p>
            <p>
              Usted debe poder hacer la pregunta, explicar lo que le preocupa y
              decir qué quiere volver a hacer. El Dr. Frankie trata a cada
              paciente como parte del proceso, con un cuidado pensado para sus
              necesidades y sus metas.
            </p>
            <p>
              Su experiencia incluye trabajo como asistente de fisioterapia en
              neurología y ortopedia. Hoy lleva esa experiencia al cuidado
              quiropráctico, el entrenamiento funcional y la rehabilitación en
              Feel Good Chiropractic.
            </p>
            <p>
              No hay contratos a largo plazo. El siguiente paso empieza con un
              examen y una conversación sobre sus opciones, con tiempo para
              entender la recomendación.
            </p>
          </div>
        </div>
      </section>
      <section className="credentials-section section">
        <div className="container">
          <p className="eyebrow">La formación detrás del cuidado</p>
          <h2>Un poco más sobre el Dr. Frankie.</h2>
          <div className="credential-grid">
            <div>
              <span>01</span>
              <h3>Doctor en Quiropráctica</h3>
              <p>
                Palmer College of Chiropractic
                <br />
                Davenport, Iowa
              </p>
            </div>
            <div>
              <span>02</span>
              <h3>FIANM</h3>
              <p>
                Certificación en ortopedia quiropráctica, la parte no quirúrgica
                del cuidado ortopédico. Miembro (Fellow) de la International
                Academy of Neuromusculoskeletal Medicine.
              </p>
            </div>
            <div>
              <span>03</span>
              <h3>CCSP</h3>
              <p>Practicante Quiropráctico Deportivo Certificado</p>
            </div>
            <div>
              <span>04</span>
              <h3>CAc</h3>
              <p>Acupunturista Certificado</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container bio-grid">
          <div>
            <p className="eyebrow">Tampa es su casa</p>
            <h2>
              Más vida
              <br />
              fuera de la oficina.
            </h2>
          </div>
          <div className="prose">
            <p>
              Al Dr. Frankie le gustan el ejercicio, el sol de Florida y la vida
              al aire libre. Fuera de la oficina, disfruta de los mercados, los
              restaurantes y los festivales de Tampa con su familia y sus
              perros.
            </p>
            <a className="text-link" href="/es/nuevos-pacientes/">
              Qué esperar en su primera visita <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>
      <VisitCTA lang="es" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
    </main>
  );
}
