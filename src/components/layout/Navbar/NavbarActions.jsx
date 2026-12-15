import React from 'react';
import { Moon, Sun, FileText } from 'lucide-react';

const NavbarActions = ({ darkMode, toggleDarkMode }) => {
  return (
    <div className="hidden xl:flex items-center gap-4">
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
        className="h-9 bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-400 hover:to-indigo-400 shadow-sm shadow-sky-500/20 hover:shadow-sky-500/30 text-white px-4 rounded-md text-sm font-medium transition-colors inline-flex items-center gap-2 hover:scale-105 transform duration-200"
      >
        <FileText className="w-4 h-4" />
        Resume
      </a>
    </div>
  );
};

export default NavbarActions;
