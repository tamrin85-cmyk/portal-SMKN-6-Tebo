/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BookOpen, Search, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { AppSettings } from '../types';

interface HeroProps {
  settings: AppSettings;
  onOpenSPMBBook: () => void;
  onOpenStatusChecker: () => void;
}

export default function Hero({ settings, onOpenSPMBBook, onOpenStatusChecker }: HeroProps) {
  return (
    <section 
      id="hero" 
      className="pt-32 pb-20 md:pt-44 md:pb-32 relative overflow-hidden flex items-center min-h-screen"
    >
      {/* Decorative ambient background image layer */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-[0.03]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Landing Copy Column */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <motion.span 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 py-2 px-4 rounded-full bg-[#0c1f73] border border-indigo-500/30 text-[#f0f0f1] text-xs sm:text-sm font-black shadow-lg"
            >
              <span className="w-2 h-2 rounded-full bg-vibrant-emerald animate-ping"></span>
              {settings.heroBadge || 'Portal SPMB Gelombang Utama Aktif TP 2026/2027'}
            </motion.span>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-white"
            >
              {settings.heroTitle || 'Maju Bersama'} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vibrant-cyan via-brand-500 to-vibrant-pink">
                {settings.schoolName}
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-sm sm:text-base md:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-semibold"
            >
              {settings.heroDescription || 'Menempa kompetensi keahlian unggul, membangun nilai integritas karakter luhur, dan mengantarkan alumni siap kerja, wirausaha mandiri, maupun melanjutkan ke jenjang perguruan tinggi nasional.'}
            </motion.p>
            
            {/* Primary Action Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
            >
              <button 
                onClick={onOpenSPMBBook}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-indigo-600 to-vibrant-purple hover:from-indigo-700 hover:to-vibrant-purple-dark text-white font-black rounded-2xl shadow-xl hover:shadow-indigo-500/20 transform transition-all duration-300 hover:scale-[1.03] active:scale-95 flex items-center justify-center gap-2.5 border border-indigo-400/20 cursor-pointer text-sm sm:text-base"
              >
                <BookOpen className="w-5 h-5" /> Buka Buku Pendaftaran
              </button>
              
              <button 
                onClick={onOpenStatusChecker}
                className="w-full sm:w-auto px-8 py-4 bg-slate-900/60 border border-slate-800 hover:border-vibrant-cyan text-vibrant-cyan hover:text-white font-black rounded-2xl shadow-lg hover:shadow-vibrant-cyan/10 transform transition-all duration-300 hover:scale-[1.03] active:scale-95 flex items-center justify-center gap-2.5 backdrop-blur-sm cursor-pointer text-sm sm:text-base"
              >
                <Search className="w-5 h-5" /> Cek Status Berkas
              </button>
            </motion.div>
          </div>
          
          {/* Animated floating mascot logo column */}
          <div className="lg:col-span-5 flex justify-center items-center relative min-h-[350px]">
            <div className="relative w-full max-w-sm sm:max-w-md">
              {/* Colored ambient glow backdrops */}
              <div className="absolute -top-10 -left-10 w-48 h-48 bg-vibrant-cyan/20 rounded-full filter blur-[100px] animate-pulse"></div>
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-vibrant-pink/15 rounded-full filter blur-[100px] animate-pulse"></div>
              
              {/* 3D floating illustration image */}
              <motion.img 
                initial={{ opacity: 0, scale: 0.9, y: 15 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1, 
                  y: [0, -18, 0] 
                }}
                transition={{
                  opacity: { duration: 1 },
                  scale: { duration: 1 },
                  y: {
                    repeat: Infinity,
                    duration: 6,
                    ease: "easeInOut"
                  }
                }}
                src={settings.heroImageUrl} 
                alt="SMK Mascot illustration" 
                className="w-full h-auto max-h-[380px] object-contain relative z-10 mx-auto drop-shadow-[0_35px_35px_rgba(99,102,241,0.25)]"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
