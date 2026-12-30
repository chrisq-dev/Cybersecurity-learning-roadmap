'use client';

import Link from 'next/link';
import { FaBookOpen, FaMoon, FaSun, FaRoute, FaUser } from 'react-icons/fa';
import { useHideOnScroll } from '../hooks/useHideOnScroll';

export default function TopNav() {
  const { hidden, reveal } = useHideOnScroll();

  function toggleTheme() {
    const currentTheme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem('theme', nextTheme);
  }

  return (
    <nav
      className={`top-nav${hidden ? ' is-hidden' : ''}`}
      aria-label="Navegación principal"
      onFocusCapture={reveal}
    >
      <div className="top-nav-inner">
        <Link href="/" className="nav-brand" aria-label="cbsdev.lat — Inicio">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"></path>
          </svg>
          <span className="site-wordmark">cbsdev.lat</span>
        </Link>

        <div className="top-nav-links">
          <Link href="/guias" className="nav-pill nav-hover" aria-label="Todas las guías">
            <FaBookOpen size={13} aria-hidden="true" />
            <span className="hide-on-mobile">Guías</span>
          </Link>

          <Link href="/rutas" className="nav-pill nav-hover" aria-label="Rutas temáticas">
            <FaRoute size={13} aria-hidden="true" />
            <span className="hide-on-mobile">Rutas</span>
          </Link>

          <Link href="/acerca-de" className="nav-pill nav-hover" aria-label="Acerca de Christian Quiñones">
            <FaUser size={13} aria-hidden="true" />
            <span className="hide-on-mobile">Acerca</span>
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            className="nav-pill nav-hover theme-toggle"
            aria-label="Cambiar modo de color"
            title="Cambiar modo de color"
          >
            <FaMoon className="theme-icon theme-icon-moon" size={13} aria-hidden="true" />
            <FaSun className="theme-icon theme-icon-sun" size={13} aria-hidden="true" />
            <span className="hide-on-mobile theme-label-light">Oscuro</span>
            <span className="hide-on-mobile theme-label-dark">Claro</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
