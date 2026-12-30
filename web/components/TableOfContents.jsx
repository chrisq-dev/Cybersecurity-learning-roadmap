'use client';

import { useEffect, useMemo, useState } from 'react';
import { createHeadingId } from '../lib/headings';

export default function TableOfContents({ content }) {
  const headings = useMemo(() => {
    const lines = content.split(/\r?\n/);
    const extractedHeadings = [];
    const headingCounts = new Map();

    lines.forEach((line) => {
      const match = line.match(/^(#{2,3})\s+(.+?)\s*$/);
      if (match) {
        const level = match[1].length;
        const text = match[2];
        extractedHeadings.push({ level, text, id: createHeadingId(text, headingCounts) });
      }
    });

    return extractedHeadings;
  }, [content]);

  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    if (headings.length === 0) return undefined;

    let frame = 0;

    function update() {
      frame = 0;
      let current = headings[0].id;

      for (const heading of headings) {
        const element = document.getElementById(heading.id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= 140) current = heading.id;
        else break;
      }

      setActiveId((previous) => (previous === current ? previous : current));
    }

    function onScroll() {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <aside className="toc-container">
      <nav className="toc" aria-label="En esta página">
        <p className="toc-title">En esta página</p>
        <ol className="toc-list">
          {headings.map((heading, index) => {
            const isActive = activeId === heading.id;
            return (
              <li
                key={heading.id}
                className={`toc-item${heading.level === 3 ? ' toc-item-sub' : ''}`}
              >
                <a
                  href={`#${heading.id}`}
                  className={`toc-link${isActive ? ' is-active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setActiveId(heading.id)}
                >
                  <span className="toc-num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="toc-text">{heading.text}</span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </aside>
  );
}
