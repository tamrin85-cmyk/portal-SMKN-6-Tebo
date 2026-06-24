/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { OrgMember, AppSettings } from '../types';
import { Users, Shield, Award, UsersRound, Star, Sparkles } from 'lucide-react';

interface StrukturOrganisasiProps {
  members: OrgMember[];
  settings?: AppSettings;
}

export default function StrukturOrganisasi({ members, settings }: StrukturOrganisasiProps) {
  const [activeTab, setActiveTab] = useState<'semua' | 'pimpinan' | 'kaprog' | 'pembina_rohis'>('semua');

  // Sort members by orderIndex
  const sortedMembers = [...members].sort((a, b) => a.orderIndex - b.orderIndex);

  // Group members dynamically
  const categories = {
    kepala: sortedMembers.filter(m => m.category === 'kepala'),
    wakil: sortedMembers.filter(m => m.category === 'wakil'),
    kaprog: sortedMembers.filter(m => m.category === 'kaprog'),
    pembina_rohis: sortedMembers.filter(m => m.category === 'pembina' || m.category === 'rohis'),
    lainnya: sortedMembers.filter(m => m.category === 'staf' || m.category === 'lainnya'),
  };

  // Tabs for easy navigation
  const tabs = [
    { id: 'semua', label: 'Semua Struktur', icon: <Users className="w-4 h-4" /> },
    { id: 'pimpinan', label: 'Pimpinan & Waka', icon: <Shield className="w-4 h-4" /> },
    { id: 'kaprog', label: 'Ketua Jurusan', icon: <Award className="w-4 h-4" /> },
    { id: 'pembina_rohis', label: 'Pembina & Kesiswaan', icon: <UsersRound className="w-4 h-4" /> },
  ];

  const getFilteredMembers = () => {
    switch (activeTab) {
      case 'pimpinan':
        return [...categories.kepala, ...categories.wakil];
      case 'kaprog':
        return categories.kaprog;
      case 'pembina_rohis':
        return categories.pembina_rohis;
      default:
        return sortedMembers;
    }
  };

  const filteredList = getFilteredMembers();

  // Category labels helper
  const getCategoryBadge = (cat: string) => {
    switch (cat) {
      case 'kepala':
        return 'Pimpinan Utama';
      case 'wakil':
        return 'Wakil Kepala';
      case 'kaprog':
        return 'Ketua Jurusan';
      case 'pembina':
        return 'Pembina OSIS';
      case 'rohis':
        return 'Pembina Rohis';
      case 'staf':
        return 'Staf Administrasi';
      default:
        return 'Struktur Organisasi';
    }
  };

  // Color mappings for border gradients based on category
  const getCategoryStyles = (cat: string) => {
    switch (cat) {
      case 'kepala':
        return 'border-vibrant-pink/40 bg-gradient-to-b from-vibrant-pink/10 to-slate-950/90 shadow-vibrant-pink/5';
      case 'wakil':
        return 'border-vibrant-cyan/30 bg-gradient-to-b from-vibrant-cyan/5 to-slate-950/90 shadow-vibrant-cyan/5';
      case 'kaprog':
        return 'border-indigo-500/30 bg-gradient-to-b from-indigo-500/5 to-slate-950/90 shadow-indigo-500/5';
      default:
        return 'border-slate-800 bg-slate-950/95 shadow-black/50';
    }
  };

  return (
    <section id="struktur" className="py-24 bg-brand-950/10 relative border-t border-b border-slate-900/60">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-vibrant-cyan/10 rounded-full border border-vibrant-cyan/20"
          >
            <Sparkles className="w-3.5 h-3.5 text-vibrant-cyan" />
            <span className="text-[10px] font-black text-vibrant-cyan uppercase tracking-widest font-mono">Manajemen Sekolah</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            {settings?.strukturTitle || 'Struktur Organisasi SMKN 6 Tebo'}
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto font-medium text-xs sm:text-sm">
            {settings?.strukturSubtitle || 'Sinergi pendidik profesional dan staf ahli berkomitmen mendampingi siswa meraih keahlian vokasional unggul untuk masa depan gemilang.'}
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer border ${
                activeTab === tab.id
                  ? 'bg-indigo-600/25 text-white border-indigo-500/50 shadow-md shadow-indigo-500/5'
                  : 'bg-slate-900/40 text-slate-400 border-slate-800/80 hover:border-slate-700 hover:text-slate-250'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Members Cards Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredList.map((member) => (
              <motion.div
                layout
                key={member.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className={`glass-card rounded-2xl p-5 border flex flex-col items-center text-center group hover:scale-[1.02] active:scale-[0.99] transition-all duration-300 relative overflow-hidden ${getCategoryStyles(member.category)}`}
              >
                {/* Visual Category tag */}
                <span className={`absolute top-3 right-3 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${
                  member.category === 'kepala' 
                    ? 'bg-vibrant-pink/10 text-vibrant-pink border border-vibrant-pink/20'
                    : member.category === 'wakil'
                    ? 'bg-vibrant-cyan/10 text-vibrant-cyan border border-vibrant-cyan/20'
                    : member.category === 'kaprog'
                    ? 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20'
                    : 'bg-slate-900/80 text-slate-400 border border-slate-800'
                }`}>
                  {getCategoryBadge(member.category)}
                </span>

                {/* Profile Image Wrapper */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden p-1 bg-gradient-to-tr from-slate-800 via-indigo-500/20 to-slate-800 group-hover:from-indigo-500 group-hover:to-vibrant-purple transition-all duration-300 shadow-xl mb-4 relative flex-shrink-0">
                  <div className="w-full h-full rounded-full overflow-hidden bg-slate-900">
                    {member.imageUrl ? (
                      <img 
                        src={member.imageUrl} 
                        alt={member.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-slate-900 text-slate-500 font-black text-2xl">
                        {member.name.charAt(0)}
                      </div>
                    )}
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-1 z-10 w-full">
                  <h3 className="text-sm sm:text-base font-extrabold text-white group-hover:text-vibrant-cyan transition-colors truncate-2-lines line-clamp-2 min-h-[44px] flex items-center justify-center">
                    {member.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-400 font-bold uppercase tracking-wider font-mono">
                    {member.role}
                  </p>
                </div>

                {/* Decorative Accent */}
                <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent group-hover:via-indigo-500 transition-all duration-300"></div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredList.length === 0 && (
          <div className="text-center py-16 border border-dashed border-slate-800 rounded-3xl bg-slate-900/10">
            <p className="text-slate-500 font-bold text-sm">Tidak ada data anggota struktur organisasi.</p>
          </div>
        )}

      </div>
    </section>
  );
}
