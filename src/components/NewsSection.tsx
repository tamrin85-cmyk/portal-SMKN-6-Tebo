/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Newspaper, Calendar, User, ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { News } from '../types';

interface NewsSectionProps {
  news: News[];
}

export default function NewsSection({ news }: NewsSectionProps) {
  const [selectedNews, setSelectedNews] = useState<News | null>(null);

  return (
    <section id="berita" className="py-24 border-t border-slate-800/40 bg-brand-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 border-b border-slate-800/80 pb-6 gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-2.5">
              <Newspaper className="w-8 h-8 text-vibrant-amber" /> Berita &amp; Pengumuman
            </h2>
            <p className="text-slate-400 mt-2 font-medium text-xs sm:text-sm">
              Ikuti terus perkembangan akademik, pencapaian prestasi siswa-siswi, serta info pengumuman penting sekolah.
            </p>
          </div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card rounded-2xl overflow-hidden border border-slate-800/80 flex flex-col justify-between hover:border-vibrant-amber/30 transition-all duration-300 group h-[450px]"
            >
              <div>
                {/* News Image */}
                <div className="h-48 w-full overflow-hidden relative">
                  <img 
                    src={item.imageUrl} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 bg-vibrant-amber/20 border border-vibrant-amber/30 text-vibrant-amber rounded-full text-[9px] font-black uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>
                </div>

                {/* News Content */}
                <div className="p-5 space-y-3 text-left">
                  <div className="flex items-center gap-4 text-[10px] text-slate-500 font-bold">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5" />
                      {item.author}
                    </span>
                  </div>

                  <h3 
                    onClick={() => setSelectedNews(item)}
                    className="text-sm sm:text-base font-black text-white hover:text-vibrant-amber transition-colors line-clamp-2 cursor-pointer leading-snug"
                  >
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-400 line-clamp-3 font-semibold leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>

              {/* Action */}
              <div className="p-5 pt-0 mt-auto text-left">
                <button
                  onClick={() => setSelectedNews(item)}
                  className="inline-flex items-center gap-1.5 text-xs font-black text-slate-300 group-hover:text-vibrant-amber transition-colors cursor-pointer"
                >
                  Selengkapnya <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* READ FULL NEWS POST MODAL */}
      <AnimatePresence>
        {selectedNews && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[120] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="glass-card rounded-3xl w-full max-w-3xl overflow-hidden relative border border-slate-800 max-h-[85vh] flex flex-col bg-brand-950"
            >
              {/* Close Button overlay */}
              <button
                onClick={() => setSelectedNews(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-950/80 text-slate-300 hover:text-white flex items-center justify-center transition-colors shadow-lg border border-white/5 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="overflow-y-auto flex-1 flex flex-col">
                {/* Banner Hero */}
                <div className="h-64 sm:h-80 w-full relative">
                  <img 
                    src={selectedNews.imageUrl} 
                    alt="" 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/30 to-transparent"></div>
                  
                  {/* Category overlay */}
                  <div className="absolute bottom-6 left-6">
                    <span className="px-3.5 py-1 bg-vibrant-amber/20 border border-vibrant-amber/30 text-vibrant-amber rounded-full text-xs font-black uppercase tracking-wider">
                      {selectedNews.category}
                    </span>
                  </div>
                </div>

                {/* Article Copy */}
                <div className="p-6 sm:p-10 text-left space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-4 text-xs text-slate-400 font-bold">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-slate-500" />
                        {new Date(selectedNews.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <User className="w-4 h-4 text-slate-500" />
                        Diterbitkan oleh {selectedNews.author}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-white leading-tight">
                      {selectedNews.title}
                    </h3>
                  </div>

                  <p className="text-sm text-slate-300 italic border-l-4 border-vibrant-amber pl-4 py-1 leading-relaxed font-semibold">
                    {selectedNews.summary}
                  </p>

                  <div className="text-sm text-slate-200 whitespace-pre-wrap leading-relaxed space-y-4 font-medium font-sans">
                    {selectedNews.content}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="p-5 bg-slate-900/30 border-t border-slate-800 flex justify-end">
                <button
                  onClick={() => setSelectedNews(null)}
                  className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-black rounded-xl transition-all cursor-pointer"
                >
                  Tutup Berita
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
