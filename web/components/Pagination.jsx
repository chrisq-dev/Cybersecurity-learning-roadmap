import Link from 'next/link';

export default function Pagination({ prevPage, nextPage }) {
  if (!prevPage && !nextPage) return null;

  return (
    <div className="pagination-grid">
      {prevPage ? (
        <Link href={`/${prevPage.slug.join('/')}`} className="book-card pagination-card pagination-prev">
          <span className="pagination-direction">← Anterior</span>
          <p className="pagination-title">{prevPage.title}</p>
        </Link>
      ) : <div />}

      {nextPage ? (
        <Link href={`/${nextPage.slug.join('/')}`} className="book-card pagination-card pagination-next">
          <span className="pagination-direction">Siguiente →</span>
          <p className="pagination-title">{nextPage.title}</p>
        </Link>
      ) : <div />}
    </div>
  );
}
