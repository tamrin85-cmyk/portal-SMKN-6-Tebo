/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  initialSettings, initialMajors, initialStudents, 
  initialTeachers, initialNews, initialApplicants, initialUsers, initialOrgMembers
} from './data/initialData';
import { Student, Teacher, Major, News, SpmbApplicant, AppSettings, AdminUser, OrgMember } from './types';

// Modular Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Majors from './components/Majors';
import StrukturOrganisasi from './components/StrukturOrganisasi';
import NewsSection from './components/NewsSection';
import Footer from './components/Footer';
import SpmbBookModal from './components/SpmbBookModal';
import LoginModal from './components/LoginModal';
import AdminPortal from './components/AdminPortal';
import Toast, { ToastType } from './components/Toast';

export default function App() {
  // Navigation View State
  const [view, setView] = useState<'public' | 'admin'>('public');
  const [adminRole, setAdminRole] = useState<'super_admin' | 'spmb_admin' | null>(() => {
    const logged = localStorage.getItem('smk_admin_logged') === 'true';
    if (!logged) return null;
    const role = localStorage.getItem('smk_admin_role');
    return (role as 'super_admin' | 'spmb_admin') || 'super_admin';
  });
  const isAdminLoggedIn = adminRole !== null;

  // Popups States
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [spmbModalOpen, setSpmbModalOpen] = useState(false);
  const [spmbDefaultTab, setSpmbDefaultTab] = useState<'register' | 'check-status'>('register');

  // Core Persistent States
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('smk_settings');
    return saved ? JSON.parse(saved) : initialSettings;
  });

  const [majors, setMajors] = useState<Major[]>(() => {
    const saved = localStorage.getItem('smk_majors');
    return saved ? JSON.parse(saved) : initialMajors;
  });

  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('smk_students');
    return saved ? JSON.parse(saved) : initialStudents;
  });

  const [teachers, setTeachers] = useState<Teacher[]>(() => {
    const saved = localStorage.getItem('smk_teachers');
    return saved ? JSON.parse(saved) : initialTeachers;
  });

  const [news, setNews] = useState<News[]>(() => {
    const saved = localStorage.getItem('smk_news');
    return saved ? JSON.parse(saved) : initialNews;
  });

  const [applicants, setApplicants] = useState<SpmbApplicant[]>(() => {
    const saved = localStorage.getItem('smk_applicants');
    return saved ? JSON.parse(saved) : initialApplicants;
  });

  const [users, setUsers] = useState<AdminUser[]>(() => {
    const saved = localStorage.getItem('smk_users');
    return saved ? JSON.parse(saved) : initialUsers;
  });

  const [orgMembers, setOrgMembers] = useState<OrgMember[]>(() => {
    const saved = localStorage.getItem('smk_org_members');
    return saved ? JSON.parse(saved) : initialOrgMembers;
  });

  // Toasts Alert State
  const [toasts, setToasts] = useState<Array<{ id: string; message: string; type: ToastType }>>([]);

  const showToast = (message: string, type: ToastType) => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Sync state to localStorage on modification
  useEffect(() => {
    localStorage.setItem('smk_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('smk_majors', JSON.stringify(majors));
  }, [majors]);

  useEffect(() => {
    localStorage.setItem('smk_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('smk_teachers', JSON.stringify(teachers));
  }, [teachers]);

  useEffect(() => {
    localStorage.setItem('smk_news', JSON.stringify(news));
  }, [news]);

  useEffect(() => {
    localStorage.setItem('smk_applicants', JSON.stringify(applicants));
  }, [applicants]);

  useEffect(() => {
    localStorage.setItem('smk_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('smk_org_members', JSON.stringify(orgMembers));
  }, [orgMembers]);

  // Auth Handlers
  const handleAdminLoginSuccess = (role: 'super_admin' | 'spmb_admin') => {
    setAdminRole(role);
    localStorage.setItem('smk_admin_role', role);
    localStorage.setItem('smk_admin_logged', 'true');
    setView('admin');
  };

  const handleAdminLogout = () => {
    setAdminRole(null);
    localStorage.removeItem('smk_admin_role');
    localStorage.setItem('smk_admin_logged', 'false');
    setView('public');
    showToast('Sesi admin berakhir. Berhasil keluar.', 'info');
  };

  const handleAddApplicant = (newApplicant: SpmbApplicant) => {
    setApplicants(prev => [newApplicant, ...prev]);
  };

  const openSPMBWithTab = (tab: 'register' | 'check-status') => {
    setSpmbDefaultTab(tab);
    setSpmbModalOpen(true);
  };

  const handleOpenAdminPanel = () => {
    if (isAdminLoggedIn) {
      setView('admin');
      showToast('Sesi admin aktif! Dialihkan ke Panel Utama.', 'success');
    } else {
      setLoginModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen text-slate-100 antialiased font-sans bg-mesh overflow-x-hidden flex flex-col justify-between">
      
      {/* GLOBAL TOAST CONTAINER */}
      <div className="fixed top-5 right-5 z-[999] flex flex-col gap-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map(toast => (
            <Toast
              key={toast.id}
              id={toast.id}
              message={toast.message}
              type={toast.type}
              onClose={removeToast}
            />
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence mode="wait">
        {view === 'public' ? (
          /* ==================== PORTAL PUBLIK ==================== */
          <motion.div
            key="public-portal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex-1 flex flex-col justify-between"
          >
            {/* Navigation Bar */}
            <Navbar 
              settings={settings}
              onOpenSPMBBook={() => openSPMBWithTab('register')}
              onOpenLoginModal={handleOpenAdminPanel}
            />

            {/* Hero Banner Section */}
            <Hero 
              settings={settings}
              onOpenSPMBBook={() => openSPMBWithTab('register')}
              onOpenStatusChecker={() => openSPMBWithTab('check-status')}
            />

            {/* Quick Metrics Statistics Banner */}
            <Stats 
              studentsCount={students.length}
              teachersCount={teachers.length}
              majorsCount={majors.length}
            />

            {/* Program Keahlian (Jurusan) Showcase */}
            <Majors majors={majors} />

            {/* Struktur Organisasi SMKN 6 Tebo */}
            <StrukturOrganisasi members={orgMembers} settings={settings} />

            {/* Berita & Pengumuman */}
            <NewsSection news={news} />

            {/* Footer with dynamic settings metadata */}
            <Footer settings={settings} />

            {/* POPUP BUKU TERBUKA SPMB */}
            <AnimatePresence>
              {spmbModalOpen && (
                <SpmbBookModal
                  isOpen={spmbModalOpen}
                  onClose={() => setSpmbModalOpen(false)}
                  majors={majors}
                  applicants={applicants}
                  onAddApplicant={handleAddApplicant}
                  showToast={showToast}
                  defaultTab={spmbDefaultTab}
                />
              )}
            </AnimatePresence>

            {/* POPUP AUTHENTICATION LOGIN */}
            <AnimatePresence>
              {loginModalOpen && (
                <LoginModal
                  isOpen={loginModalOpen}
                  onClose={() => setLoginModalOpen(false)}
                  onLoginSuccess={handleAdminLoginSuccess}
                  showToast={showToast}
                  users={users}
                />
              )}
            </AnimatePresence>

          </motion.div>
        ) : (
          /* ==================== PORTAL ADMIN ==================== */
          <motion.div
            key="admin-portal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex-1 h-screen overflow-hidden"
          >
            <AdminPortal
              students={students}
              teachers={teachers}
              majors={majors}
              news={news}
              applicants={applicants}
              settings={settings}
              users={users}
              orgMembers={orgMembers}
              role={adminRole || 'super_admin'}
              onUpdateStudents={setStudents}
              onUpdateTeachers={setTeachers}
              onUpdateMajors={setMajors}
              onUpdateNews={setNews}
              onUpdateApplicants={setApplicants}
              onUpdateSettings={setSettings}
              onUpdateUsers={setUsers}
              onUpdateOrgMembers={setOrgMembers}
              onLogout={handleAdminLogout}
              showToast={showToast}
            />

            {/* Quick Link Floating Trigger back to public */}
            <button
              onClick={() => setView('public')}
              className="fixed bottom-6 right-6 px-4 py-2.5 bg-slate-900/90 hover:bg-slate-800 text-vibrant-cyan hover:text-white text-xs font-black rounded-xl border border-vibrant-cyan/25 hover:border-vibrant-cyan/40 transition-all flex items-center gap-1.5 shadow-2xl z-50 cursor-pointer"
            >
              Kembali ke Web Publik
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
