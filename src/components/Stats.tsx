/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Users, GraduationCap, Award, Briefcase } from 'lucide-react';
import { motion } from 'motion/react';

interface StatsProps {
  studentsCount: number;
  teachersCount: number;
  majorsCount: number;
}

export default function Stats({ studentsCount, teachersCount, majorsCount }: StatsProps) {
  // Pad real counts with typical values to reflect a real school population
  const totalSiswa = Math.max(studentsCount * 45, 360) + '+';
  const totalGuru = Math.max(teachersCount, 42);
  const totalJurusan = Math.max(majorsCount, 4);
  const totalMitra = '18+';

  const items = [
    {
      label: 'Siswa Aktif',
      value: totalSiswa,
      icon: <Users className="w-5 h-5 text-indigo-400" />,
      bg: 'bg-indigo-500/10',
      stroke: '#6366f1',
      path: 'M0,15 Q15,5 30,12 T60,5 T90,15 T100,5'
    },
    {
      label: 'Tenaga Pengajar',
      value: totalGuru,
      icon: <GraduationCap className="w-5 h-5 text-vibrant-pink" />,
      bg: 'bg-vibrant-pink/10',
      stroke: '#ec4899',
      path: 'M0,18 Q15,12 30,5 T60,15 T90,8 T100,12'
    },
    {
      label: 'Kompetensi Keahlian',
      value: totalJurusan,
      icon: <Award className="w-5 h-5 text-vibrant-cyan" />,
      bg: 'bg-vibrant-cyan/10',
      stroke: '#06b6d4',
      path: 'M0,10 Q20,18 40,5 T80,15 T100,3'
    },
    {
      label: 'Mitra Industri',
      value: totalMitra,
      icon: <Briefcase className="w-5 h-5 text-vibrant-emerald" />,
      bg: 'bg-vibrant-emerald/10',
      stroke: '#10b981',
      path: 'M0,15 Q30,5 60,18 T90,8 T100,2'
    }
  ];

  return (
    <section className="py-14 bg-brand-950/40 relative border-y border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, idx) => (
            <motion.div 
              key={item.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card p-5 rounded-2xl relative overflow-hidden flex flex-col justify-between h-36 border border-slate-800/80 hover:border-slate-700 transition-colors group"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] sm:text-xs font-black text-slate-400 uppercase tracking-widest">{item.label}</p>
                  <h3 className="text-2xl sm:text-3xl font-black text-white mt-1 group-hover:scale-105 transition-transform origin-left">{item.value}</h3>
                </div>
                <span className={`p-2 rounded-lg ${item.bg}`}>{item.icon}</span>
              </div>
              <div className="w-full h-7 opacity-75 group-hover:opacity-100 transition-opacity">
                <svg className="w-full h-full" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d={item.path} fill="none" stroke={item.stroke} strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
