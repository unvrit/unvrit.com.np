'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

const WHATSAPP_NUMBER = '9779856075934';
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;
const WHATSAPP_DISPLAY = '9856075934';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/courses', label: 'Courses' },
  { href: '/enrollment', label: 'Enrollment' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const openWhatsApp = () => {
    const base = `Hello UNVR TECH, Pokhara!
I'm interested in your training programs.
Please share admission details, batch timings, and current offers.
Name:
Email:
Phone:`;
    window.open(`${WHATSAPP_LINK}?text=${encodeURIComponent(base)}`, '_blank');
  };

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="logo">
          <Link href="/">
            <span className="logo-text">
              <span className="logo-letter">U</span>
              <span className="logo-letter logo-green">N</span>
              <span className="logo-letter">V</span>
              <span className="logo-letter logo-green">R</span>
              <span className="logo-letter"> </span>
              <span className="logo-letter">T</span>
              <span className="logo-letter">E</span>
              <span className="logo-letter">C</span>
              <span className="logo-letter">H</span>
            </span>
          </Link>
        </div>
        <nav className={`site-nav ${menuOpen ? 'open' : ''}`}>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} key={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          <button className="btn whatsapp" onClick={openWhatsApp}>
            <i className="fab fa-whatsapp" aria-hidden="true" /> {WHATSAPP_DISPLAY}
          </button>
          <button className="menu-toggle" onClick={() => setMenuOpen((p) => !p)} aria-label="Toggle menu">
            <i className="fas fa-bars" aria-hidden="true" />
          </button>
        </div>
      </div>
      <style jsx>{`
        .site-header { position: sticky; top: 0; z-index: 60; background: rgba(251,251,253,0.9); backdrop-filter: saturate(200%) blur(24px); -webkit-backdrop-filter: saturate(200%) blur(24px); border-bottom: 1px solid rgba(0,0,0,0.08); }
        .header-inner { max-width: 1100px; margin: 0 auto; padding: 0 2rem; display: flex; align-items: center; justify-content: space-between; height: 72px; }
        .logo { display: flex; align-items: center; gap: 0.8rem; cursor: pointer; }
        .logo-text { font-family: 'Inter', -apple-system, 'SF Pro Display', sans-serif; font-size: 25px; font-weight: 800; letter-spacing: -0.5px; color: #1d1d1f; text-transform: uppercase; }
        .logo-letter { color: inherit; }
        .logo-letter.logo-green { color: #00bf63; }
        .site-nav ul { display: flex; gap: 3rem; list-style: none; align-items: center; }
        .site-nav a { font-weight: 600; font-size: 0.95rem; color: #424245; transition: color 0.2s; }
        .site-nav a:hover { color: #00bf63; }
        .header-actions { display: flex; align-items: center; gap: 1rem; }
        .btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.6rem; border: none; border-radius: 980px; font-weight: 600; font-size: 0.9rem; cursor: pointer; transition: all 0.2s ease; }
        .btn:active { transform: scale(0.97); }
        .btn.primary { background: #1d1d1f; color: #fff; padding: 0.6rem 1.4rem; }
        .btn.primary:hover { background: #424245; }
        .btn.whatsapp { background: #34c759; color: #fff; padding: 0.45rem 1rem; font-size: 0.82rem; gap: 0.3rem; }
        .btn.whatsapp:hover { background: #30b350; }
        .menu-toggle { display: none; background: none; border: none; font-size: 1.2rem; color: #1d1d1f; cursor: pointer; }

        @media (max-width: 1100px) {
          .site-header { z-index: 60; }
          .header-inner { padding: 0 1.5rem; }
          .site-nav ul { gap: 2rem; }
          .site-nav a { font-size: 0.9rem; }
        }

        @media (max-width: 768px) {
          html { font-size: 17px; }
          .site-header { position: sticky; top: 0; z-index: 60; }
          .header-inner { height: 68px; padding: 0 1.25rem; }
          .logo-text { font-size: 22px; }
          .site-nav { display: none; }
          .menu-toggle { display: block; }
          .site-nav.open { display: block; position: absolute; top: 68px; left: 0; width: 100%; background: rgba(251,251,253,0.98); backdrop-filter: blur(20px); border-bottom: 1px solid rgba(0,0,0,0.06); padding: 1rem 1.5rem; z-index: 61; }
          .site-nav.open ul { flex-direction: column; gap: 1rem; align-items: flex-start; }
          .site-nav.open li { width: 100%; }
          .site-nav.open a { display: block; width: 100%; padding: 0.6rem 0; font-size: 1rem; }
          .header-actions { gap: 0.5rem; }
          .btn.whatsapp { padding: 0.4rem 0.8rem; font-size: 0.78rem; gap: 0.3rem; }
        }

        @media (max-width: 600px) {
          html { font-size: 16px; }
          .site-header { background: rgba(251,251,253,0.95); }
          .header-inner { height: 64px; padding: 0 1rem; }
          .logo-text { font-size: 20px; }
          .btn.whatsapp { padding: 0.35rem 0.7rem; font-size: 0.72rem; gap: 0.2rem; }
        }

        @media (max-width: 480px) {
          html { font-size: 15px; }
          .header-inner { height: 60px; padding: 0 0.75rem; }
          .logo-text { font-size: 18px; }
          .menu-toggle { font-size: 1.1rem; }
          .btn.whatsapp { padding: 0.3rem 0.6rem; font-size: 0.68rem; gap: 0.2rem; }
        }

        @media (max-height: 500px) and (orientation: landscape) and (max-width: 900px) {
          .header-inner { height: 56px; padding: 0 1rem; }
        }
      `}</style>
    </header>
  );
}
