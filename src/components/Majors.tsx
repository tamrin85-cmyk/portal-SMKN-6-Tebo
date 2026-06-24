/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Network, Wrench, Calculator, Palette, Check, ArrowRight, Award, X, Briefcase, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Major } from '../types';

interface MajorsProps {
  majors: Major[];
}

const iconMap: Record<string, any> = {
  Network: Network,
  Wrench: Wrench,
  Calculator: Calculator,
  Palette: Palette,
};

export default function Majors({ majors }: MajorsProps) {
  const [selectedMajor, setSelectedMajor] = useState<Major | null>(null);

  return (
    <section id="program" className="py-24 bg-brand-950/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-vibrant-pink/10 text-vibrant-pink text-xs font-black border border-vibrant-pink/20 uppercase tracking-widest"
          >
            <Award className="w-4 h-4" /> Program Studi Terakreditasi
          </motion.div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Program Keahlian Unggulan</h2>
          <p className="text-slate-400 max-w-2xl mx-auto font-medium text-xs sm:text-sm">
            Pilihan konsentrasi keahlian masa depan yang terintegrasi langsung dengan ekosistem industri digital, sains keuangan, dan teknologi mekanik moderen. Klik salah satu jurusan untuk melihat detail lengkap.
          </p>
        </div>

        {/* Majors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {majors.map((major, idx) => {
            const IconComponent = iconMap[major.iconName] || Award;
            
            return (
              <motion.div
                key={major.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                onClick={() => setSelectedMajor(major)}
                className="glass-card rounded-2xl overflow-hidden border border-slate-800/80 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-300 flex flex-col justify-between group h-[480px] bg-slate-900/10 hover:bg-slate-900/40 cursor-pointer hover:scale-[1.02] active:scale-[0.99]"
              >
                <div>
                  {/* Major Image */}
                  <div className="h-44 w-full overflow-hidden relative">
                    <img 
                      src={major.imageUrl} 
                      alt={major.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-transparent to-transparent"></div>
                    <div className="absolute top-4 left-4 p-2 bg-slate-950/80 backdrop-blur-md rounded-xl text-vibrant-cyan border border-white/5 flex items-center justify-center min-w-[36px] min-h-[36px] overflow-hidden">
                      {major.logoUrl ? (
                        <img 
                          src={major.logoUrl} 
                          alt={`${major.name} logo`} 
                          className="w-6 h-6 object-contain"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <IconComponent className="w-5 h-5" />
                      )}
                    </div>
                  </div>

                  {/* Major details */}
                  <div className="p-5 space-y-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-black font-mono text-vibrant-cyan uppercase tracking-wider">{major.code}</span>
                      <h3 className="text-base font-black text-white group-hover:text-vibrant-cyan transition-colors leading-snug">{major.name}</h3>
                    </div>
                    
                    <p className="text-xs text-slate-400 leading-relaxed font-semibold line-clamp-3">
                      {major.description}
                    </p>

                    {/* Fast facilities snippet */}
                    <div className="space-y-1.5 pt-2">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Fasilitas Inti:</p>
                      <ul className="space-y-1 text-[10px] text-slate-300 font-bold">
                        {major.facilities.slice(0, 2).map((fac, i) => (
                          <li key={i} className="flex items-center gap-1.5">
                            <Check className="w-3 h-3 text-vibrant-emerald flex-shrink-0" />
                            <span className="truncate">{fac}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Footer specs */}
                <div className="p-5 pt-0 border-t border-slate-800/60 mt-auto flex items-center justify-between text-[11px] font-black text-slate-400">
                  <span>Daya Tampung: <span className="text-white font-mono">{major.capacity}</span></span>
                  <span className="flex items-center gap-1 text-vibrant-pink group-hover:text-vibrant-purple transition-colors">
                    Detail & Karir <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                  </span>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>

      {/* ==================== POPUP MODAL JURUSAN ==================== */}
      <AnimatePresence>
        {selectedMajor && (
          <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-[150] flex items-center justify-center p-4 overflow-y-auto">
            {/* Backdrop Closer */}
            <div className="absolute inset-0 cursor-default" onClick={() => setSelectedMajor(null)}></div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="glass-card rounded-3xl w-full max-w-3xl relative border border-slate-800 bg-slate-950/95 overflow-hidden flex flex-col md:flex-row shadow-2xl z-10 max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedMajor(null)}
                className="absolute top-4 right-4 md:top-6 md:right-6 w-9 h-9 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-400 hover:text-white transition-all flex items-center justify-center cursor-pointer border border-slate-800/50 z-20"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Side: Photo Banner */}
              <div className="w-full md:w-2/5 h-48 md:h-auto relative bg-slate-900 flex-shrink-0">
                <img 
                  src={selectedMajor.imageUrl} 
                  alt={selectedMajor.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-950 via-slate-950/50 to-transparent"></div>
                
                {/* Float Badge */}
                <div className="absolute bottom-4 left-4 p-3 bg-slate-950/90 backdrop-blur-md rounded-2xl border border-slate-800 flex items-center gap-3">
                  <div className="p-2 bg-indigo-500/10 rounded-xl text-vibrant-cyan border border-indigo-500/20">
                    {(() => {
                      const IconComp = iconMap[selectedMajor.iconName] || Award;
                      return selectedMajor.logoUrl ? (
                        <img 
                          src={selectedMajor.logoUrl} 
                          alt="logo" 
                          className="w-5 h-5 object-contain"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <IconComp className="w-5 h-5" />
                      );
                    })()}
                  </div>
                  <div>
                    <span className="text-[10px] text-vibrant-cyan font-mono font-black uppercase tracking-wider block leading-none mb-1">KODE RESMI</span>
                    <span className="text-sm font-black text-white leading-none font-mono">{selectedMajor.code}</span>
                  </div>
                </div>
              </div>

              {/* Right Side: Scrollable details */}
              <div className="w-full md:w-3/5 p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-none">
                <div className="space-y-6">
                  {/* Title & Badge */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-black text-vibrant-pink uppercase tracking-widest flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5" /> Program Keunggulan SMK
                    </span>
                    <h3 className="text-xl md:text-2xl font-black text-white leading-snug">{selectedMajor.name}</h3>
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <h4 className="text-[11px] font-black text-slate-500 uppercase tracking-widest">Deskripsi Kompetensi</h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-semibold">
                      {selectedMajor.description}
                    </p>
                  </div>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    {/* Facilities list */}
                    <div className="space-y-2">
                      <h4 className="text-[11px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-indigo-400" /> Fasilitas Unggulan
                      </h4>
                      <ul className="space-y-1.5">
                        {selectedMajor.facilities.map((fac, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-slate-300 font-bold">
                            <Check className="w-4 h-4 text-vibrant-emerald flex-shrink-0 mt-0.5" />
                            <span>{fac}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Careers list */}
                    <div className="space-y-2">
                      <h4 className="text-[11px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-vibrant-pink" /> Prospek Karir & Profesi
                      </h4>
                      <ul className="space-y-1.5">
                        {selectedMajor.careers.map((career, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-slate-300 font-bold">
                            <ArrowRight className="w-3.5 h-3.5 text-vibrant-pink flex-shrink-0 mt-0.5" />
                            <span>{career}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Footer block info */}
                <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-slate-400 font-bold">Daya Tampung Seleksi:</span>
                    <span className="text-sm font-black text-white font-mono bg-indigo-500/10 px-2.5 py-1 rounded-lg border border-indigo-500/20">{selectedMajor.capacity} Kursi</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedMajor(null)}
                    className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-black transition-all cursor-pointer shadow-md border border-indigo-500/20 active:scale-95"
                  >
                    Selesai & Tutup
                  </button>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
