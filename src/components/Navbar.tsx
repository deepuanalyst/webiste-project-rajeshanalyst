import React, { useState } from 'react';
import { PageId } from '../types';
import { Sun, Moon, Menu, X, Database, Layers, BookOpen, Terminal, Sparkles, Contact, User } from 'lucide-react';

interface NavbarProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
}

export default function Navbar({ currentPage, setCurrentPage, isDarkMode, setIsDarkMode }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home' as PageId, label: 'Home', icon: Layers },
    { id: 'about' as PageId, label: 'About', icon: User },
    { id: 'blog' as PageId, label: 'Blog & Guides', icon: BookOpen },
    { id: 'contact' as PageId, label: 'Contact', icon: Contact },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-[#0F0F0F] border-b-4 border-[#E5E7EB] dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo Brand / Title */}
          <div className="flex items-center">
            <button 
              onClick={() => setCurrentPage('home')}
              className="flex items-center space-x-2 font-mono font-black tracking-widest text-[#1F2937] dark:text-white uppercase hover:cursor-pointer select-none"
            >
              <span className="bg-blue-600 text-white border-2 border-transparent px-2 py-0.5 shadow-none text-sm">
                MIS
              </span>
              <span className="text-sm">RajeshAnalyst.com</span>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                  }}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 font-mono text-xs font-bold uppercase transition-all duration-150 border-2 select-none hover:cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white border-transparent'
                      : 'border-transparent text-slate-700 dark:text-slate-300 hover:border-[#E5E7EB] dark:hover:border-white hover:bg-slate-100 dark:hover:bg-slate-900'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            {/* Dark Mode Switcher Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="ml-4 p-1.5 border-2 border-[#E5E7EB] dark:border-white bg-[#FFDE4D] dark:bg-purple-600 text-slate-950 dark:text-white shadow-none hover:cursor-pointer hover:translate-y-[-1px] transition-all"
              title="Toggle Dark/Light Mode"
              id="theme-toggler"
            >
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>

          {/* Mobile responsive buttons */}
          <div className="flex items-center md:hidden space-x-2">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-1.5 border-2 border-[#E5E7EB] bg-[#FFDE4D] text-slate-955 shadow-none hover:cursor-pointer"
            >
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 border-2 border-[#E5E7EB] dark:border-white bg-slate-100 dark:bg-slate-900 text-slate-950 dark:text-white"
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu Panel */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-[#121212] border-t-2 border-[#E5E7EB] dark:border-slate-800 px-4 pt-2 pb-4 space-y-2 font-mono">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full text-left flex items-center space-x-3 px-4 py-2 text-xs font-bold uppercase border-2 transition-all duration-150 ${
                  isActive
                    ? 'bg-blue-600 text-white border-transparent shadow-none'
                    : 'border-slate-200 dark:border-slate-805 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
}
