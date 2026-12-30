'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Sidebar({ structure }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <aside className="sidebar">
      <div className="sidebar-head">
        <h2 className="sidebar-title">
          Ciberseguridad
        </h2>
        <button
          type="button"
          className="mobile-menu-btn"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? 'Cerrar' : 'Menu'}
        </button>
      </div>

      <nav className={`sidebar-nav ${isOpen ? 'open' : ''}`}>
        {structure.map((section, index) => (
          <div key={index} className="sidebar-section">
            <h4 className="sidebar-category">
              {section.category}
            </h4>
            <ul className="sidebar-list">
              {section.pages.map((page, pIdx) => {
                const slugString = page.slug.join('/');
                return (
                  <li key={pIdx}>
                    <Link href={`/${slugString}`} className="sidebar-link">
                      {page.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
