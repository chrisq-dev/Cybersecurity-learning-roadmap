import Link from 'next/link';
import { FaArrowRight, FaGithub, FaLinkedinIn } from 'react-icons/fa';
import Reveal from '../../components/Reveal';
import CountUp from '../../components/CountUp';
import { getContentStructure } from '../../lib/markdown';
import { AREAS } from '../../lib/areas';
import { ROADMAP_STEPS } from '../../lib/roadmap';

const BASE_URL = 'https://cbsdev.lat';
const GITHUB_PROFILE = 'https://github.com/chrisq-dev';
const LINKEDIN_PROFILE = 'https://www.linkedin.com/in/chrisqdev/';
const REPO_URL = 'https://github.com/chrisq-dev/Cybersecurity-learning-roadmap';
const SOCIAL_IMAGE = '/og-mapa-ciberseguridad.png';
const META_TITLE = 'Acerca de Christian Quiñones';
const META_DESCRIPTION =
  'Hola, soy Christian Quiñones, desarrollador backend y estudiante de ciberseguridad. Conoce por qué existe cbsdev.lat y cómo está armado este mapa abierto en español.';

export const metadata = {
  title: META_TITLE,
  description: META_DESCRIPTION,
  alternates: { canonical: `${BASE_URL}/acerca-de` },
  openGraph: {
    title: `${META_TITLE} | cbsdev.lat`,
    description: META_DESCRIPTION,
    url: `${BASE_URL}/acerca-de`,
    siteName: 'cbsdev.lat',
    locale: 'es_MX',
    type: 'website',
    images: [
      {
        url: SOCIAL_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Christian Quiñones — cbsdev.lat',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${META_TITLE} | cbsdev.lat`,
    description: META_DESCRIPTION,
    images: [SOCIAL_IMAGE],
  },
};

export default function AboutPage() {
  const structure = getContentStructure();
  const totalPages = structure.reduce((acc, category) => acc + category.pages.length, 0);
  const areaCount = AREAS.length;
  const stepCount = ROADMAP_STEPS.length;

  const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: META_TITLE,
    description: META_DESCRIPTION,
    url: `${BASE_URL}/acerca-de`,
    inLanguage: 'es',
    mainEntity: {
      '@type': 'Person',
      name: 'Christian Quiñones',
      jobTitle: 'Desarrollador backend',
      description: 'Desarrollador backend y estudiante de ciberseguridad, creador de cbsdev.lat.',
      url: `${BASE_URL}/acerca-de`,
      sameAs: [GITHUB_PROFILE, LINKEDIN_PROFILE],
    },
  };

  const methodCards = [
    {
      title: 'Explicaciones claras',
      body: (
        <>
          Cada guía explica por qué importa un tema, cómo se relaciona con lo que ya sabes y qué
          conviene estudiar después. La prioridad es que se entienda.
        </>
      ),
    },
    {
      title: 'Con contexto editorial',
      body: (
        <>
          Cada página muestra nivel, tipo de contenido, fecha de revisión y fuentes oficiales para
          que sepas qué esperar y puedas verificar lo que lees.
        </>
      ),
    },
    {
      title: 'Organizado por áreas y rutas',
      body: (
        <>
          El mapa se divide en {areaCount} áreas conectadas. Puedes seguir la{' '}
          <Link href="/rutas#ruta-lineal">ruta recomendada de {stepCount} pasos</Link>, una{' '}
          <Link href="/rutas">ruta temática</Link> según tu interés o buscar en el{' '}
          <Link href="/guias">catálogo de {totalPages} guías</Link>.
        </>
      ),
    },
  ];

  const principleCards = [
    {
      title: 'Abierto',
      body: (
        <>
          El código es MIT, el contenido es CC BY-SA 4.0 y todo vive en un{' '}
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
            repositorio público
          </a>
          . Puedes leer, reutilizar, adaptar y compartir con atribución.
        </>
      ),
    },
    {
      title: 'Ético',
      body: (
        <>
          Todo el material es educativo. Cualquier prueba, escaneo o análisis debe hacerse solo en
          sistemas propios, laboratorios locales, plataformas de práctica autorizadas o entornos con
          permiso explícito. No uses estas guías contra terceros.
        </>
      ),
    },
    {
      title: 'En construcción constante',
      body: (
        <>
          El contenido crece y se corrige conforme estudio, practico y recibo aportes. Si algo está
          mal, se contradice o se puede explicar mejor, hay espacio para corregirlo.
        </>
      ),
    },
  ];

  return (
    <div className="about-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />

      <section className="hero about-hero">
        <p className="section-kicker">Acerca de · cbsdev.lat</p>
        <h1 className="serif-title hero-title">
          Hola, soy <em>Christian</em>
        </h1>
        <p className="hero-subtitle">
          Desarrollador backend y estudiante de ciberseguridad. Construyo cbsdev.lat, un mapa
          abierto en español para estudiar sin perderte.
        </p>
        <div className="hero-actions">
          <Link href="/guias" className="cta-btn-primary">
            Explorar las guías <FaArrowRight size={13} aria-hidden="true" />
          </Link>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn-secondary"
          >
            Ver el proyecto en GitHub
          </a>
        </div>
        <div className="home-stats">
          <div className="stat">
            <strong>
              <CountUp value={totalPages} />
            </strong>
            <span>guías</span>
          </div>
          <div className="stat">
            <strong>
              <CountUp value={areaCount} />
            </strong>
            <span>áreas</span>
          </div>
          <div className="stat">
            <strong>100%</strong>
            <span>en español</span>
          </div>
        </div>
      </section>

      <section className="about-section" aria-labelledby="about-bio-title">
        <Reveal className="about-section-head">
          <p className="section-kicker">Sobre mí</p>
          <h2 id="about-bio-title" className="serif-title">
            Aprender en público
          </h2>
        </Reveal>

        <div className="about-bio-grid">
          <Reveal className="about-monogram-card" delay={60}>
            <span className="about-monogram" aria-hidden="true">
              CQ
            </span>
            <p className="about-monogram-caption">
              Christian Quiñones <span aria-hidden="true">·</span> Dev&nbsp;backend{' '}
              <span aria-hidden="true">·</span> Ciberseguridad
            </p>
          </Reveal>

          <Reveal className="about-bio-copy" delay={120}>
            <p>
              Soy Christian Quiñones, desarrollador backend y estudiante enfocado en ciberseguridad.
              Sigo aprendiendo mientras construyo: este proyecto es mi forma de ordenar lo que
              estudio y devolverlo en algo útil para quien va unos pasos detrás.
            </p>
            <p>
              La idea nació de algo que viví al estudiar: me sentía perdido entre fundamentos,
              herramientas, certificaciones, laboratorios y rutas que asumían conocimientos previos.
              Más que acumular enlaces, quise reunir, explicar y ordenar recursos en español para que
              cada tema tenga un porqué, una conexión con el resto y un siguiente paso claro.
            </p>
            <p>
              No pretendo reemplazar documentación oficial, formación profesional ni experiencia
              práctica. Esto es una base para llegar mejor preparado a ellas, y una invitación a
              estudiar con criterio, practicar solo en entornos autorizados y cuestionar lo que leas,
              incluido lo que escribo aquí.
            </p>

            <blockquote className="about-quote">
              <p>
                “No es un mapa cerrado que promete enseñarte todo. La ciberseguridad es infinita;
                esto es una brújula para no perderte.”
              </p>
            </blockquote>

            <div className="about-profile-links">
              <a
                href={GITHUB_PROFILE}
                target="_blank"
                rel="noopener noreferrer"
                className="about-profile-link"
              >
                <FaGithub size={14} aria-hidden="true" />
                Encuéntrame en GitHub <span aria-hidden="true">↗</span>
              </a>
              <a
                href={LINKEDIN_PROFILE}
                target="_blank"
                rel="noopener noreferrer"
                className="about-profile-link"
              >
                <FaLinkedinIn size={14} aria-hidden="true" />
                Conectar en LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="about-section" aria-labelledby="about-method-title">
        <Reveal className="about-section-head">
          <p className="section-kicker">El método</p>
          <h2 id="about-method-title" className="serif-title">
            Cómo está armado el mapa
          </h2>
        </Reveal>

        <div className="about-card-grid">
          {methodCards.map((card, index) => (
            <Reveal key={card.title} className="about-card-reveal" delay={(index % 3) * 80}>
              <article className="book-card about-card">
                <span className="area-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="about-section" aria-labelledby="about-principles-title">
        <Reveal className="about-section-head">
          <p className="section-kicker">Principios</p>
          <h2 id="about-principles-title" className="serif-title">
            Lo que sostiene este proyecto
          </h2>
        </Reveal>

        <div className="about-card-grid">
          {principleCards.map((card, index) => (
            <Reveal key={card.title} className="about-card-reveal" delay={(index % 3) * 80}>
              <article className="book-card about-card">
                <span className="area-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal
        as="section"
        className="about-contribute"
        aria-labelledby="about-contribute-title"
        delay={40}
      >
        <div className="about-contribute-copy">
          <p className="section-kicker">Contribuir</p>
          <h2 id="about-contribute-title">¿Encuentras un error o quieres aportar?</h2>
          <p>
            Las contribuciones son bienvenidas si respetan el enfoque educativo, defensivo y ético
            del proyecto. Antes de enviar cambios, revisa la guía de contribución y el estilo
            editorial; el repositorio ejecuta validaciones automáticas en cada push y pull request.
          </p>
          <div className="about-contribute-actions">
            <a
              href={`${REPO_URL}/issues`}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn-primary"
            >
              Abrir un issue en GitHub <FaArrowRight size={13} aria-hidden="true" />
            </a>
            <a
              href={`${REPO_URL}/blob/main/CONTRIBUTING.md`}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn-secondary"
            >
              Leer guía de contribución
            </a>
          </div>
          <div className="about-contribute-links">
            <a href={`${REPO_URL}/blob/main/LICENSE`} target="_blank" rel="noopener noreferrer">
              Código MIT
            </a>
            <a
              href={`${REPO_URL}/blob/main/LICENSE-CONTENT`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Contenido CC BY-SA 4.0
            </a>
            <a href={`${REPO_URL}/blob/main/SECURITY.md`} target="_blank" rel="noopener noreferrer">
              Seguridad
            </a>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
