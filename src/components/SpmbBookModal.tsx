/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect, FormEvent, ChangeEvent } from 'react';
import { 
  X, UserPlus, Users, BookOpen, Upload, FileText, CheckCircle, 
  Search, Printer, AlertCircle, Sparkles, Navigation, LayoutDashboard, BarChart3, Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Major, SpmbApplicant } from '../types';
import jsPDF from 'jspdf';

interface SpmbBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  majors: Major[];
  applicants: SpmbApplicant[];
  onAddApplicant: (applicant: SpmbApplicant) => void;
  showToast: (msg: string, type: 'success' | 'error' | 'info' | 'warning') => void;
  defaultTab?: 'register' | 'check-status' | 'dashboard';
}

export default function SpmbBookModal({ 
  isOpen, 
  onClose, 
  majors, 
  applicants, 
  onAddApplicant, 
  showToast,
  defaultTab = 'register'
}: SpmbBookModalProps) {
  const [activeMode, setActiveMode] = useState<'register' | 'check-status' | 'dashboard'>(defaultTab);

  // Dashboard filtering states
  const [dbSearch, setDbSearch] = useState('');
  const [dbMajor, setDbMajor] = useState('all');
  const [dbStatus, setDbStatus] = useState('all');

  useEffect(() => {
    if (isOpen) {
      setActiveMode(defaultTab);
    }
  }, [isOpen, defaultTab]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchedApplicant, setSearchedApplicant] = useState<SpmbApplicant | null>(null);

  // Form Fields
  const [nama, setNama] = useState('');
  const [nik, setNik] = useState('');
  const [nisn, setNisn] = useState('');
  const [asal, setAsal] = useState('');
  const [agama, setAgama] = useState('');
  const [wa, setWa] = useState('');
  
  const [namaAyah, setNamaAyah] = useState('');
  const [pekerjaanAyah, setPekerjaanAyah] = useState('');
  const [namaIbu, setNamaIbu] = useState('');
  const [pekerjaanIbu, setPekerjaanIbu] = useState('');

  const [major1, setMajor1] = useState('');
  const [major2, setMajor2] = useState('');
  const [alamat, setAlamat] = useState('');

  // File Upload states (Base64)
  const [photo, setPhoto] = useState<string>('');
  const [photoName, setPhotoName] = useState('');
  const [doc, setDoc] = useState<string>('');
  const [docName, setDocName] = useState('');
  
  // New documents
  const [kk, setKk] = useState<string>('');
  const [kkName, setKkName] = useState('');
  const [tka, setTka] = useState<string>('');
  const [tkaName, setTkaName] = useState('');
  const [akta, setAkta] = useState<string>('');
  const [aktaName, setAktaName] = useState('');
  const [kip, setKip] = useState<string>('');
  const [kipName, setKipName] = useState('');

  const photoInputRef = useRef<HTMLInputElement>(null);
  const docInputRef = useRef<HTMLInputElement>(null);
  const kkInputRef = useRef<HTMLInputElement>(null);
  const tkaInputRef = useRef<HTMLInputElement>(null);
  const aktaInputRef = useRef<HTMLInputElement>(null);
  const kipInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  // File Reader helper
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>, type: 'photo' | 'doc' | 'kk' | 'tka' | 'akta' | 'kip') => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      showToast('Ukuran file maksimal adalah 2MB!', 'warning');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        if (type === 'photo') {
          setPhoto(reader.result);
          setPhotoName(file.name);
          showToast('Pas foto berhasil diunggah!', 'success');
        } else if (type === 'doc') {
          setDoc(reader.result);
          setDocName(file.name);
          showToast('Dokumen SKL/Ijazah berhasil diunggah!', 'success');
        } else if (type === 'kk') {
          setKk(reader.result);
          setKkName(file.name);
          showToast('Berkas Kartu Keluarga (KK) berhasil diunggah!', 'success');
        } else if (type === 'tka') {
          setTka(reader.result);
          setTkaName(file.name);
          showToast('Berkas Sertifikat TKA berhasil diunggah!', 'success');
        } else if (type === 'akta') {
          setAkta(reader.result);
          setAktaName(file.name);
          showToast('Berkas Akta Kelahiran berhasil diunggah!', 'success');
        } else if (type === 'kip') {
          setKip(reader.result);
          setKipName(file.name);
          showToast('Berkas KIP berhasil diunggah!', 'success');
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setNama('');
    setNik('');
    setNisn('');
    setAsal('');
    setAgama('');
    setWa('');
    setNamaAyah('');
    setPekerjaanAyah('');
    setNamaIbu('');
    setPekerjaanIbu('');
    setMajor1('');
    setMajor2('');
    setAlamat('');
    setPhoto('');
    setPhotoName('');
    setDoc('');
    setDocName('');
    setKk('');
    setKkName('');
    setTka('');
    setTkaName('');
    setAkta('');
    setAktaName('');
    setKip('');
    setKipName('');
  };

  const handleRegisterSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!major1) {
      showToast('Harap pilih Jurusan Pilihan Utama!', 'warning');
      return;
    }
    if (major1 === major2) {
      showToast('Pilihan Jurusan 1 dan Pilihan Jurusan 2 tidak boleh sama!', 'warning');
      return;
    }
    if (!photo) {
      showToast('Harap unggah Pas Foto berwarna Anda!', 'warning');
      return;
    }
    if (!doc) {
      showToast('Harap unggah berkas Scan SKL / Ijazah SMP!', 'warning');
      return;
    }
    if (!kk) {
      showToast('Harap unggah berkas Scan Kartu Keluarga (KK)!', 'warning');
      return;
    }
    if (!akta) {
      showToast('Harap unggah berkas Scan Akta Kelahiran!', 'warning');
      return;
    }

    const newId = `SPMB-2026-${String(applicants.length + 1).padStart(3, '0')}`;
    const newApplicant: SpmbApplicant = {
      id: newId,
      name: nama,
      nik,
      nisn,
      originSchool: asal,
      religion: agama,
      whatsapp: wa,
      fatherName: namaAyah,
      fatherJob: pekerjaanAyah,
      motherName: namaIbu,
      motherJob: pekerjaanIbu,
      majorId1: major1,
      majorId2: major2 || '',
      address: alamat,
      photoUrl: photo,
      documentUrl: doc,
      kkUrl: kk,
      tkaUrl: tka || undefined,
      aktaUrl: akta,
      kipUrl: kip || undefined,
      status: 'Diproses',
      adminNotes: 'Berkas pendaftaran berhasil dikirim dan sedang menunggu antrean verifikasi oleh Panitia SPMB.',
      createdAt: new Date().toISOString()
    };

    onAddApplicant(newApplicant);
    showToast(`Pendaftaran Berhasil! Kode Berkas Anda: ${newId}`, 'success');
    
    // Switch to status page to show receipt
    setSearchQuery(newId);
    setSearchedApplicant(newApplicant);
    setActiveMode('check-status');
    resetForm();
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      showToast('Harap masukkan NISN, NIK, atau Kode Berkas pendaftaran!', 'warning');
      return;
    }

    const cleanedQuery = searchQuery.trim().toLowerCase();
    const result = applicants.find(
      app => app.id.toLowerCase() === cleanedQuery || 
             app.nisn === cleanedQuery || 
             app.nik === cleanedQuery
    );

    if (result) {
      setSearchedApplicant(result);
      showToast('Data pendaftaran ditemukan!', 'success');
    } else {
      setSearchedApplicant(null);
      showToast('Data pendaftaran tidak ditemukan. Periksa kembali input Anda!', 'error');
    }
  };

  const generateCardPDF = (app: SpmbApplicant) => {
    try {
      const docPdf = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4'
      });

      const m1 = majors.find(m => m.id === app.majorId1)?.name || '-';
      const m2 = majors.find(m => m.id === app.majorId2)?.name || 'Tidak ada';

      // Design styling
      docPdf.setFillColor(11, 10, 31); // brand-950 dark navy
      docPdf.rect(0, 0, 210, 45, 'F');

      // School title
      docPdf.setTextColor(255, 255, 255);
      docPdf.setFont('helvetica', 'bold');
      docPdf.setFontSize(22);
      docPdf.text('SMK NEGERI 6 TEBO', 20, 20);
      
      docPdf.setFontSize(10);
      docPdf.setFont('helvetica', 'normal');
      docPdf.setTextColor(190, 190, 230);
      docPdf.text('KARTU BUKTI PENDAFTARAN SELEKSI PENERIMAAN MURID BARU (SPMB) 2026/2027', 20, 28);
      docPdf.text('Jl. Raya Lintas Sumatera KM. 12, Tebo, Jambi | info@smkn6tebo.sch.id', 20, 34);

      // Line spacer
      docPdf.setDrawColor(99, 102, 241);
      docPdf.setLineWidth(1.5);
      docPdf.line(0, 45, 210, 45);

      // Main content
      docPdf.setTextColor(30, 30, 50);
      docPdf.setFontSize(12);
      docPdf.setFont('helvetica', 'bold');
      docPdf.text('I. DETAIL PENDAFTARAN', 20, 60);

      docPdf.setFont('helvetica', 'normal');
      docPdf.setFontSize(10);

      const items = [
        ['Kode Pendaftaran', `: ${app.id}`],
        ['Nama Lengkap', `: ${app.name}`],
        ['NISN SMP', `: ${app.nisn}`],
        ['NIK Pemohon', `: ${app.nik}`],
        ['Asal Sekolah', `: ${app.originSchool}`],
        ['Pilihan Jurusan 1', `: ${m1}`],
        ['Pilihan Jurusan 2', `: ${m2}`],
        ['No. WhatsApp', `: ${app.whatsapp}`],
        ['Alamat Rumah', `: ${app.address}`],
        ['Status Berkas', `: ${app.status.toUpperCase()}`],
      ];

      let currentY = 68;
      items.forEach(([label, val]) => {
        docPdf.setFont('helvetica', 'bold');
        docPdf.text(label, 25, currentY);
        docPdf.setFont('helvetica', 'normal');
        docPdf.text(val, 65, currentY);
        currentY += 7.5;
      });

      // Status box
      docPdf.setFillColor(245, 247, 250);
      docPdf.rect(20, 148, 170, 35, 'F');
      docPdf.setDrawColor(220, 224, 230);
      docPdf.setLineWidth(0.5);
      docPdf.rect(20, 148, 170, 35, 'D');

      docPdf.setFont('helvetica', 'bold');
      docPdf.setTextColor(79, 70, 229);
      docPdf.text('CATATAN PANITIA SELEKSI:', 25, 155);
      docPdf.setTextColor(60, 60, 80);
      docPdf.setFont('helvetica', 'normal');
      
      // Wrap note text
      const splitNotes = docPdf.splitTextToSize(app.adminNotes || 'Berkas dalam tahap verifikasi panitia.', 160);
      docPdf.text(splitNotes, 25, 162);

      // Signatures
      docPdf.setTextColor(30, 30, 50);
      docPdf.setFont('helvetica', 'normal');
      docPdf.text('Tebo, ' + new Date(app.createdAt).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' }), 140, 210);
      docPdf.text('Panitia Penerimaan SPMB', 140, 216);
      docPdf.setFont('helvetica', 'bold');
      docPdf.text('H. Suhardi, S.Pd., M.Si.', 140, 240);
      docPdf.setFont('helvetica', 'normal');
      docPdf.text('NIP. 197412122002011004', 140, 245);

      // Footer
      docPdf.setFontSize(8);
      docPdf.setTextColor(150, 150, 150);
      docPdf.text('* Bawa lembar cetak ini beserta berkas fisik asli saat melakukan verifikasi ulang di kampus SMKN 6 Tebo.', 20, 275);

      docPdf.save(`KARTU_SPMB_${app.id}.pdf`);
      showToast('Unduhan bukti pendaftaran PDF berhasil dimulai!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Gagal mencetak bukti pendaftaran PDF.', 'error');
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-lg z-[100] flex items-center justify-center p-4 book-wrapper overflow-y-auto">
      <div className="w-full max-w-5xl rounded-3xl relative flex flex-col min-h-[90vh] my-8">
        
        {/* Toggle Mode Navigation (Header) */}
        <div className="flex justify-between items-center bg-slate-900 px-6 py-4 rounded-t-3xl border-b border-slate-800">
          <div className="flex flex-wrap gap-2.5 sm:gap-4">
            <button
              onClick={() => setActiveMode('register')}
              className={`px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center gap-2 ${
                activeMode === 'register' 
                  ? 'bg-gradient-to-r from-indigo-600 to-vibrant-purple text-white shadow-md' 
                  : 'bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              <UserPlus className="w-4 h-4" /> I. Buku Pendaftaran
            </button>
            <button
              onClick={() => setActiveMode('check-status')}
              className={`px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center gap-2 ${
                activeMode === 'check-status' 
                  ? 'bg-gradient-to-r from-indigo-600 to-vibrant-purple text-white shadow-md' 
                  : 'bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              <Search className="w-4 h-4" /> II. Status Berkas
            </button>
            <button
              onClick={() => setActiveMode('dashboard')}
              className={`px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center gap-2 ${
                activeMode === 'dashboard' 
                  ? 'bg-gradient-to-r from-indigo-600 to-vibrant-purple text-white shadow-md' 
                  : 'bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" /> III. Dasbor Hasil
            </button>
          </div>
          
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer shadow-md border border-slate-700/50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Body content based on Mode */}
        {activeMode === 'register' ? (
          /* ==================== FORMULIR PENDAFTARAN BUKU 3D ==================== */
          <div className="book-container flex-1 w-full relative flex flex-col md:flex-row min-h-[75vh] overflow-hidden rounded-b-3xl">
            
            {/* Book Spine Overlay (For realism) */}
            <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -ml-[14px] w-[28px] book-spine z-40 pointer-events-none"></div>

            <form onSubmit={handleRegisterSubmit} className="w-full flex flex-col md:flex-row">
              
              {/* PAGE LEFT: Personal & Parent Data */}
              <div className="flex-1 p-6 md:p-10 bg-[#fbf9f4] flex flex-col justify-between text-[#3a2213] md:border-r border-slate-300/30">
                <div className="space-y-6">
                  <div className="flex justify-between items-center border-b border-[#3a2213]/15 pb-3">
                    <span className="text-[10px] font-black text-[#9c592a] uppercase tracking-wider font-mono flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" /> Buku Pendaftaran | Hal. 1
                    </span>
                    <span className="text-xs text-[#6e4e37] font-serif italic">SMK Negeri 6 Tebo</span>
                  </div>

                  {/* Section I: Data Diri */}
                  <div>
                    <h4 className="text-lg font-black text-[#4a2e1c] font-serif mb-4 flex items-center gap-2 border-b border-[#3a2213]/10 pb-2">
                      <UserPlus className="w-5 h-5 text-[#9c592a]" /> I. Identitas Calon Siswa
                    </h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-[#5c3e2b] uppercase tracking-wide mb-1">
                          Nama Lengkap <span className="text-vibrant-rose">*</span>
                        </label>
                        <input
                          type="text"
                          value={nama}
                          onChange={(e) => setNama(e.target.value)}
                          required
                          className="w-full px-3 py-2 bg-white/70 border border-[#4a2e1c]/20 rounded-lg focus:ring-2 focus:ring-[#9c592a]/20 focus:border-[#9c592a] text-xs font-semibold outline-none text-[#2d1b10]"
                          placeholder="Andi Pratama"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#5c3e2b] uppercase tracking-wide mb-1">
                          NIK (16 Digit) <span className="text-vibrant-rose">*</span>
                        </label>
                        <input
                          type="text"
                          value={nik}
                          onChange={(e) => setNik(e.target.value.replace(/\D/g, '').slice(0, 16))}
                          required
                          pattern="\d{16}"
                          className="w-full px-3 py-2 bg-white/70 border border-[#4a2e1c]/20 rounded-lg focus:ring-2 focus:ring-[#9c592a]/20 focus:border-[#9c592a] text-xs font-mono outline-none text-[#2d1b10]"
                          placeholder="1509xxxxxxxxxxxx"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#5c3e2b] uppercase tracking-wide mb-1">
                          NISN SMP (10 Digit) <span className="text-vibrant-rose">*</span>
                        </label>
                        <input
                          type="text"
                          value={nisn}
                          onChange={(e) => setNisn(e.target.value.replace(/\D/g, '').slice(0, 10))}
                          required
                          pattern="\d{10}"
                          className="w-full px-3 py-2 bg-white/70 border border-[#4a2e1c]/20 rounded-lg focus:ring-2 focus:ring-[#9c592a]/20 focus:border-[#9c592a] text-xs font-mono outline-none text-[#2d1b10]"
                          placeholder="010xxxxxxx"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#5c3e2b] uppercase tracking-wide mb-1">
                          Asal Sekolah SMP <span className="text-vibrant-rose">*</span>
                        </label>
                        <input
                          type="text"
                          value={asal}
                          onChange={(e) => setAsal(e.target.value)}
                          required
                          className="w-full px-3 py-2 bg-white/70 border border-[#4a2e1c]/20 rounded-lg focus:ring-2 focus:ring-[#9c592a]/20 focus:border-[#9c592a] text-xs font-semibold outline-none text-[#2d1b10]"
                          placeholder="SMPN 1 Tebo"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#5c3e2b] uppercase tracking-wide mb-1">
                          Agama <span className="text-vibrant-rose">*</span>
                        </label>
                        <select
                          value={agama}
                          onChange={(e) => setAgama(e.target.value)}
                          required
                          className="w-full px-3 py-2 bg-white/70 border border-[#4a2e1c]/20 rounded-lg focus:ring-2 focus:ring-[#9c592a]/20 focus:border-[#9c592a] text-xs font-semibold outline-none text-[#2d1b10]"
                        >
                          <option value="">-- Pilih --</option>
                          <option value="Islam">Islam</option>
                          <option value="Kristen">Kristen Protestan</option>
                          <option value="Katolik">Katolik</option>
                          <option value="Hindu">Hindu</option>
                          <option value="Buddha">Buddha</option>
                          <option value="Khonghucu">Khonghucu</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#5c3e2b] uppercase tracking-wide mb-1">
                          No. WhatsApp Aktif <span className="text-vibrant-rose">*</span>
                        </label>
                        <input
                          type="tel"
                          value={wa}
                          onChange={(e) => setWa(e.target.value.replace(/[^\d+]/g, ''))}
                          required
                          className="w-full px-3 py-2 bg-white/70 border border-[#4a2e1c]/20 rounded-lg focus:ring-2 focus:ring-[#9c592a]/20 focus:border-[#9c592a] text-xs font-semibold outline-none text-[#2d1b10]"
                          placeholder="0812xxxxxxxx"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section II: Data Orang Tua */}
                  <div className="pt-2">
                    <h4 className="text-lg font-black text-[#4a2e1c] font-serif mb-4 flex items-center gap-2 border-b border-[#3a2213]/10 pb-2">
                      <Users className="w-5 h-5 text-[#9c592a]" /> II. Data Orang Tua / Wali
                    </h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-[#5c3e2b] uppercase tracking-wide mb-1">
                          Nama Ayah Kandung <span className="text-vibrant-rose">*</span>
                        </label>
                        <input
                          type="text"
                          value={namaAyah}
                          onChange={(e) => setNamaAyah(e.target.value)}
                          required
                          className="w-full px-3 py-2 bg-white/70 border border-[#4a2e1c]/20 rounded-lg focus:ring-2 focus:ring-[#9c592a]/20 focus:border-[#9c592a] text-xs font-semibold outline-none text-[#2d1b10]"
                          placeholder="Nama Ayah"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#5c3e2b] uppercase tracking-wide mb-1">
                          Pekerjaan Ayah <span className="text-vibrant-rose">*</span>
                        </label>
                        <input
                          type="text"
                          value={pekerjaanAyah}
                          onChange={(e) => setPekerjaanAyah(e.target.value)}
                          required
                          className="w-full px-3 py-2 bg-white/70 border border-[#4a2e1c]/20 rounded-lg focus:ring-2 focus:ring-[#9c592a]/20 focus:border-[#9c592a] text-xs font-semibold outline-none text-[#2d1b10]"
                          placeholder="Misal: Wiraswasta, PNS"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#5c3e2b] uppercase tracking-wide mb-1">
                          Nama Ibu Kandung <span className="text-vibrant-rose">*</span>
                        </label>
                        <input
                          type="text"
                          value={namaIbu}
                          onChange={(e) => setNamaIbu(e.target.value)}
                          required
                          className="w-full px-3 py-2 bg-white/70 border border-[#4a2e1c]/20 rounded-lg focus:ring-2 focus:ring-[#9c592a]/20 focus:border-[#9c592a] text-xs font-semibold outline-none text-[#2d1b10]"
                          placeholder="Nama Ibu"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#5c3e2b] uppercase tracking-wide mb-1">
                          Pekerjaan Ibu <span className="text-vibrant-rose">*</span>
                        </label>
                        <input
                          type="text"
                          value={pekerjaanIbu}
                          onChange={(e) => setPekerjaanIbu(e.target.value)}
                          required
                          className="w-full px-3 py-2 bg-white/70 border border-[#4a2e1c]/20 rounded-lg focus:ring-2 focus:ring-[#9c592a]/20 focus:border-[#9c592a] text-xs font-semibold outline-none text-[#2d1b10]"
                          placeholder="Misal: IRT, Guru"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* PAGE RIGHT: Majors & Documents Upload */}
              <div className="flex-1 p-6 md:p-10 bg-[#fbf9f4] flex flex-col justify-between text-[#3a2213]">
                <div className="space-y-6">
                  <div className="flex justify-between items-center border-b border-[#3a2213]/15 pb-3">
                    <span className="text-xs text-[#6e4e37] font-serif italic">SMK Negeri 6 Tebo</span>
                    <span className="text-[10px] font-black text-[#9c592a] uppercase tracking-wider font-mono flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" /> Buku Pendaftaran | Hal. 2
                    </span>
                  </div>

                  {/* Section III: Pilihan Jurusan */}
                  <div>
                    <h4 className="text-lg font-black text-[#4a2e1c] font-serif mb-4 flex items-center gap-2 border-b border-[#3a2213]/10 pb-2">
                      <Sparkles className="w-5 h-5 text-[#9c592a]" /> III. Konsentrasi Keahlian
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-[10px] font-bold text-[#5c3e2b] uppercase tracking-wide mb-1">
                          Pilihan Jurusan 1 <span className="text-vibrant-rose">*</span>
                        </label>
                        <select
                          value={major1}
                          onChange={(e) => {
                            const val = e.target.value;
                            setMajor1(val);
                            if (val && val === major2) {
                              setMajor2('');
                            }
                          }}
                          required
                          className="w-full px-3 py-2 bg-white/70 border border-[#4a2e1c]/20 rounded-lg focus:ring-2 focus:ring-[#9c592a]/20 focus:border-[#9c592a] text-xs font-semibold outline-none text-[#2d1b10]"
                        >
                          <option value="">-- Pilih Utama --</option>
                          {majors.map(m => (
                            <option key={m.id} value={m.id}>{m.name} ({m.code})</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#5c3e2b] uppercase tracking-wide mb-1">
                          Pilihan Jurusan 2 (Opsional)
                        </label>
                        <select
                          value={major2}
                          onChange={(e) => setMajor2(e.target.value)}
                          className="w-full px-3 py-2 bg-white/70 border border-[#4a2e1c]/20 rounded-lg focus:ring-2 focus:ring-[#9c592a]/20 focus:border-[#9c592a] text-xs font-semibold outline-none text-[#2d1b10]"
                        >
                          <option value="">-- Pilih Cadangan --</option>
                          {majors.map(m => (
                            <option key={m.id} value={m.id} disabled={m.id === major1}>
                              {m.name} ({m.code}) {m.id === major1 ? '🔒 (Dipilih di Pilihan 1)' : ''}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#5c3e2b] uppercase tracking-wide mb-1">
                        Alamat Rumah Lengkap <span className="text-vibrant-rose">*</span>
                      </label>
                      <textarea
                        value={alamat}
                        onChange={(e) => setAlamat(e.target.value)}
                        required
                        rows={2}
                        className="w-full px-3 py-2 bg-white/70 border border-[#4a2e1c]/20 rounded-lg focus:ring-2 focus:ring-[#9c592a]/20 focus:border-[#9c592a] text-xs font-semibold outline-none text-[#2d1b10] resize-none"
                        placeholder="Tuliskan nama jalan, dusun, desa, RT/RW, dan kecamatan..."
                      />
                    </div>
                  </div>

                  {/* Section IV: Berkas Lampiran */}
                  <div>
                    <h4 className="text-lg font-black text-[#4a2e1c] font-serif mb-4 flex items-center gap-2 border-b border-[#3a2213]/10 pb-2">
                      <Upload className="w-5 h-5 text-[#9c592a]" /> IV. Unggah Berkas Persyaratan
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-1">
                      {/* Photo Upload */}
                      <div 
                        onClick={() => photoInputRef.current?.click()}
                        className="p-3 bg-white/50 border border-dashed border-[#4a2e1c]/30 rounded-xl flex flex-col items-center justify-center text-center cursor-pointer hover:bg-[#9c592a]/5 transition-colors group h-24"
                      >
                        <input
                          type="file"
                          ref={photoInputRef}
                          className="hidden"
                          accept="image/*"
                          onChange={(e) => handleFileChange(e, 'photo')}
                        />
                        {photo ? (
                          <div className="flex flex-col items-center gap-1">
                            <CheckCircle className="w-6 h-6 text-emerald-600" />
                            <span className="text-[10px] font-bold text-[#4a2e1c] truncate max-w-[130px]">{photoName}</span>
                            <span className="text-[9px] text-[#9c592a] font-bold">Ganti Pas Foto</span>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center gap-1">
                            <Upload className="w-5 h-5 text-[#9c592a] group-hover:scale-110 transition-transform" />
                            <span className="text-[10px] font-extrabold text-[#5c3e2b] uppercase tracking-wider">Pas Foto Berwarna *</span>
                            <span className="text-[9px] text-slate-500 text-[8px]">Maks. 2MB (Gambar)</span>
                          </div>
                        )}
                      </div>

                      {/* Documents Upload (Ijazah) */}
                      <div 
                        onClick={() => docInputRef.current?.click()}
                        className="p-3 bg-white/50 border border-dashed border-[#4a2e1c]/30 rounded-xl flex flex-col items-center justify-center text-center cursor-pointer hover:bg-[#9c592a]/5 transition-colors group h-24"
                      >
                        <input
                          type="file"
                          ref={docInputRef}
                          className="hidden"
                          accept="application/pdf,image/*"
                          onChange={(e) => handleFileChange(e, 'doc')}
                        />
                        {doc ? (
                          <div className="flex flex-col items-center gap-1">
                            <CheckCircle className="w-6 h-6 text-emerald-600" />
                            <span className="text-[10px] font-bold text-[#4a2e1c] truncate max-w-[130px]">{docName}</span>
                            <span className="text-[9px] text-[#9c592a] font-bold">Ganti Scan Ijazah</span>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center gap-1">
                            <FileText className="w-5 h-5 text-[#9c592a] group-hover:scale-110 transition-transform" />
                            <span className="text-[10px] font-extrabold text-[#5c3e2b] uppercase tracking-wider">Scan SKL / Ijazah *</span>
                            <span className="text-[9px] text-slate-500 text-[8px]">Maks. 2MB (PDF/Gambar)</span>
                          </div>
                        )}
                      </div>

                      {/* KK Upload */}
                      <div 
                        onClick={() => kkInputRef.current?.click()}
                        className="p-3 bg-white/50 border border-dashed border-[#4a2e1c]/30 rounded-xl flex flex-col items-center justify-center text-center cursor-pointer hover:bg-[#9c592a]/5 transition-colors group h-24"
                      >
                        <input
                          type="file"
                          ref={kkInputRef}
                          className="hidden"
                          accept="application/pdf,image/*"
                          onChange={(e) => handleFileChange(e, 'kk')}
                        />
                        {kk ? (
                          <div className="flex flex-col items-center gap-1">
                            <CheckCircle className="w-6 h-6 text-emerald-600" />
                            <span className="text-[10px] font-bold text-[#4a2e1c] truncate max-w-[130px]">{kkName}</span>
                            <span className="text-[9px] text-[#9c592a] font-bold">Ganti Scan KK</span>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center gap-1">
                            <FileText className="w-5 h-5 text-indigo-600 group-hover:scale-110 transition-transform" />
                            <span className="text-[10px] font-extrabold text-[#5c3e2b] uppercase tracking-wider">Scan Kartu Keluarga *</span>
                            <span className="text-[9px] text-slate-500 text-[8px]">Maks. 2MB (PDF/Gambar)</span>
                          </div>
                        )}
                      </div>

                      {/* Akta Kelahiran Upload */}
                      <div 
                        onClick={() => aktaInputRef.current?.click()}
                        className="p-3 bg-white/50 border border-dashed border-[#4a2e1c]/30 rounded-xl flex flex-col items-center justify-center text-center cursor-pointer hover:bg-[#9c592a]/5 transition-colors group h-24"
                      >
                        <input
                          type="file"
                          ref={aktaInputRef}
                          className="hidden"
                          accept="application/pdf,image/*"
                          onChange={(e) => handleFileChange(e, 'akta')}
                        />
                        {akta ? (
                          <div className="flex flex-col items-center gap-1">
                            <CheckCircle className="w-6 h-6 text-emerald-600" />
                            <span className="text-[10px] font-bold text-[#4a2e1c] truncate max-w-[130px]">{aktaName}</span>
                            <span className="text-[9px] text-[#9c592a] font-bold">Ganti Scan Akta</span>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center gap-1">
                            <FileText className="w-5 h-5 text-vibrant-pink group-hover:scale-110 transition-transform" />
                            <span className="text-[10px] font-extrabold text-[#5c3e2b] uppercase tracking-wider">Scan Akta Kelahiran *</span>
                            <span className="text-[9px] text-slate-500 text-[8px]">Maks. 2MB (PDF/Gambar)</span>
                          </div>
                        )}
                      </div>

                      {/* TKA Certificate Upload */}
                      <div 
                        onClick={() => tkaInputRef.current?.click()}
                        className="p-3 bg-white/50 border border-dashed border-[#4a2e1c]/30 rounded-xl flex flex-col items-center justify-center text-center cursor-pointer hover:bg-[#9c592a]/5 transition-colors group h-24"
                      >
                        <input
                          type="file"
                          ref={tkaInputRef}
                          className="hidden"
                          accept="application/pdf,image/*"
                          onChange={(e) => handleFileChange(e, 'tka')}
                        />
                        {tka ? (
                          <div className="flex flex-col items-center gap-1">
                            <CheckCircle className="w-6 h-6 text-emerald-600" />
                            <span className="text-[10px] font-bold text-[#4a2e1c] truncate max-w-[130px]">{tkaName}</span>
                            <span className="text-[9px] text-[#9c592a] font-bold">Ganti Sertifikat TKA</span>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center gap-1">
                            <FileText className="w-5 h-5 text-vibrant-amber group-hover:scale-110 transition-transform" />
                            <span className="text-[10px] font-extrabold text-[#5c3e2b] uppercase tracking-wider">Sertifikat TKA</span>
                            <span className="text-[9px] text-slate-500 text-[8px]">Maks. 2MB (Opsional)</span>
                          </div>
                        )}
                      </div>

                      {/* KIP Upload */}
                      <div 
                        onClick={() => kipInputRef.current?.click()}
                        className="p-3 bg-white/50 border border-dashed border-[#4a2e1c]/30 rounded-xl flex flex-col items-center justify-center text-center cursor-pointer hover:bg-[#9c592a]/5 transition-colors group h-24"
                      >
                        <input
                          type="file"
                          ref={kipInputRef}
                          className="hidden"
                          accept="application/pdf,image/*"
                          onChange={(e) => handleFileChange(e, 'kip')}
                        />
                        {kip ? (
                          <div className="flex flex-col items-center gap-1">
                            <CheckCircle className="w-6 h-6 text-emerald-600" />
                            <span className="text-[10px] font-bold text-[#4a2e1c] truncate max-w-[130px]">{kipName}</span>
                            <span className="text-[9px] text-[#9c592a] font-bold">Ganti Scan KIP</span>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center gap-1">
                            <FileText className="w-5 h-5 text-emerald-600 group-hover:scale-110 transition-transform" />
                            <span className="text-[10px] font-extrabold text-[#5c3e2b] uppercase tracking-wider">Scan KIP</span>
                            <span className="text-[9px] text-slate-500 text-[8px]">Maks. 2MB (Bagi yang punya)</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#3a2213]/10 flex justify-between items-center gap-4">
                  <span className="text-[10px] text-[#8c6d58] font-bold max-w-[200px] leading-relaxed">
                    * Seluruh informasi di atas dijamin kerahasiaannya dan digunakan murni untuk keperluan pendaftaran.
                  </span>
                  
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#4d3221] hover:bg-[#3d2516] text-[#fff8f0] font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer border border-[#ffffff10]"
                  >
                    <UserPlus className="w-4 h-4" /> Kirim Berkas Pendaftaran
                  </button>
                </div>
              </div>

            </form>
          </div>
        ) : activeMode === 'check-status' ? (
          /* ==================== CEK STATUS BERKAS PENDAFTAR ==================== */
          <div className="bg-slate-900 text-slate-100 flex-1 p-6 md:p-10 flex flex-col rounded-b-3xl min-h-[75vh]">
            <div className="max-w-2xl mx-auto w-full space-y-8 flex-1 flex flex-col justify-center">
              
              <div className="text-center space-y-2">
                <h4 className="text-2xl font-black text-white flex items-center justify-center gap-2.5">
                  <Search className="w-6 h-6 text-vibrant-cyan" /> Cek Status Berkas Pendaftaran
                </h4>
                <p className="text-sm text-slate-400 font-medium">
                  Cari berdasarkan 10 Digit NISN SMP, 16 Digit NIK, atau Kode Berkas pendaftaran (SPMB-2026-xxx) Anda
                </p>
              </div>

              {/* Search Form */}
              <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 glass-input rounded-2xl focus:outline-none text-sm font-semibold"
                    placeholder="Masukkan NISN, NIK, atau Kode Berkas"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm rounded-2xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer border border-indigo-400/20"
                >
                  <Search className="w-4.5 h-4.5" /> Periksa Berkas
                </button>
              </form>

              {/* Search Results Visual Presentation */}
              <AnimatePresence mode="wait">
                {searchedApplicant ? (
                  <motion.div
                    key={searchedApplicant.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="p-6 bg-slate-950/50 rounded-3xl border border-slate-800 space-y-6"
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-4">
                      <div>
                        <div className="text-xs text-indigo-400 font-mono font-bold">{searchedApplicant.id}</div>
                        <h5 className="text-lg font-black text-white">{searchedApplicant.name}</h5>
                        <p className="text-xs text-slate-400 mt-0.5">Asal: <span className="font-semibold text-slate-200">{searchedApplicant.originSchool}</span></p>
                      </div>

                      {/* Status Badges */}
                      <div className="flex items-center gap-2">
                        {searchedApplicant.status === 'Diterima' && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-vibrant-emerald text-xs font-black border border-emerald-500/30">
                            <CheckCircle className="w-3.5 h-3.5" /> Berkas Diterima
                          </span>
                        )}
                        {searchedApplicant.status === 'Cadangan' && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-vibrant-amber text-xs font-black border border-amber-500/30">
                            <AlertCircle className="w-3.5 h-3.5" /> Status Cadangan
                          </span>
                        )}
                        {searchedApplicant.status === 'Diproses' && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-vibrant-cyan text-xs font-black border border-blue-500/30">
                            <Navigation className="w-3.5 h-3.5 animate-pulse" /> Sedang Diproses
                          </span>
                        )}
                        {searchedApplicant.status === 'Ditolak' && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 text-vibrant-rose text-xs font-black border border-rose-500/30">
                            <AlertCircle className="w-3.5 h-3.5" /> Berkas Ditolak
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Brief Grid Info */}
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <p className="text-slate-400">NISN SMP</p>
                        <p className="font-bold text-slate-200 mt-0.5">{searchedApplicant.nisn}</p>
                      </div>
                      <div>
                        <p className="text-slate-400">Pilihan Utama</p>
                        <p className="font-bold text-slate-200 mt-0.5">
                          {majors.find(m => m.id === searchedApplicant.majorId1)?.name || 'Tidak ditemukan'}
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-400">Tanggal Daftar</p>
                        <p className="font-bold text-slate-200 mt-0.5">
                          {new Date(searchedApplicant.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-400">No. Kontak WhatsApp</p>
                        <p className="font-bold text-slate-200 mt-0.5">{searchedApplicant.whatsapp}</p>
                      </div>
                    </div>

                    {/* Official Notes */}
                    <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-1.5">
                      <div className="text-[11px] text-indigo-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5" /> Catatan Resmi Panitia
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed font-semibold">
                        {searchedApplicant.adminNotes || 'Berkas Anda sedang diverifikasi. Silakan cek berkala halaman ini.'}
                      </p>
                    </div>

                    {/* Print/Download Proof Action */}
                    <div className="flex justify-end pt-2 border-t border-slate-800">
                      <button
                        onClick={() => generateCardPDF(searchedApplicant)}
                        className="px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-vibrant-emerald hover:from-emerald-500 hover:to-vibrant-emerald text-white text-xs font-black rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer border border-emerald-400/20"
                      >
                        <Printer className="w-4 h-4" /> Cetak Bukti Pendaftaran (PDF)
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  searchQuery.trim() && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-8 text-center text-slate-500 flex flex-col items-center justify-center gap-2 bg-slate-950/20 rounded-3xl border border-slate-800/50"
                    >
                      <AlertCircle className="w-10 h-10 text-slate-600" />
                      <p className="text-sm font-semibold">Gagal Menemukan Berkas</p>
                      <p className="text-xs text-slate-400">Pastikan NIK atau NISN yang Anda masukkan tepat.</p>
                    </motion.div>
                  )
                )}
              </AnimatePresence>

            </div>
          </div>
        ) : (
          /* ==================== DASBOR HASIL PENDAFTARAN ==================== */
          <div className="bg-slate-900 text-slate-100 flex-1 p-6 md:p-10 flex flex-col rounded-b-3xl min-h-[75vh] space-y-6 overflow-y-auto max-h-[80vh]">
            
            {/* Header section with sparkles */}
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h4 className="text-2xl font-black text-white flex items-center justify-center gap-2">
                <BarChart3 className="w-6 h-6 text-vibrant-purple animate-pulse" /> Dasbor Hasil Pendaftaran SPMB
              </h4>
              <p className="text-xs sm:text-sm text-slate-400 font-medium">
                Pantau statistik penerimaan berkas pendaftar dan daftar hasil seleksi secara real-time dan transparan.
              </p>
            </div>

            {/* Metrics cards grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {/* Total Pendaftar */}
              <div className="p-4 bg-slate-950/40 border border-slate-800 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center justify-center">
                  <Users className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Total Pendaftar</span>
                  <span className="text-base sm:text-lg font-black text-white">{applicants.length} <span className="text-xs text-slate-400 font-bold">Orang</span></span>
                </div>
              </div>

              {/* Lulus / Diterima */}
              <div className="p-4 bg-slate-950/40 border border-slate-800 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-vibrant-emerald" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Berkas Diterima</span>
                  <span className="text-base sm:text-lg font-black text-vibrant-emerald">
                    {applicants.filter(a => a.status === 'Diterima').length} <span className="text-xs text-slate-400 font-bold">Orang</span>
                  </span>
                </div>
              </div>

              {/* Cadangan */}
              <div className="p-4 bg-slate-950/40 border border-slate-800 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-vibrant-amber" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Status Cadangan</span>
                  <span className="text-base sm:text-lg font-black text-vibrant-amber">
                    {applicants.filter(a => a.status === 'Cadangan').length} <span className="text-xs text-slate-400 font-bold">Orang</span>
                  </span>
                </div>
              </div>

              {/* Sedang Diproses */}
              <div className="p-4 bg-slate-950/40 border border-slate-800 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center">
                  <Navigation className="w-5 h-5 text-vibrant-cyan animate-pulse" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Sedang Diproses</span>
                  <span className="text-base sm:text-lg font-black text-vibrant-cyan">
                    {applicants.filter(a => a.status === 'Diproses').length} <span className="text-xs text-slate-400 font-bold">Orang</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Majors statistics: Capacity vs Filled Choice 1 */}
            <div className="p-5 bg-slate-950/30 border border-slate-800/80 rounded-2xl space-y-4">
              <h5 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-vibrant-pink" /> Statistik Pengisian Jurusan (Pilihan 1)
              </h5>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {majors.map(m => {
                  const pendaftarCount = applicants.filter(a => a.majorId1 === m.id).length;
                  const acceptedCount = applicants.filter(a => a.majorId1 === m.id && a.status === 'Diterima').length;
                  const capacityVal = m.capacity || 72;
                  const percentage = Math.min(100, Math.round((pendaftarCount / capacityVal) * 100));
                  return (
                    <div key={m.id} className="p-3 bg-slate-950/60 border border-slate-800/60 rounded-xl space-y-2">
                      <div className="flex justify-between items-start">
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-black text-white truncate">{m.name} ({m.code})</p>
                          <p className="text-[10px] text-slate-400 font-semibold">Total Terdaftar: {pendaftarCount} | Diterima: {acceptedCount}</p>
                        </div>
                        <span className="text-[11px] font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-md font-mono">{percentage}%</span>
                      </div>
                      
                      {/* Bar */}
                      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-indigo-500 to-vibrant-purple transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-[9px] text-slate-400 font-bold">
                        <span>Pendaftar: {pendaftarCount}</span>
                        <span>Daya Tampung: {capacityVal} Kursi</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* List Table with Filter */}
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 border-b border-slate-800 pb-4">
                <h5 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                  <Users className="w-4 h-4 text-vibrant-purple" /> Hasil Seleksi Terbuka Calon Siswa
                </h5>

                {/* Filters Row */}
                <div className="flex flex-wrap gap-2 w-full md:w-auto">
                  {/* Search bar */}
                  <div className="relative flex-1 md:w-48">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                    <input 
                      type="text"
                      value={dbSearch}
                      onChange={(e) => setDbSearch(e.target.value)}
                      placeholder="Cari nama, asal sekolah..."
                      className="w-full pl-8 pr-2 py-2 glass-input rounded-lg focus:outline-none text-[11px] font-semibold text-white"
                    />
                  </div>

                  {/* Major Filter */}
                  <select
                    value={dbMajor}
                    onChange={(e) => setDbMajor(e.target.value)}
                    className="glass-input text-[11px] font-bold px-2 py-2 rounded-lg focus:outline-none bg-slate-950 text-white border border-slate-800"
                  >
                    <option value="all">Semua Jurusan</option>
                    {majors.map(m => (
                      <option key={m.id} value={m.id}>{m.code}</option>
                    ))}
                  </select>

                  {/* Status Filter */}
                  <select
                    value={dbStatus}
                    onChange={(e) => setDbStatus(e.target.value)}
                    className="glass-input text-[11px] font-bold px-2 py-2 rounded-lg focus:outline-none bg-slate-950 text-white border border-slate-800"
                  >
                    <option value="all">Semua Status</option>
                    <option value="Diterima">Diterima</option>
                    <option value="Cadangan">Cadangan</option>
                    <option value="Diproses">Diproses</option>
                    <option value="Ditolak">Ditolak</option>
                  </select>
                </div>
              </div>

              {/* Table rendering */}
              <div className="glass-card rounded-xl overflow-hidden border border-slate-800 max-h-[300px] overflow-y-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-950/80 text-slate-400 font-extrabold uppercase text-[9px] tracking-wider border-b border-slate-800 sticky top-0">
                    <tr>
                      <th className="px-4 py-3">No. Berkas</th>
                      <th className="px-4 py-3">Nama Pendaftar</th>
                      <th className="px-4 py-3">Asal Sekolah</th>
                      <th className="px-4 py-3">Pilihan 1</th>
                      <th className="px-4 py-3 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/40">
                    {(() => {
                      const filteredDbApplicants = applicants.filter(a => {
                        const matchesSearch = dbSearch.trim() === '' || 
                          a.name.toLowerCase().includes(dbSearch.toLowerCase()) || 
                          a.nisn.includes(dbSearch) || 
                          a.id.toLowerCase().includes(dbSearch.toLowerCase()) ||
                          a.originSchool.toLowerCase().includes(dbSearch.toLowerCase());
                        const matchesMajor = dbMajor === 'all' || a.majorId1 === dbMajor;
                        const matchesStatus = dbStatus === 'all' || a.status === dbStatus;
                        return matchesSearch && matchesMajor && matchesStatus;
                      });

                      if (filteredDbApplicants.length === 0) {
                        return (
                          <tr>
                            <td colSpan={5} className="px-4 py-8 text-center text-slate-500 font-semibold italic">
                              Tidak ada data pendaftar yang cocok dengan filter.
                            </td>
                          </tr>
                        );
                      }

                      return filteredDbApplicants.map(a => (
                        <tr key={a.id} className="hover:bg-slate-950/20 transition-colors">
                          <td className="px-4 py-2.5 font-mono text-indigo-400 font-bold">{a.id}</td>
                          <td className="px-4 py-2.5 font-bold text-white">{a.name}</td>
                          <td className="px-4 py-2.5 text-slate-400 font-medium">{a.originSchool}</td>
                          <td className="px-4 py-2.5 font-bold text-slate-300">{majors.find(m => m.id === a.majorId1)?.code || '-'}</td>
                          <td className="px-4 py-2.5 text-center">
                            {a.status === 'Diterima' && (
                              <span className="inline-flex px-2 py-0.5 rounded-md bg-emerald-500/10 text-vibrant-emerald font-black text-[9px] border border-emerald-500/20">
                                Diterima
                              </span>
                            )}
                            {a.status === 'Cadangan' && (
                              <span className="inline-flex px-2 py-0.5 rounded-md bg-amber-500/10 text-vibrant-amber font-black text-[9px] border border-amber-500/20">
                                Cadangan
                              </span>
                            )}
                            {a.status === 'Diproses' && (
                              <span className="inline-flex px-2 py-0.5 rounded-md bg-blue-500/10 text-vibrant-cyan font-black text-[9px] border border-blue-500/20">
                                Diproses
                              </span>
                            )}
                            {a.status === 'Ditolak' && (
                              <span className="inline-flex px-2 py-0.5 rounded-md bg-rose-500/10 text-vibrant-rose font-black text-[9px] border border-rose-500/20">
                                Ditolak
                              </span>
                            )}
                          </td>
                        </tr>
                      ));
                    })()}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
