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

          <a
            href="https://github.com/chrisq-dev"
            target="_blank"
            rel="noopener noreferrer"
            title="Perfil de GitHub de Christian"
            aria-label="Perfil de GitHub de Christian"
            className="nav-pill nav-hover github-profile-link"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 19c-4.3 1.4 -4.3 -2.5 -6 -3"></path>
              <path d="M15 21v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5"></path>
            </svg>
            <span className="hide-on-mobile">GitHub</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
