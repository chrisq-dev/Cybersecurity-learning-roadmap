import { getContentStructure } from '../lib/markdown';
import { AREAS } from '../lib/areas';
import { ROADMAP_STEPS } from '../lib/roadmap';
import Link from 'next/link';
import { FaArrowRight, FaSearch } from 'react-icons/fa';
import Reveal from '../components/Reveal';
import CountUp from '../components/CountUp';

const TOPICS = ['Linux', 'Phishing', 'OWASP', 'Cloud', 'Blue Team', 'Empleabilidad'];

export default function Home() {
  const structure = getContentStructure();
  const totalPages = structure.reduce((acc, category) => acc + category.pages.length, 0);
  const pageBySlug = new Map(
    structure.flatMap((category) =>
      category.pages.map((page) => [page.slug.join('/'), page])
    )
  );

  const exploreAreas = AREAS.map((area) => {
    const links = area.featured
      .map((slug) => {
        const page = pageBySlug.get(slug);
        return page ? [page.title, `/${slug}`] : null;
      })
      .filter(Boolean);

    if (links.length === 0) {
      const fallback = structure.find((category) => area.folders.includes(category.folder));
      if (fallback) {
        fallback.pages.slice(0, 4).forEach((page) => {
          links.push([page.title, `/${page.slug.join('/')}`]);
        });
      }
    }

    return { ...area, links };
  }).filter((area) => area.links.length > 0);

  const tickerItems = [
    `${totalPages} guías`,
    `${AREAS.length} áreas`,
    '100% en español',
    '100% abierto',
    'Sin registro',
    'En construcción constante',
  ];

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Mapa abierto de ciberseguridad en español",
    description: "Colección abierta de explicaciones y recursos de ciberseguridad organizados por área de conocimiento.",
    url: "https://cbsdev.lat",
    inLanguage: "es",
    numberOfItems: totalPages,
    author: {
      "@type": "Person",
      name: "Christian Quiñones",
      url: "https://cbsdev.lat"
    }
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      <section className="hero">
        <p className="section-kicker">Ciberseguridad en español · 100% abierta</p>
        <h1 className="serif-title hero-title">
          Un mapa abierto de <br className="hero-break" />
          <em>ciberseguridad</em> en español
        </h1>

        <p className="hero-subtitle">
          Una colección organizada de explicaciones y recursos para consultar fundamentos,
          conectar conceptos y explorar la ciberseguridad sin perderte.
        </p>

        <form className="home-search" action="/guias" method="get" role="search">
          <FaSearch className="home-search-icon" aria-hidden="true" size={18} />
          <label className="sr-only" htmlFor="home-search-input">
            Buscar una guía de ciberseguridad
          </label>
          <input
            id="home-search-input"
            name="q"
            type="search"
            placeholder="Busca un tema"
            autoComplete="off"
            maxLength={100}
          />
          <button type="submit">Buscar</button>
        </form>

        <div className="topic-chips" aria-label="Búsquedas populares">
          {TOPICS.map((topic) => (
            <Link key={topic} href={`/guias?q=${encodeURIComponent(topic)}`} className="topic-chip">
              {topic}
            </Link>
          ))}
        </div>

        <div className="hero-actions">
          <Link href="/inicio-aqui" className="cta-btn-primary">
            Comenzar desde cero <FaArrowRight size={13} aria-hidden="true" />
          </Link>
          <Link href="/rutas" className="cta-btn-secondary">
            Ver rutas temáticas
          </Link>
        </div>

        <div className="home-stats">
          <div className="stat">
            <strong><CountUp value={totalPages} /></strong>
            <span>guías</span>
          </div>
          <div className="stat">
            <strong><CountUp value={AREAS.length} /></strong>
            <span>áreas</span>
          </div>
          <div className="stat">
            <strong>100%</strong>
            <span>en español</span>
          </div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((groupIndex) => (
            <div className="ticker-group" key={groupIndex}>
              {[...tickerItems, ...tickerItems].map((item, index) => (
                <span className="ticker-item" key={`${groupIndex}-${index}`}>
                  {item}
                  <span className="ticker-dot" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="home-roadmap" aria-labelledby="home-roadmap-title">
        <Reveal className="home-roadmap-heading">
          <div>
            <p className="section-kicker">Secuencia sugerida</p>
            <h2 id="home-roadmap-title">Ruta de estudio recomendada</h2>
          </div>
          <Link href="/rutas#ruta-lineal">Ver la ruta completa →</Link>
        </Reveal>
        <div className="roadmap-strip">
          {ROADMAP_STEPS.slice(0, 4).map((step, index) => (
            <Reveal key={step.num} className="roadmap-reveal" delay={index * 70}>
              <div className="roadmap-item">
                <Link href={step.href} className="roadmap-step">
                  <span className="roadmap-step-num">{step.num}</span>
                  <span className="roadmap-step-label">{step.label}</span>
                </Link>
                {index < 3 && <span className="roadmap-arrow" aria-hidden="true">→</span>}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="explore-map" aria-labelledby="explore-map-title">
        <Reveal className="explore-heading">
          <div>
            <p className="section-kicker">{AREAS.length} áreas conectadas</p>
            <h2 id="explore-map-title">Explorar el mapa</h2>
          </div>
          <p>
            Empieza por <Link href="/inicio-aqui">Inicio Aquí</Link> y sigue los fundamentos.
            Después puedes profundizar con una <Link href="/rutas">ruta temática</Link> o buscar
            directamente en el <Link href="/guias">catálogo completo</Link>.
          </p>
        </Reveal>

        <div className="area-grid">
          {exploreAreas.map((area, index) => (
            <Reveal key={area.id} className="area-reveal" delay={(index % 3) * 80}>
              <article className="book-card area-card">
                <div className="area-card-top">
                  <span className="area-index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="area-arrow" aria-hidden="true">↗</span>
                </div>
                <h3>
                  <Link href={area.links[0][1]} className="area-title-link">
                    {area.title}
                  </Link>
                </h3>
                <p className="area-description">{area.description}</p>
                <div className="area-links">
                  {area.links.map(([label, href]) => (
                    <Link key={href} href={href}>
                      {label}
                    </Link>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal as="section" className="open-source-note">
        <div>
          <p className="section-kicker">Open source</p>
          <h2 className="serif-title">Proyecto abierto</h2>
        </div>
        <div className="open-source-copy">
          <p>
            Esta guía está en construcción constante. La idea es seguir agregando recursos,
            mejorando explicaciones y corrigiendo contenido conforme estudio, contrasto fuentes
            oficiales y recibo feedback de la comunidad.
          </p>
          <p>
            Si encuentras un error o una explicación confusa, puedes abrir un issue o contribuir
            directamente desde{' '}
            <a href="https://github.com/chrisq-dev/Cybersecurity-learning-roadmap" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            .
          </p>
        </div>
      </Reveal>
    </div>
  );
}
