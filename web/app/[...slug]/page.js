import { getMarkdownContent, getContentStructure, getRelatedGuides } from '../../lib/markdown';
import MarkdownRenderer from '../../components/MarkdownRenderer';
import Pagination from '../../components/Pagination';
import TableOfContents from '../../components/TableOfContents';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { OFFICIAL_SOURCES } from '../../lib/officialSources.mjs';

const BASE_URL = "https://cbsdev.lat";
const SOCIAL_IMAGE = "/og-cbsdev-2026.png";
const LEVEL_LABELS = {
  inicial: "Introductorio",
  intermedio: "Intermedio",
  avanzado: "Avanzado",
  referencia: "Referencia",
};
const TYPE_LABELS = {
  articulo: "Artículo",
  glosario: "Glosario",
  guia: "Guía",
  playbook: "Playbook",
  recurso: "Recurso",
  ruta: "Ruta temática",
};


function formatDate(value) {
  if (!value) return null;

  return new Intl.DateTimeFormat("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

export async function generateStaticParams() {
  const structure = getContentStructure();
  let paths = [];
  structure.forEach((category) => {
    category.pages.forEach((page) => {
      paths.push({ slug: page.slug });
    });
  });
  return paths;
}

function extractDescription(content) {
  if (!content) return null;
  const plain = content
    .replace(/```[\s\S]*?```/g, ' ') // quitar bloques de código
    .replace(/^#{1,6}\s.*$/gm, ' ') // quitar headings
    .replace(/^\s*\|.*\|\s*$/gm, ' ') // quitar tablas
    .replace(/^\s*[-*_]{3,}\s*$/gm, ' ') // quitar separadores
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ') // quitar imágenes
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // links → texto
    .replace(/[*_~`>#]/g, '') // quitar markdown inline
    .replace(/\s+/g, ' ')
    .trim();
  if (!plain) return null;
  if (plain.length <= 155) return plain;

  const candidate = plain.slice(0, 155);
  const lastSpace = candidate.lastIndexOf(' ');
  const cut = (lastSpace > 100 ? candidate.slice(0, lastSpace) : candidate)
    .replace(/[\s,.;:!?¡¿\-–—]+$/u, '');
  return cut.length > 0 ? `${cut}…` : null;
}

function resolveDescription(data) {
  return (
    String(data.meta?.description || '').trim() ||
    extractDescription(data.content) ||
    `Guía de ${data.title} — ciberseguridad en español.`
  );
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const data = getMarkdownContent(resolvedParams.slug);
  if (!data) notFound();

  const pageUrl = `${BASE_URL}/${resolvedParams.slug.join('/')}`;
  const description = resolveDescription(data);

  return {
    title: data.title,
    description,
    alternates: { canonical: pageUrl },
    openGraph: {
      title: `${data.title} | cbsdev.lat`,
      description,
      url: pageUrl,
      siteName: "cbsdev.lat",
      images: [{ url: SOCIAL_IMAGE, width: 1200, height: 630, alt: data.title }],
      locale: "es_MX",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${data.title} | cbsdev.lat`,
      description,
      images: [SOCIAL_IMAGE],
    },
  };
}

export default async function Page({ params }) {
  const resolvedParams = await params;
  const data = getMarkdownContent(resolvedParams.slug);

  if (!data) notFound();

  const structure = getContentStructure();
  const allPages = structure.flatMap(category => category.pages);
  const currentIndex = allPages.findIndex(p => p.slug.join('/') === resolvedParams.slug.join('/'));

  const prevPage = currentIndex > 0 ? allPages[currentIndex - 1] : null;
  const nextPage = currentIndex < allPages.length - 1 ? allPages[currentIndex + 1] : null;
  const description = resolveDescription(data);
  const folder = resolvedParams.slug.length > 1 ? resolvedParams.slug[0] : "";
  const relatedGuides = getRelatedGuides(structure, {
    currentSlug: resolvedParams.slug,
    folder,
    related: data.meta?.related,
    limit: 3,
  });

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: data.title,
    description,
    image: `${BASE_URL}${SOCIAL_IMAGE}`,
    author: {
      "@type": "Person",
      name: "Christian Quiñones",
      url: "https://cbsdev.lat"
    },
    publisher: {
      "@type": "Person",
      name: "Christian Quiñones",
      url: "https://cbsdev.lat"
    },
    dateModified: data.meta?.reviewed || data.meta?.updated,
    educationalLevel: LEVEL_LABELS[data.meta?.level] || data.meta?.level,
    inLanguage: "es",
  };

  const updatedDate = formatDate(data.meta?.reviewed || data.meta?.updated);
  const levelLabel = LEVEL_LABELS[data.meta?.level] || data.meta?.level;
  const typeLabel = TYPE_LABELS[data.meta?.content_type] || data.meta?.content_type;
  const officialSources =
    data.meta?.official_sources ||
    OFFICIAL_SOURCES[folder || "default"] ||
    OFFICIAL_SOURCES.default;

  return (
    <article className="markdown-reader">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <header className="guide-header">
        <Link href="/" className="back-link">
          ← Volver al inicio
        </Link>
        <h1 className="serif-title guide-title">
          {data.title}
        </h1>
        <div className="guide-meta" aria-label="Información editorial">
          {levelLabel && <span className="guide-meta-badge">{levelLabel}</span>}
          {typeLabel && <span className="guide-meta-badge">{typeLabel}</span>}
          {updatedDate && (
            <span className="guide-meta-date">
              {data.meta?.reviewed ? "Revisado" : "Actualizado"}: {updatedDate}
            </span>
          )}
          {data.meta?.reviewed_against && (
            <span className="guide-meta-date">Contrastado con: {data.meta.reviewed_against}</span>
          )}
        </div>
      </header>

      <div className="content-layout">
        <div className="content-main">
          <MarkdownRenderer
            content={data.content}
            basePath={resolvedParams.slug.length > 1 ? resolvedParams.slug.slice(0, -1).join('/') : ''}
          />
          <section className="official-sources" aria-labelledby="official-sources-title">
            <h2 id="official-sources-title">Fuentes oficiales y referencias</h2>
            <p>Consulta estas fuentes primarias para verificar y ampliar la información de esta guía.</p>
            <ul>
              {officialSources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noopener noreferrer">
                    {source.title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
          {relatedGuides.length > 0 && (
            <section className="related-guides" aria-labelledby="related-guides-title">
              <h2 id="related-guides-title">Guías relacionadas</h2>
              <p>Continúa por el mapa con estas guías conectadas con el tema.</p>
              <div className="related-grid">
                {relatedGuides.map((guide) => {
                  const href = `/${guide.slug.join('/')}`;
                  const guideMeta = [
                    LEVEL_LABELS[guide.level] || guide.level,
                    TYPE_LABELS[guide.contentType] || guide.contentType,
                  ]
                    .filter(Boolean)
                    .join(" · ");
                  return (
                    <Link key={href} href={href} className="related-card">
                      {guideMeta && <span className="related-card-meta">{guideMeta}</span>}
                      <span className="related-card-title">{guide.title}</span>
                      <span className="related-card-arrow" aria-hidden="true">→</span>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}
          <Pagination prevPage={prevPage} nextPage={nextPage} />
        </div>
        <TableOfContents content={data.content} />
      </div>
    </article>
  );
}
