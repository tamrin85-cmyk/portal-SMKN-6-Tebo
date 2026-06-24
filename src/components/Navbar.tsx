/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Home, Award, Newspaper, BookOpen, Lock, Menu, X, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AppSettings } from '../types';

interface NavbarProps {
  settings: AppSettings;
  onOpenSPMBBook: () => void;
  onOpenLoginModal: () => void;
}

export default function Navbar({ settings, onOpenSPMBBook, onOpenLoginModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#hero', label: 'Beranda', icon: <Home className="w-4 h-4" /> },
    { href: '#program', label: 'Jurusan', icon: <Award className="w-4 h-4" /> },
    { href: '#struktur', label: 'Struktur', icon: <Users className="w-4 h-4" /> },
    { href: '#berita', label: 'Berita', icon: <Newspaper className="w-4 h-4" /> },
  ];

  return (
    <>
      <nav 
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled 
            ? 'py-3.5 glass-nav shadow-lg border-b border-white/5' 
            : 'py-6 bg-transparent border-b border-transparent'
        }`}
        id="public-navbar"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* Logo and branding */}
            <a href="#hero" className="flex items-center gap-3 group">
              {settings.logoImageUrl ? (
                <img 
                  src={settings.logoImageUrl} 
                  alt="Logo" 
                  className="w-11 h-11 object-contain rounded-xl shadow-lg group-hover:scale-105 transition-transform duration-300 bg-slate-900/30"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-11 h-11 bg-gradient-to-tr from-brand-600 to-vibrant-purple text-white rounded-xl flex items-center justify-center font-extrabold text-lg shadow-lg group-hover:scale-105 transition-transform duration-300">
                  S6
                </div>
              )}
              <div className="flex flex-col text-left">
                <span className="font-extrabold text-base tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-150 to-indigo-300">
                  {settings.schoolName}
                </span>
                <span className="text-[9px] text-indigo-400 font-bold tracking-widest uppercase">
                  {settings.tagline}
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-8 text-xs sm:text-sm">
              {navLinks.map(link => (
                <a 
                  key={link.href} 
                  href={link.href} 
                  className="text-slate-300 hover:text-white font-bold transition-all flex items-center gap-1.5 py-1 px-1 relative hover:-translate-y-0.5"
                >
                  {link.icon} {link.label}
                </a>
              ))}
              
              {/* SPMB Button */}
              <button 
                onClick={onOpenSPMBBook}
                className="text-vibrant-pink hover:text-white font-black transition-all flex items-center gap-1.5 bg-vibrant-pink/10 hover:bg-vibrant-pink px-4 py-1.5 rounded-full border border-vibrant-pink/20 hover:scale-105 active:scale-95 cursor-pointer shadow-md"
              >
                <BookOpen className="w-4 h-4 animate-pulse" /> Pendaftaran SPMB
              </button>
            </div>

            {/* Right CTAs - Admin Access & Mobile Toggle */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button 
                onClick={onOpenLoginModal}
                className="p-2.5 text-slate-500 hover:text-indigo-400 transition-all cursor-pointer opacity-20 hover:opacity-100 rounded-xl hover:bg-slate-900/40 border border-transparent hover:border-slate-800"
                title="Sistem Admin"
              >
                <Lock className="w-4 h-4" />
              </button>

              {/* Mobile menu trigger */}
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-slate-300 hover:text-white bg-slate-900/50 rounded-xl border border-slate-800"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed top-[72px] left-0 w-full z-40 bg-brand-950/95 border-b border-slate-800 backdrop-blur-xl px-6 py-6 space-y-4 shadow-2xl"
          >
            <div className="flex flex-col space-y-3">
              {navLinks.map(link => (
                <a 
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-slate-300 hover:text-white font-bold flex items-center gap-2.5 py-2.5 px-4 rounded-xl hover:bg-slate-900/50 transition-all text-xs sm:text-sm"
                >
                  {link.icon} {link.label}
                </a>
              ))}
              
              <button 
                onClick={() => { onOpenSPMBBook(); setMobileMenuOpen(false); }}
                className="w-full text-vibrant-pink hover:text-white font-black flex items-center justify-center gap-2 bg-vibrant-pink/10 hover:bg-vibrant-pink py-3 rounded-xl border border-vibrant-pink/20 transition-all text-xs sm:text-sm cursor-pointer"
              >
                <BookOpen className="w-4.5 h-4.5" /> Buku Pendaftaran SPMB
              </button>

              <button 
                onClick={() => { onOpenLoginModal(); setMobileMenuOpen(false); }}
                className="w-full flex items-center justify-center gap-1.5 text-slate-500 hover:text-indigo-400 py-3 transition-all cursor-pointer text-xs font-bold opacity-30 hover:opacity-100"
              >
                <Lock className="w-3.5 h-3.5" /> Akses Sistem Sampingan
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
