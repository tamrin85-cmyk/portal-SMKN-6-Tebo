/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Phone, Mail, ChevronRight } from 'lucide-react';
import { AppSettings } from '../types';

interface FooterProps {
  settings: AppSettings;
}

export default function Footer({ settings }: FooterProps) {
  return (
    <footer className="bg-brand-950 border-t border-slate-800/80 text-slate-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
        
        {/* Left Column - Brand Profile */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            {settings.logoImageUrl ? (
              <img 
                src={settings.logoImageUrl} 
                alt="Logo" 
                className="w-10 h-10 object-contain rounded-xl shadow-md bg-slate-900/30"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center font-black text-lg shadow-md">
                S6
              </div>
            )}
            <span className="text-white text-xl font-black tracking-wide">
              {settings.schoolName}
            </span>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-slate-400 font-semibold">
            Mewujudkan lembaga pendidikan vokasi tingkat menengah yang profesional, berakhlak mulia, berjiwa wirausaha tinggi, serta tangkas beradaptasi terhadap akselerasi sains dan teknologi global.
          </p>
        </div>

        {/* Middle Column - Contacts */}
        <div>
          <h3 className="text-white text-sm sm:text-base font-black mb-6 tracking-wider uppercase border-l-4 border-indigo-500 pl-3">
            Hubungi Kami
          </h3>
          <ul className="space-y-4 text-xs sm:text-sm font-semibold">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
              <span className="text-slate-300 leading-relaxed">{settings.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-vibrant-pink flex-shrink-0" />
              <span className="text-slate-300 font-mono">{settings.phone}</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-vibrant-cyan flex-shrink-0" />
              <span className="text-slate-300">{settings.email}</span>
            </li>
          </ul>
        </div>

        {/* Right Column - Secondary Links */}
        <div>
          <h3 className="text-white text-sm sm:text-base font-black mb-6 tracking-wider uppercase border-l-4 border-vibrant-pink pl-3">
            Tautan Internal
          </h3>
          <ul className="space-y-3.5 text-xs sm:text-sm font-semibold">
            <li>
              <a href="#hero" className="hover:text-vibrant-pink transition-colors flex items-center gap-2">
                <ChevronRight className="w-4 h-4 text-slate-600" /> Sistem Kelola Pembelajaran (LMS)
              </a>
            </li>
            <li>
              <a href="#hero" className="hover:text-vibrant-pink transition-colors flex items-center gap-2">
                <ChevronRight className="w-4 h-4 text-slate-600" /> Perpustakaan Literasi Elektronik
              </a>
            </li>
            <li>
              <a href="#hero" className="hover:text-vibrant-pink transition-colors flex items-center gap-2">
                <ChevronRight className="w-4 h-4 text-slate-600" /> Portal Jaringan Hubungan Alumni (BKK)
              </a>
            </li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-slate-800/60 text-[10px] sm:text-xs text-center font-bold text-slate-500">
        &copy; {new Date().getFullYear()} {settings.schoolName}. Hak Cipta Dilindungi. Dikembangkan Sebagai Portal Sekolah Terpadu Berkinerja Tinggi.
      </div>
    </footer>
  );
}
