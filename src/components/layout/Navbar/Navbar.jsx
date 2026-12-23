'use client'

import React, { useRef, useState } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import Logo from './Logo';
import DesktopMenu from './DesktopMenu';
import NavbarActions from './NavbarActions';
import MobileMenu from './MobileMenu';
import { useNavbarState } from './useNavbarState';

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const navRef = useRef(null);
  const logoRef = useRef(null);
  const menuRef = useRef(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const activeSection = useNavbarState(navRef, logoRef, menuRef);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav
      ref={navRef}
      className="w-full fixed top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-12 lg:px-20">
        <div className="flex items-center justify-between h-14">
          <Logo ref={logoRef} />
          <DesktopMenu ref={menuRef} activeSection={activeSection} />
          <NavbarActions darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

          <div className="-mr-2 flex items-center gap-2 xl:hidden">
            <a
              href="/SIRATIM_MUSTAKIM_CHOWDHURY_Full Stack Developer.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-400 hover:to-indigo-400 shadow-sm shadow-sky-500/20 text-white px-3 rounded-md text-xs font-medium transition-colors inline-flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5" />
              Resume
            </a>
            <button
              type="button"
              onClick={toggleMobileMenu}
              className="h-9 w-9 inline-flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none [-webkit-tap-highlight-color:transparent] transition-colors"
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <MobileMenu
          activeSection={activeSection}
          closeMobileMenu={closeMobileMenu}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
        />
      )}
    </nav>
  );
};

export default Navbar;
