import React from 'react';
import { navLinks } from './navLinks';
import { Moon, Sun, FileText } from 'lucide-react';

const MobileMenu = ({ activeSection, closeMobileMenu, darkMode, toggleDarkMode }) => {
  const getMobileLinkClasses = (sectionId) => {
    const isActive = activeSection === sectionId;
    return `block px-3 py-2 rounded-md text-base transition-colors duration-300 ${
      isActive
        ? 'bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent font-extrabold'
        : 'text-gray-600 dark:text-gray-300 hover:text-sky-500 dark:hover:text-sky-400 font-medium'
    }`;
  };

  return (
    <div className="xl:hidden">
      <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-gray-200 dark:border-gray-700">
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={closeMobileMenu}
            className={getMobileLinkClasses(link.id)}
          >
            {link.label}
          </a>
        ))}

        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-slate-200 dark:border-slate-700/70 bg-slate-100/70 dark:bg-slate-800/70 hover:border-sky-500/40 transition-all duration-300 active:scale-95"
          >
            {darkMode ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-sky-600" />
            )}
          </button>

          <a
            href="/SIRATIM_MUSTAKIM_CHOWDHURY_Full Stack Developer.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="h-9 bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-400 hover:to-indigo-400 text-white px-4 rounded-md text-sm font-medium transition-colors inline-flex items-center gap-2 hover:scale-105 transform duration-200"
          >
            <FileText className="w-4 h-4" />
            Resume
          </a>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
