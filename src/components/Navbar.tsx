import React, { useEffect, useState } from 'react';
import { PageId } from '../types.ts';
import logoImg from '../assets/logo.svg';
import { JOIN_URL } from '../data/contact.ts';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks: { label: string; page: PageId }[] = [
    { label: 'Academic library', page: 'academic-library' },
    { label: 'Technical library', page: 'technical-library' },
    { label: 'About us', page: 'about-us' },
  ];

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen]);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* White scrim under the fixed navbar: solid enough at the top to
          separate the bar from the page, fading out at the bottom so content
          disappears smoothly as it scrolls underneath. */}
      {currentPage !== 'home' && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-[8] h-24 sm:h-28 bg-gradient-to-b from-white/90 via-white/55 to-transparent"
        />
      )}

      {/* NAVBAR (fixed, z-index: 10) */}
      <header className="fixed top-0 left-0 right-0 z-10 flex items-center justify-between px-5 sm:px-8 py-4 sm:py-5 bg-transparent">
        {/* Logo (left) */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center cursor-pointer group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black rounded-xs bg-transparent border-0 p-0"
          aria-label="ATHAR home"
        >
          <img
            src={logoImg}
            alt=""
            width={1024}
            height={1024}
            className="h-7 sm:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </button>

        {/* Desktop nav links (center, hidden below md) */}
        <nav
          className="hidden md:flex items-center text-[23px] text-black"
          aria-label="Primary Navigation"
        >
          {navLinks.map((item, index) => (
            <React.Fragment key={item.page}>
              <button
                type="button"
                onClick={() => handleNavClick(item.page)}
                aria-current={currentPage === item.page ? 'page' : undefined}
                className={`transition-opacity cursor-pointer bg-transparent border-0 p-0 text-[23px] text-black hover:opacity-60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black rounded-xs ${
                  currentPage === item.page ? 'font-medium underline underline-offset-4' : ''
                }`}
              >
                {item.label}
              </button>
              {index < navLinks.length - 1 && (
                <span className="mx-2 text-neutral-400 font-light" aria-hidden="true">
                  ∙
                </span>
              )}
            </React.Fragment>
          ))}
        </nav>

        {/* Desktop CTA (right, hidden below md) */}
        <div className="hidden md:block">
          <a
            href={JOIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[23px] text-black underline underline-offset-2 hover:opacity-60 transition-opacity cursor-pointer bg-transparent border-0 p-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black rounded-xs"
          >
            Join us
          </a>
        </div>

        {/* Mobile hamburger (visible below md) */}
        <button
          type="button"
          aria-label={isMenuOpen ? 'Close Menu' : 'Open Menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="relative z-30 flex flex-col gap-[5px] md:hidden cursor-pointer p-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black"
        >
          <div
            className={`w-6 h-[2px] bg-black transition-all duration-300 ${
              isMenuOpen ? 'rotate-45 translate-y-[7px]' : ''
            }`}
          />
          <div
            className={`w-6 h-[2px] bg-black transition-all duration-300 ${
              isMenuOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <div
            className={`w-6 h-[2px] bg-black transition-all duration-300 ${
              isMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''
            }`}
          />
        </button>
      </header>

      {/* Mobile overlay (z-index: 9) — hidden and inert when closed so Tab
          never reaches invisible links. */}
      <div
        id="mobile-navigation"
        inert={!isMenuOpen}
        className={`fixed inset-0 z-[9] bg-white/95 flex flex-col justify-center px-8 gap-8 transition-all duration-300 md:hidden ${
          isMenuOpen
            ? 'opacity-100 visible pointer-events-auto'
            : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          aria-current={currentPage === 'home' ? 'page' : undefined}
          className="flex items-center gap-3 text-left text-[32px] font-medium text-black hover:opacity-60 transition-opacity cursor-pointer bg-transparent border-0 p-0"
        >
          <img src={logoImg} alt="" width={1024} height={1024} className="h-9 w-auto object-contain" />
          <span>Home</span>
        </button>
        {navLinks.map((item) => (
          <button
            key={item.page}
            type="button"
            onClick={() => handleNavClick(item.page)}
            aria-current={currentPage === item.page ? 'page' : undefined}
            className={`text-left text-[32px] font-medium text-black hover:opacity-60 transition-opacity cursor-pointer bg-transparent border-0 p-0 ${
              currentPage === item.page ? 'underline underline-offset-4' : ''
            }`}
          >
            {item.label}
          </button>
        ))}

        <a
          href={JOIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-left text-[32px] font-medium text-black underline underline-offset-4 hover:opacity-60 transition-opacity cursor-pointer bg-transparent border-0 p-0"
          onClick={() => setIsMenuOpen(false)}
        >
          Join us
        </a>
      </div>
    </>
  );
};
