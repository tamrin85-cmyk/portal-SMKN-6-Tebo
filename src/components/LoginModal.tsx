/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { X, ShieldAlert, KeyRound, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { AdminUser } from '../types';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (role: 'super_admin' | 'spmb_admin') => void;
  showToast: (msg: string, type: 'success' | 'error' | 'info' | 'warning') => void;
  users?: AdminUser[];
}

export default function LoginModal({ isOpen, onClose, onLoginSuccess, showToast, users }: LoginModalProps) {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const matchedUser = users?.find(u => u.username === username && u.password === password);
    if (matchedUser) {
      const displayRole = matchedUser.role === 'super_admin' ? 'Super Admin' : 'Pengelola SPMB';
      showToast(`Autentikasi berhasil! Selamat datang, ${matchedUser.name} (${displayRole}).`, 'success');
      onLoginSuccess(matchedUser.role);
      onClose();
    } else if (username === 'admin' && password === 'admin123') {
      showToast('Autentikasi berhasil! Selamat datang di Panel Utama (Super Admin).', 'success');
      onLoginSuccess('super_admin');
      onClose();
    } else if (username === 'spmb' && password === 'spmb123') {
      showToast('Autentikasi berhasil! Selamat datang di Panel Pengelola SPMB.', 'success');
      onLoginSuccess('spmb_admin');
      onClose();
    } else {
      showToast('Kredensial salah! Harap cek username dan password.', 'error');
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[100] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: 'spring', duration: 0.5 }}
        className="glass-card rounded-3xl shadow-2xl w-full max-w-md p-8 relative border border-slate-800"
        id="modal-login-container"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-gradient-to-tr from-brand-600 to-vibrant-purple text-white rounded-2xl flex items-center justify-center font-extrabold text-2xl mx-auto mb-4 shadow-lg">
            S6
          </div>
          <h3 className="text-2xl font-black text-white flex items-center justify-center gap-2">
            <KeyRound className="w-6 h-6 text-vibrant-cyan" /> Login Admin
          </h3>
          <p className="text-xs text-slate-400 mt-1.5 font-medium">
            Gunakan kredensial default untuk memverifikasi prototipe
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-4 py-3 glass-input rounded-xl focus:outline-none text-sm font-medium"
              placeholder="admin"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 glass-input rounded-xl focus:outline-none text-sm font-medium"
              placeholder="••••••••"
            />
          </div>

          <div className="p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-xl text-[11px] text-slate-400 leading-relaxed space-y-2">
            <div className="flex gap-2 items-start">
              <ShieldAlert className="w-4 h-4 text-vibrant-amber flex-shrink-0 mt-0.5" />
              <span>
                Pilih Akun Demo (Klik untuk mengisi otomatis):
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1 font-mono">
              <button
                type="button"
                onClick={() => {
                  setUsername('admin');
                  setPassword('admin123');
                }}
                className="px-2 py-1 bg-slate-900/60 hover:bg-slate-800 rounded text-left border border-slate-800 hover:border-indigo-500/30 text-[10px] text-indigo-300 transition-all"
              >
                <div className="font-bold text-white text-[9px] uppercase tracking-wider mb-0.5">Super Admin</div>
                usr: admin <br/> pwd: admin123
              </button>
              <button
                type="button"
                onClick={() => {
                  setUsername('spmb');
                  setPassword('spmb123');
                }}
                className="px-2 py-1 bg-slate-900/60 hover:bg-slate-800 rounded text-left border border-slate-800 hover:border-vibrant-pink/30 text-[10px] text-vibrant-pink transition-all"
              >
                <div className="font-bold text-white text-[9px] uppercase tracking-wider mb-0.5">Petugas SPMB</div>
                usr: spmb <br/> pwd: spmb123
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 mt-2 bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-500 hover:to-brand-600 text-white font-bold rounded-xl shadow-lg hover:shadow-indigo-500/20 transition-all border border-indigo-400/20 text-sm flex items-center justify-center gap-2"
          >
            <UserCheck className="w-4 h-4" /> Autentikasi Sekarang
          </button>
        </form>
      </motion.div>
    </div>
  );
}
