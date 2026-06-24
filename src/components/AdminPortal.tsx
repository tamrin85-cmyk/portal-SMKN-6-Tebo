/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect, ChangeEvent, FormEvent } from 'react';
import { 
  LayoutDashboard, Users, Briefcase, Award, UserCheck, 
  Newspaper, Search, Plus, Edit, Trash2, Download, Check, 
  X, Image as ImageIcon, Sparkles, ShieldCheck, Printer, FileSpreadsheet, Eye, RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Student, Teacher, Major, News, SpmbApplicant, AppSettings, AdminUser, OrgMember } from '../types';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';

interface AdminPortalProps {
  students: Student[];
  teachers: Teacher[];
  majors: Major[];
  news: News[];
  applicants: SpmbApplicant[];
  settings: AppSettings;
  users?: AdminUser[];
  orgMembers?: OrgMember[];
  role?: 'super_admin' | 'spmb_admin';
  
  // Update Callbacks
  onUpdateStudents: (data: Student[]) => void;
  onUpdateTeachers: (data: Teacher[]) => void;
  onUpdateMajors: (data: Major[]) => void;
  onUpdateNews: (data: News[]) => void;
  onUpdateApplicants: (data: SpmbApplicant[]) => void;
  onUpdateSettings: (settings: AppSettings) => void;
  onUpdateUsers: (data: AdminUser[]) => void;
  onUpdateOrgMembers: (data: OrgMember[]) => void;
  onLogout: () => void;
  showToast: (msg: string, type: 'success' | 'error' | 'info' | 'warning') => void;
}

type TabType = 'dashboard' | 'siswa' | 'guru' | 'program' | 'spmb' | 'berita' | 'pengguna' | 'struktur';

export default function AdminPortal({
  students,
  teachers,
  majors,
  news,
  applicants,
  settings,
  users = [],
  orgMembers = [],
  role = 'super_admin',
  onUpdateStudents,
  onUpdateTeachers,
  onUpdateMajors,
  onUpdateNews,
  onUpdateApplicants,
  onUpdateSettings,
  onUpdateUsers,
  onUpdateOrgMembers,
  onLogout,
  showToast
}: AdminPortalProps) {
  const [activeTab, setActiveTab] = useState<TabType>(() => {
    return role === 'spmb_admin' ? 'spmb' : 'dashboard';
  });

  useEffect(() => {
    if (role === 'spmb_admin') {
      setActiveTab('spmb');
    } else {
      setActiveTab('dashboard');
    }
  }, [role]);

  const [searchQuery, setSearchQuery] = useState('');

  // Editing / Adding Modal States
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [activeId, setActiveId] = useState<string | null>(null);

  // Bulk Upload XLSX State
  const [bulkUploadOpen, setBulkUploadOpen] = useState(false);
  const [bulkUploadedData, setBulkUploadedData] = useState<SpmbApplicant[]>([]);

  // Delete Confirmation States
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // Settings Hero Form
  const [heroInput, setHeroInput] = useState(settings.heroImageUrl);
  const [logoInput, setLogoInput] = useState(settings.logoImageUrl || '');
  const [schoolNameInput, setSchoolNameInput] = useState(settings.schoolName);
  const [taglineInput, setTaglineInput] = useState(settings.tagline);
  const [addressInput, setAddressInput] = useState(settings.address);
  const [phoneInput, setPhoneInput] = useState(settings.phone);
  const [emailInput, setEmailInput] = useState(settings.email);
  const [heroTitleInput, setHeroTitleInput] = useState(settings.heroTitle || '');
  const [heroDescriptionInput, setHeroDescriptionInput] = useState(settings.heroDescription || '');
  const [heroBadgeInput, setHeroBadgeInput] = useState(settings.heroBadge || '');
  const [strukturTitleInput, setStrukturTitleInput] = useState(settings.strukturTitle || '');
  const [strukturSubtitleInput, setStrukturSubtitleInput] = useState(settings.strukturSubtitle || '');

  useEffect(() => {
    setHeroInput(settings.heroImageUrl);
    setLogoInput(settings.logoImageUrl || '');
    setSchoolNameInput(settings.schoolName);
    setTaglineInput(settings.tagline);
    setAddressInput(settings.address);
    setPhoneInput(settings.phone);
    setEmailInput(settings.email);
    setHeroTitleInput(settings.heroTitle || '');
    setHeroDescriptionInput(settings.heroDescription || '');
    setHeroBadgeInput(settings.heroBadge || '');
    setStrukturTitleInput(settings.strukturTitle || '');
    setStrukturSubtitleInput(settings.strukturSubtitle || '');
  }, [settings]);

  // Dynamic Item states for CRUD forms
  // 1. Student form state
  const [stdName, setStdName] = useState('');
  const [stdNisn, setStdNisn] = useState('');
  const [stdGender, setStdGender] = useState<'Laki-laki' | 'Perempuan'>('Laki-laki');
  const [stdClass, setStdClass] = useState('');
  const [stdMajorId, setStdMajorId] = useState('');
  const [stdStatus, setStdStatus] = useState<'Aktif' | 'Alumni' | 'Keluar'>('Aktif');

  // 2. Teacher form state
  const [tchName, setTchName] = useState('');
  const [tchNip, setTchNip] = useState('');
  const [tchSubject, setTchSubject] = useState('');
  const [tchGender, setTchGender] = useState<'Laki-laki' | 'Perempuan'>('Laki-laki');
  const [tchStatus, setTchStatus] = useState<'PNS' | 'GTT' | 'Honor'>('PNS');

  // 3. Major form state
  const [mjName, setMjName] = useState('');
  const [mjCode, setMjCode] = useState('');
  const [mjDesc, setMjDesc] = useState('');
  const [mjIcon, setMjIcon] = useState('Network');
  const [mjCapacity, setMjCapacity] = useState(72);
  const [mjFacilities, setMjFacilities] = useState('');
  const [mjCareers, setMjCareers] = useState('');
  const [mjImage, setMjImage] = useState('');
  const [mjLogo, setMjLogo] = useState('');

  // 4. News form state
  const [nwTitle, setNwTitle] = useState('');
  const [nwCategory, setNwCategory] = useState<'Pengumuman' | 'Prestasi' | 'Akademik' | 'Kegiatan'>('Pengumuman');
  const [nwSummary, setNwSummary] = useState('');
  const [nwContent, setNwContent] = useState('');
  const [nwImage, setNwImage] = useState('');

  // 5. SPMB applicant details/action state
  const [selectedApplicant, setSelectedApplicant] = useState<SpmbApplicant | null>(null);
  const [spmbStatus, setSpmbStatus] = useState<'Diproses' | 'Diterima' | 'Cadangan' | 'Ditolak'>('Diproses');
  const [spmbNotes, setSpmbNotes] = useState('');

  // 6. User Account form state
  const [usrUsername, setUsrUsername] = useState('');
  const [usrPassword, setUsrPassword] = useState('');
  const [usrName, setUsrName] = useState('');
  const [usrRole, setUsrRole] = useState<'super_admin' | 'spmb_admin'>('spmb_admin');

  // 7. Org member form state
  const [orgName, setOrgName] = useState('');
  const [orgRole, setOrgRole] = useState('');
  const [orgCategory, setOrgCategory] = useState<'kepala' | 'wakil' | 'kaprog' | 'pembina' | 'rohis' | 'staf' | 'lainnya'>('lainnya');
  const [orgImageUrl, setOrgImageUrl] = useState('');
  const [orgOrderIndex, setOrgOrderIndex] = useState<number>(1);

  // Notification badge count for unprocessed SPMB applicants
  const unprocessedCount = useMemo(() => {
    return applicants.filter(a => a.status === 'Diproses').length;
  }, [applicants]);

  const handleSaveSettings = () => {
    onUpdateSettings({
      heroImageUrl: heroInput,
      logoImageUrl: logoInput,
      schoolName: schoolNameInput,
      tagline: taglineInput,
      address: addressInput,
      phone: phoneInput,
      email: emailInput,
      heroTitle: heroTitleInput,
      heroDescription: heroDescriptionInput,
      heroBadge: heroBadgeInput,
      strukturTitle: strukturTitleInput,
      strukturSubtitle: strukturSubtitleInput
    });
    showToast('Profil dan Kustomisasi Sekolah Berhasil Disimpan!', 'success');
  };

  const handleHeroPreset = (url: string) => {
    setHeroInput(url);
    showToast('Preset visual terpilih! Tekan Simpan untuk menerapkan.', 'info');
  };

  const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoInput(reader.result as string);
        showToast('Logo web berhasil dimuat! Tekan Simpan untuk menerapkan.', 'success');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleHeroUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setHeroInput(reader.result as string);
        showToast('Hero web berhasil dimuat! Tekan Simpan untuk menerapkan.', 'success');
      };
      reader.readAsDataURL(file);
    }
  };

  // --- EXPORT TO EXCEL ---
  const handleExportExcel = () => {
    try {
      let dataToExport: any[] = [];
      let filename = '';

      if (activeTab === 'siswa') {
        filename = 'DATA_SISWA_SMKN6TEBO.xlsx';
        dataToExport = students.map(s => ({
          'ID SISWA': s.id,
          'NAMA SISWA': s.name,
          'NISN': s.nisn,
          'JENIS KELAMIN': s.gender,
          'KELAS': s.className,
          'JURUSAN': majors.find(m => m.id === s.majorId)?.name || '-',
          'STATUS': s.status
        }));
      } else if (activeTab === 'guru') {
        filename = 'DATA_GURU_SMKN6TEBO.xlsx';
        dataToExport = teachers.map(t => ({
          'ID GURU': t.id,
          'NAMA GURU': t.name,
          'NIP': t.nip,
          'JENIS KELAMIN': t.gender,
          'MATA PELAJARAN': t.subject,
          'STATUS KEPEGAWAIAN': t.status
        }));
      } else if (activeTab === 'program') {
        filename = 'PROGRAM_STUDI_SMKN6TEBO.xlsx';
        dataToExport = majors.map(m => ({
          'ID JURUSAN': m.id,
          'KODE': m.code,
          'NAMA JURUSAN': m.name,
          'DAYA TAMPUNG': m.capacity,
          'FASILITAS': m.facilities.join(', '),
          'KARIR': m.careers.join(', ')
        }));
      } else if (activeTab === 'spmb') {
        filename = 'DATA_PENDAFTAR_SPMB_SMKN6TEBO.xlsx';
        dataToExport = applicants.map(a => ({
          'KODE PENDAFTARAN': a.id,
          'NAMA LENGKAP': a.name,
          'NIK': a.nik,
          'NISN SMP': a.nisn,
          'ASAL SEKOLAH': a.originSchool,
          'AGAMA': a.religion,
          'NO. WHATSAPP': a.whatsapp,
          'NAMA AYAH': a.fatherName,
          'NAMA IBU': a.motherName,
          'PILIHAN JURUSAN 1': majors.find(m => m.id === a.majorId1)?.name || '-',
          'PILIHAN JURUSAN 2': majors.find(m => m.id === a.majorId2)?.name || '-',
          'ALAMAT RUMAH': a.address,
          'STATUS SELEKSI': a.status,
          'CATATAN PANITIA': a.adminNotes,
          'TANGGAL DAFTAR': new Date(a.createdAt).toLocaleDateString()
        }));
      }

      if (dataToExport.length === 0) {
        showToast('Tidak ada data untuk diekspor.', 'warning');
        return;
      }

      const worksheet = XLSX.utils.json_to_sheet(dataToExport);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Data Rekap');
      XLSX.writeFile(workbook, filename);
      showToast('Data berhasil diekspor ke Excel!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Gagal mengekspor berkas Excel.', 'error');
    }
  };

  // --- DOWNLOAD TEMPLATE EXCEL ---
  const handleDownloadTemplate = () => {
    try {
      const headers = [
        [
          'Nama Lengkap', 
          'NIK', 
          'NISN', 
          'Asal Sekolah', 
          'Agama', 
          'No WhatsApp', 
          'Nama Ayah', 
          'Pekerjaan Ayah', 
          'Nama Ibu', 
          'Pekerjaan Ibu', 
          'Kode Jurusan 1', 
          'Kode Jurusan 2', 
          'Alamat Lengkap',
          'Status Seleksi'
        ]
      ];
      const sampleData = [
        ...headers,
        [
          'Andi Pratama', 
          '1509123456789012', 
          '0123456789', 
          'SMP Negeri 1 Tebo', 
          'Islam', 
          '081234567890', 
          'Ahmad Suryadi', 
          'Wiraswasta', 
          'Siti Fatimah', 
          'Ibu Rumah Tangga', 
          'TSM', 
          'DKV', 
          'Jl. Pahlawan No. 24, Tebo',
          'Diproses'
        ]
      ];
      const ws = XLSX.utils.aoa_to_sheet(sampleData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Template SPMB');
      XLSX.writeFile(wb, 'Template_Pendaftaran_Siswa_Massal.xlsx');
      showToast('Template Excel berhasil diunduh!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Gagal mengunduh template Excel.', 'error');
    }
  };

  // --- IMPORT FILE EXCEL ---
  const handleImportFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = event.target?.result;
        if (!data) return;

        const workbook = XLSX.read(data, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        
        const rows = XLSX.utils.sheet_to_json<any>(worksheet);
        if (rows.length === 0) {
          showToast('File Excel kosong atau tidak memiliki data.', 'warning');
          return;
        }

        const parsedApplicants: SpmbApplicant[] = [];
        const timestamp = new Date().toISOString();

        rows.forEach((row: any, index: number) => {
          const name = String(row['Nama Lengkap'] || row['Nama'] || '').trim();
          const nik = String(row['NIK'] || row['Nik'] || '').trim().replace(/\D/g, '').slice(0, 16);
          const nisn = String(row['NISN'] || row['Nisn'] || '').trim().replace(/\D/g, '').slice(0, 10);
          
          if (!name || !nik || !nisn) {
            return;
          }

          const originSchool = String(row['Asal Sekolah'] || row['SMP Asal'] || row['Asal SMP'] || 'SMP Sederajat').trim();
          const religion = String(row['Agama'] || 'Islam').trim();
          const whatsapp = String(row['No WhatsApp'] || row['WhatsApp'] || row['No WA'] || row['Kontak'] || '').trim();
          const fatherName = String(row['Nama Ayah'] || row['Ayah'] || '').trim();
          const fatherJob = String(row['Pekerjaan Ayah'] || '').trim();
          const motherName = String(row['Nama Ibu'] || row['Ibu'] || '').trim();
          const motherJob = String(row['Pekerjaan Ibu'] || '').trim();
          
          const m1Code = String(row['Kode Jurusan 1'] || row['Pilihan Jurusan 1'] || row['Jurusan 1'] || '').trim().toUpperCase();
          const m2Code = String(row['Kode Jurusan 2'] || row['Pilihan Jurusan 2'] || row['Jurusan 2'] || '').trim().toUpperCase();

          const foundM1 = majors.find(m => m.code.toUpperCase() === m1Code || m.name.toLowerCase().includes(m1Code.toLowerCase())) || majors[0];
          const foundM2 = majors.find(m => m.code.toUpperCase() === m2Code || m.name.toLowerCase().includes(m2Code.toLowerCase())) || majors[1] || majors[0];

          const address = String(row['Alamat Lengkap'] || row['Alamat'] || '').trim();
          
          let status: 'Diproses' | 'Diterima' | 'Cadangan' | 'Ditolak' = 'Diproses';
          const excelStatus = String(row['Status Seleksi'] || row['Status'] || '').trim().toLowerCase();
          if (excelStatus.includes('terima') || excelStatus.includes('lulus')) status = 'Diterima';
          else if (excelStatus.includes('cadang')) status = 'Cadangan';
          else if (excelStatus.includes('tolak')) status = 'Ditolak';

          const newId = `SPMB-2026-${String(applicants.length + parsedApplicants.length + 101).padStart(3, '0')}`;

          parsedApplicants.push({
            id: newId,
            name,
            nik,
            nisn,
            originSchool,
            religion,
            whatsapp,
            fatherName,
            fatherJob,
            motherName,
            motherJob,
            majorId1: foundM1.id,
            majorId2: foundM2 ? foundM2.id : foundM1.id,
            address,
            photoUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
            documentUrl: '',
            status,
            adminNotes: 'Pendaftaran manual massal diimpor oleh Panitia via Excel.',
            createdAt: timestamp
          });
        });

        if (parsedApplicants.length === 0) {
          showToast('Tidak ada pendaftar valid yang berhasil dibaca. Pastikan mengisi kolom Nama, NIK, dan NISN.', 'error');
          return;
        }

        setBulkUploadedData(parsedApplicants);
        showToast(`Berhasil membaca ${parsedApplicants.length} pendaftar dari Excel! Silakan tinjau data sebelum mengimpor.`, 'success');
      } catch (err) {
        console.error(err);
        showToast('Gagal membaca file Excel. Pastikan format kolom tepat.', 'error');
      }
    };
    reader.readAsBinaryString(file);
  };

  // --- SAVE BULK IMPORTED DATA ---
  const handleSaveBulkImport = () => {
    if (bulkUploadedData.length === 0) return;
    const updatedApplicants = [...bulkUploadedData, ...applicants];
    onUpdateApplicants(updatedApplicants);
    showToast(`Sukses mengimpor ${bulkUploadedData.length} data pendaftar massal!`, 'success');
    setBulkUploadedData([]);
    setBulkUploadOpen(false);
  };

  // --- EXPORT TO PDF REPORT ---
  const handleExportPDF = () => {
    try {
      const docPdf = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4'
      });

      docPdf.setFillColor(11, 10, 31);
      docPdf.rect(0, 0, 210, 35, 'F');

      docPdf.setTextColor(255, 255, 255);
      docPdf.setFont('helvetica', 'bold');
      docPdf.setFontSize(18);
      docPdf.text(settings.schoolName.toUpperCase(), 15, 15);
      
      docPdf.setFontSize(8);
      docPdf.setFont('helvetica', 'normal');
      docPdf.setTextColor(190, 190, 230);
      docPdf.text(`REKAPITULASI LAPORAN DATA - TABEL ${activeTab.toUpperCase()}`, 15, 22);
      docPdf.text('Dicetak otomatis oleh Sistem Manajemen Portal Sekolah Terpadu', 15, 27);

      docPdf.setDrawColor(99, 102, 241);
      docPdf.setLineWidth(1);
      docPdf.line(0, 35, 210, 35);

      // Simple report list design
      docPdf.setTextColor(30, 30, 50);
      docPdf.setFontSize(11);
      docPdf.setFont('helvetica', 'bold');
      docPdf.text(`REKAP DATA ${activeTab.toUpperCase()}`, 15, 45);

      docPdf.setFont('helvetica', 'normal');
      docPdf.setFontSize(8.5);

      let currentY = 54;

      if (activeTab === 'siswa') {
        students.forEach((s, index) => {
          if (currentY > 270) { docPdf.addPage(); currentY = 20; }
          const mName = majors.find(m => m.id === s.majorId)?.name || '-';
          docPdf.text(`${index + 1}. ${s.name} (NISN: ${s.nisn}) - Kelas: ${s.className} - Jurusan: ${mName} [Status: ${s.status}]`, 15, currentY);
          currentY += 7;
        });
      } else if (activeTab === 'guru') {
        teachers.forEach((t, index) => {
          if (currentY > 270) { docPdf.addPage(); currentY = 20; }
          docPdf.text(`${index + 1}. ${t.name} (NIP: ${t.nip}) - Matpel: ${t.subject} - Kepegawaian: ${t.status}`, 15, currentY);
          currentY += 7;
        });
      } else if (activeTab === 'program') {
        majors.forEach((m, index) => {
          if (currentY > 270) { docPdf.addPage(); currentY = 20; }
          docPdf.text(`${index + 1}. ${m.name} (${m.code}) - Daya Tampung: ${m.capacity} Siswa - Fasilitas: ${m.facilities.length} Sarana`, 15, currentY);
          currentY += 7;
        });
      } else if (activeTab === 'spmb') {
        applicants.forEach((a, index) => {
          if (currentY > 270) { docPdf.addPage(); currentY = 20; }
          const m1 = majors.find(m => m.id === a.majorId1)?.name || '-';
          docPdf.text(`${index + 1}. [${a.id}] ${a.name} (Asal: ${a.originSchool}) - Pilihan 1: ${m1} - Status Seleksi: ${a.status}`, 15, currentY);
          currentY += 7;
        });
      }

      docPdf.save(`LAPORAN_REKAP_${activeTab.toUpperCase()}.pdf`);
      showToast('Cetak rekapitulasi PDF berhasil!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Gagal memproses cetak PDF.', 'error');
    }
  };

  const handleOrgImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setOrgImageUrl(reader.result as string);
        showToast('Foto berhasil dimuat!', 'success');
      };
      reader.readAsDataURL(file);
    }
  };

  // --- CRUD ACTIONS ---
  const handleOpenAddModal = () => {
    setModalMode('add');
    setActiveId(null);
    
    // Reset forms
    if (activeTab === 'siswa') {
      setStdName('');
      setStdNisn('');
      setStdGender('Laki-laki');
      setStdClass('');
      setStdMajorId(majors[0]?.id || '');
      setStdStatus('Aktif');
    } else if (activeTab === 'guru') {
      setTchName('');
      setTchNip('');
      setTchSubject('');
      setTchGender('Laki-laki');
      setTchStatus('PNS');
    } else if (activeTab === 'program') {
      setMjName('');
      setMjCode('');
      setMjDesc('');
      setMjIcon('Network');
      setMjCapacity(72);
      setMjFacilities('');
      setMjCareers('');
      setMjImage('https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=600');
      setMjLogo('');
    } else if (activeTab === 'berita') {
      setNwTitle('');
      setNwCategory('Pengumuman');
      setNwSummary('');
      setNwContent('');
      setNwImage('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=600');
    } else if (activeTab === 'pengguna') {
      setUsrUsername('');
      setUsrPassword('');
      setUsrName('');
      setUsrRole('spmb_admin');
    } else if (activeTab === 'struktur') {
      setOrgName('');
      setOrgRole('');
      setOrgCategory('lainnya');
      setOrgImageUrl('https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=300');
      setOrgOrderIndex(orgMembers.length + 1);
    }
    setModalOpen(true);
  };

  const handleOpenEditModal = (item: any) => {
    setModalMode('edit');
    setActiveId(item.id);

    if (activeTab === 'siswa') {
      const s = item as Student;
      setStdName(s.name);
      setStdNisn(s.nisn);
      setStdGender(s.gender);
      setStdClass(s.className);
      setStdMajorId(s.majorId);
      setStdStatus(s.status);
    } else if (activeTab === 'guru') {
      const t = item as Teacher;
      setTchName(t.name);
      setTchNip(t.nip);
      setTchSubject(t.subject);
      setTchGender(t.gender);
      setTchStatus(t.status);
    } else if (activeTab === 'program') {
      const m = item as Major;
      setMjName(m.name);
      setMjCode(m.code);
      setMjDesc(m.description);
      setMjIcon(m.iconName);
      setMjCapacity(m.capacity);
      setMjFacilities(m.facilities.join(', '));
      setMjCareers(m.careers.join(', '));
      setMjImage(m.imageUrl);
      setMjLogo(m.logoUrl || '');
    } else if (activeTab === 'berita') {
      const n = item as News;
      setNwTitle(n.title);
      setNwCategory(n.category);
      setNwSummary(n.summary);
      setNwContent(n.content);
      setNwImage(n.imageUrl);
    } else if (activeTab === 'pengguna') {
      const u = item as AdminUser;
      setUsrUsername(u.username);
      setUsrPassword(u.password || '');
      setUsrName(u.name);
      setUsrRole(u.role);
    } else if (activeTab === 'struktur') {
      const o = item as OrgMember;
      setOrgName(o.name);
      setOrgRole(o.role);
      setOrgCategory(o.category);
      setOrgImageUrl(o.imageUrl);
      setOrgOrderIndex(o.orderIndex);
    }
    setModalOpen(true);
  };

  const handleDeleteItem = (id: string) => {
    setDeleteTargetId(id);
    setDeleteConfirmOpen(true);
  };

  const executeDelete = () => {
    if (!deleteTargetId) return;
    const id = deleteTargetId;

    if (activeTab === 'siswa') {
      const filtered = students.filter(s => s.id !== id);
      onUpdateStudents(filtered);
      showToast('Siswa berhasil dihapus!', 'success');
    } else if (activeTab === 'guru') {
      const filtered = teachers.filter(t => t.id !== id);
      onUpdateTeachers(filtered);
      showToast('Guru berhasil dihapus!', 'success');
    } else if (activeTab === 'program') {
      const filtered = majors.filter(m => m.id !== id);
      onUpdateMajors(filtered);
      showToast('Jurusan berhasil dihapus!', 'success');
    } else if (activeTab === 'berita') {
      const filtered = news.filter(n => n.id !== id);
      onUpdateNews(filtered);
      showToast('Berita berhasil dihapus!', 'success');
    } else if (activeTab === 'spmb') {
      const filtered = applicants.filter(a => a.id !== id);
      onUpdateApplicants(filtered);
      showToast('Berkas SPMB berhasil dihapus!', 'success');
    } else if (activeTab === 'pengguna') {
      const filtered = users.filter(u => u.id !== id);
      onUpdateUsers(filtered);
      showToast('Akun Pengguna berhasil dihapus!', 'success');
    } else if (activeTab === 'struktur') {
      const filtered = orgMembers.filter(o => o.id !== id);
      onUpdateOrgMembers(filtered);
      showToast('Anggota Struktur Organisasi berhasil dihapus!', 'success');
    }

    setDeleteConfirmOpen(false);
    setDeleteTargetId(null);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (activeTab === 'siswa') {
      if (modalMode === 'add') {
        const newId = `std-${Date.now().toString().slice(-4)}`;
        const newStd: Student = {
          id: newId,
          name: stdName,
          nisn: stdNisn,
          gender: stdGender,
          className: stdClass,
          majorId: stdMajorId,
          status: stdStatus
        };
        onUpdateStudents([...students, newStd]);
        showToast('Data siswa berhasil ditambahkan!', 'success');
      } else {
        const updated = students.map(s => {
          if (s.id === activeId) {
            return { ...s, name: stdName, nisn: stdNisn, gender: stdGender, className: stdClass, majorId: stdMajorId, status: stdStatus };
          }
          return s;
        });
        onUpdateStudents(updated);
        showToast('Data siswa berhasil diperbarui!', 'success');
      }
    } else if (activeTab === 'guru') {
      if (modalMode === 'add') {
        const newId = `tch-${Date.now().toString().slice(-4)}`;
        const newTch: Teacher = {
          id: newId,
          name: tchName,
          nip: tchNip || '-',
          subject: tchSubject,
          gender: tchGender,
          status: tchStatus
        };
        onUpdateTeachers([...teachers, newTch]);
        showToast('Data guru berhasil ditambahkan!', 'success');
      } else {
        const updated = teachers.map(t => {
          if (t.id === activeId) {
            return { ...t, name: tchName, nip: tchNip || '-', subject: tchSubject, gender: tchGender, status: tchStatus };
          }
          return t;
        });
        onUpdateTeachers(updated);
        showToast('Data guru berhasil diperbarui!', 'success');
      }
    } else if (activeTab === 'program') {
      const facilitiesArr = mjFacilities.split(',').map(f => f.trim()).filter(Boolean);
      const careersArr = mjCareers.split(',').map(c => c.trim()).filter(Boolean);

      if (modalMode === 'add') {
        const newId = `mj-${Date.now().toString().slice(-4)}`;
        const newMj: Major = {
          id: newId,
          name: mjName,
          code: mjCode.toUpperCase(),
          description: mjDesc,
          iconName: mjIcon,
          capacity: Number(mjCapacity),
          facilities: facilitiesArr,
          careers: careersArr,
          imageUrl: mjImage,
          logoUrl: mjLogo
        };
        onUpdateMajors([...majors, newMj]);
        showToast('Data jurusan baru berhasil diterbitkan!', 'success');
      } else {
        const updated = majors.map(m => {
          if (m.id === activeId) {
            return { 
              ...m, 
              name: mjName, 
              code: mjCode.toUpperCase(), 
              description: mjDesc, 
              iconName: mjIcon, 
              capacity: Number(mjCapacity), 
              facilities: facilitiesArr, 
              careers: careersArr,
              imageUrl: mjImage,
              logoUrl: mjLogo
            };
          }
          return m;
        });
        onUpdateMajors(updated);
        showToast('Data jurusan berhasil diperbarui!', 'success');
      }
    } else if (activeTab === 'berita') {
      if (modalMode === 'add') {
        const newId = `nws-${Date.now().toString().slice(-4)}`;
        const newNw: News = {
          id: newId,
          title: nwTitle,
          category: nwCategory,
          date: new Date().toISOString().split('T')[0],
          author: 'Administrator',
          summary: nwSummary,
          content: nwContent,
          imageUrl: nwImage
        };
        onUpdateNews([...news, newNw]);
        showToast('Berita berhasil diterbitkan ke publik!', 'success');
      } else {
        const updated = news.map(n => {
          if (n.id === activeId) {
            return { ...n, title: nwTitle, category: nwCategory, summary: nwSummary, content: nwContent, imageUrl: nwImage };
          }
          return n;
        });
        onUpdateNews(updated);
        showToast('Berita berhasil diperbarui!', 'success');
      }
    } else if (activeTab === 'pengguna') {
      if (modalMode === 'add') {
        const newId = `usr-${Date.now().toString().slice(-4)}`;
        const duplicate = users.some(u => u.username.toLowerCase() === usrUsername.toLowerCase());
        if (duplicate) {
          showToast('Username sudah terpakai! Harap gunakan username lain.', 'error');
          return;
        }
        const newUsr: AdminUser = {
          id: newId,
          username: usrUsername,
          password: usrPassword,
          name: usrName,
          role: usrRole,
          createdAt: new Date().toISOString()
        };
        onUpdateUsers([...users, newUsr]);
        showToast('Akun Pengguna baru berhasil dibuat!', 'success');
      } else {
        const duplicate = users.some(u => u.username.toLowerCase() === usrUsername.toLowerCase() && u.id !== activeId);
        if (duplicate) {
          showToast('Username sudah terpakai oleh akun lain!', 'error');
          return;
        }
        const updated = users.map(u => {
          if (u.id === activeId) {
            return { ...u, username: usrUsername, password: usrPassword, name: usrName, role: usrRole };
          }
          return u;
        });
        onUpdateUsers(updated);
        showToast('Akun Pengguna berhasil diperbarui!', 'success');
      }
    } else if (activeTab === 'struktur') {
      if (modalMode === 'add') {
        const newId = `org-${Date.now().toString().slice(-4)}`;
        const newMember: OrgMember = {
          id: newId,
          name: orgName,
          role: orgRole,
          category: orgCategory,
          imageUrl: orgImageUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=300',
          orderIndex: Number(orgOrderIndex) || 1
        };
        onUpdateOrgMembers([...orgMembers, newMember]);
        showToast('Anggota Struktur Organisasi berhasil ditambahkan!', 'success');
      } else {
        const updated = orgMembers.map(o => {
          if (o.id === activeId) {
            return {
              ...o,
              name: orgName,
              role: orgRole,
              category: orgCategory,
              imageUrl: orgImageUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=300',
              orderIndex: Number(orgOrderIndex) || 1
            };
          }
          return o;
        });
        onUpdateOrgMembers(updated);
        showToast('Anggota Struktur Organisasi berhasil diperbarui!', 'success');
      }
    }

    setModalOpen(false);
  };

  // --- SPMB SPECIFIC ACTIONS ---
  const handleOpenSpmbAction = (applicant: SpmbApplicant) => {
    setSelectedApplicant(applicant);
    setSpmbStatus(applicant.status);
    setSpmbNotes(applicant.adminNotes);
  };

  const handleSaveSpmbAction = () => {
    if (!selectedApplicant) return;

    const updated = applicants.map(a => {
      if (a.id === selectedApplicant.id) {
        return { ...a, status: spmbStatus, adminNotes: spmbNotes };
      }
      return a;
    });

    onUpdateApplicants(updated);
    showToast(`Status berkas ${selectedApplicant.id} diperbarui menjadi ${spmbStatus}!`, 'success');
    setSelectedApplicant(null);
  };

  // --- DATA FILTERING & MEMOIZED LISTS ---
  const filteredStudents = useMemo(() => {
    return students.filter(s => {
      const matchSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.nisn.includes(searchQuery);
      return matchSearch;
    });
  }, [students, searchQuery]);

  const filteredTeachers = useMemo(() => {
    return teachers.filter(t => {
      const matchSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.nip.includes(searchQuery);
      return matchSearch;
    });
  }, [teachers, searchQuery]);

  const filteredMajors = useMemo(() => {
    return majors.filter(m => {
      return m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
             m.code.toLowerCase().includes(searchQuery.toLowerCase());
    });
  }, [majors, searchQuery]);

  const filteredApplicants = useMemo(() => {
    return applicants.filter(a => {
      return a.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
             a.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
             a.nisn.includes(searchQuery);
    });
  }, [applicants, searchQuery]);

  const filteredNews = useMemo(() => {
    return news.filter(n => {
      return n.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
             n.category.toLowerCase().includes(searchQuery.toLowerCase());
    });
  }, [news, searchQuery]);

  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      return u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
             u.username.toLowerCase().includes(searchQuery.toLowerCase());
    });
  }, [users, searchQuery]);

  const filteredOrgMembers = useMemo(() => {
    return orgMembers.filter(o => {
      return o.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
             o.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
             o.category.toLowerCase().includes(searchQuery.toLowerCase());
    });
  }, [orgMembers, searchQuery]);

  // Visual Custom Chart calculations for Majors (Students per Major)
  const chartData = useMemo(() => {
    return majors.map(m => {
      const count = students.filter(s => s.majorId === m.id).length;
      const appCount = applicants.filter(a => a.majorId1 === m.id).length;
      return {
        id: m.id,
        name: m.code,
        fullName: m.name,
        studentsCount: count,
        applicantsCount: appCount,
      };
    });
  }, [majors, students, applicants]);

  // Find max value in chart data for proper scaling
  const maxChartValue = useMemo(() => {
    const values = chartData.flatMap(d => [d.studentsCount, d.applicantsCount]);
    return Math.max(...values, 5); // Fallback to 5 to avoid division by 0
  }, [chartData]);

  return (
    <div className="h-full w-full flex bg-brand-950 overflow-hidden text-slate-100">
      
      {/* Sidebar navigation */}
      <aside className="w-64 bg-slate-900/60 border-r border-slate-800 flex flex-col h-full flex-shrink-0">
        <div className="h-20 flex items-center px-6 border-b border-slate-800 bg-slate-950/40">
          {settings.logoImageUrl ? (
            <img 
              src={settings.logoImageUrl} 
              alt="Logo" 
              className="w-9 h-9 object-contain rounded-xl mr-3 shadow-lg bg-slate-900/30"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-9 h-9 bg-gradient-to-r from-brand-600 to-vibrant-purple text-white rounded-xl flex items-center justify-center font-extrabold text-sm mr-3 shadow-lg">
              S6
            </div>
          )}
          <div className="flex flex-col">
            <span className="text-white font-extrabold text-xs tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-white to-indigo-300 truncate max-w-[130px]">
              {role === 'super_admin' ? 'Super Admin' : 'Petugas SPMB'}
            </span>
            <span className="text-[9px] text-vibrant-emerald font-black tracking-widest uppercase flex items-center gap-1 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-vibrant-emerald animate-ping"></span> ONLINE
            </span>
          </div>
        </div>

        <div className="p-4 flex-1 overflow-y-auto space-y-1.5">
          {role === 'super_admin' ? (
            <>
              <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 mt-4">Menu Utama</p>
              <button 
                onClick={() => { setActiveTab('dashboard'); setSearchQuery(''); }}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === 'dashboard' ? 'bg-indigo-600/15 text-white border border-indigo-500/20' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                }`}
              >
                <LayoutDashboard className="w-4.5 h-4.5 text-vibrant-cyan" /> Dashboard
              </button>
              
              <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 mt-6">Akademik</p>
              <button 
                onClick={() => { setActiveTab('siswa'); setSearchQuery(''); }}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === 'siswa' ? 'bg-indigo-600/15 text-white border border-indigo-500/20' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                }`}
              >
                <Users className="w-4.5 h-4.5 text-indigo-400" /> Data Siswa
              </button>
              <button 
                onClick={() => { setActiveTab('guru'); setSearchQuery(''); }}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === 'guru' ? 'bg-indigo-600/15 text-white border border-indigo-500/20' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                }`}
              >
                <Briefcase className="w-4.5 h-4.5 text-vibrant-emerald" /> Data Guru
              </button>
              <button 
                onClick={() => { setActiveTab('program'); setSearchQuery(''); }}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === 'program' ? 'bg-indigo-600/15 text-white border border-indigo-500/20' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                }`}
              >
                <Award className="w-4.5 h-4.5 text-vibrant-pink" /> Program Studi
              </button>

              <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 mt-6">Pendaftaran & Informasi</p>
              <button 
                onClick={() => { setActiveTab('spmb'); setSearchQuery(''); }}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === 'spmb' ? 'bg-indigo-600/15 text-white border border-indigo-500/20' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <UserCheck className="w-4.5 h-4.5 text-vibrant-purple" /> Berkas SPMB
                </span>
                {unprocessedCount > 0 && (
                  <span className="bg-vibrant-rose text-white text-[10px] font-black px-2 py-0.5 rounded-full animate-bounce">
                    {unprocessedCount}
                  </span>
                )}
              </button>
              <button 
                onClick={() => { setActiveTab('berita'); setSearchQuery(''); }}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === 'berita' ? 'bg-indigo-600/15 text-white border border-indigo-500/20' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                }`}
              >
                <Newspaper className="w-4.5 h-4.5 text-vibrant-amber" /> Kelola Berita
              </button>
              <button 
                onClick={() => { setActiveTab('struktur'); setSearchQuery(''); }}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === 'struktur' ? 'bg-indigo-600/15 text-white border border-indigo-500/20' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                }`}
              >
                <Users className="w-4.5 h-4.5 text-indigo-400" /> Struktur Sekolah
              </button>

              <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 mt-6">Manajemen Pengguna</p>
              <button 
                onClick={() => { setActiveTab('pengguna'); setSearchQuery(''); }}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === 'pengguna' ? 'bg-indigo-600/15 text-white border border-indigo-500/20' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                }`}
              >
                <ShieldCheck className="w-4.5 h-4.5 text-vibrant-cyan" /> Master Pengguna
              </button>
            </>
          ) : (
            <>
              <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 mt-4">Pendaftaran</p>
              <button 
                onClick={() => { setActiveTab('spmb'); setSearchQuery(''); }}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === 'spmb' ? 'bg-indigo-600/15 text-white border border-indigo-500/20' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <UserCheck className="w-4.5 h-4.5 text-vibrant-purple" /> Berkas SPMB
                </span>
                {unprocessedCount > 0 && (
                  <span className="bg-vibrant-rose text-white text-[10px] font-black px-2 py-0.5 rounded-full animate-bounce">
                    {unprocessedCount}
                  </span>
                )}
              </button>
            </>
          )}
        </div>

        <div className="p-4 border-t border-slate-800/80 bg-slate-950/20">
          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2.5 px-4 py-3 bg-slate-800/30 hover:bg-vibrant-rose/20 hover:text-white rounded-xl text-xs font-black transition-all border border-slate-700/50 hover:border-vibrant-rose/35 text-slate-300"
          >
            Keluar Sesi Admin
          </button>
        </div>
      </aside>

      {/* Main workspace frame */}
      <main className="flex-1 flex flex-col h-full overflow-hidden bg-brand-950">
        
        {/* Workspace Top Header */}
        <header className="h-20 bg-slate-900/40 border-b border-slate-800 flex items-center justify-between px-8 flex-shrink-0">
          <div>
            <h2 className="text-xl font-black text-white capitalize flex items-center gap-2">
              {activeTab === 'dashboard' && <LayoutDashboard className="w-5.5 h-5.5 text-vibrant-cyan" />}
              {activeTab === 'siswa' && <Users className="w-5.5 h-5.5 text-indigo-400" />}
              {activeTab === 'guru' && <Briefcase className="w-5.5 h-5.5 text-vibrant-emerald" />}
              {activeTab === 'program' && <Award className="w-5.5 h-5.5 text-vibrant-pink" />}
              {activeTab === 'spmb' && <UserCheck className="w-5.5 h-5.5 text-vibrant-purple" />}
              {activeTab === 'berita' && <Newspaper className="w-5.5 h-5.5 text-vibrant-amber" />}
              {activeTab === 'pengguna' && <ShieldCheck className="w-5.5 h-5.5 text-vibrant-cyan" />}
              {activeTab === 'struktur' && <Users className="w-5.5 h-5.5 text-indigo-300" />}
              {activeTab === 'dashboard' ? 'Dashboard Utama' : activeTab === 'pengguna' ? 'Master Pengguna' : activeTab === 'struktur' ? 'Struktur Organisasi' : `Kelola ${activeTab}`}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="h-8 w-[1px] bg-slate-800"></div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-500 to-vibrant-purple text-white flex items-center justify-center font-black text-xs shadow-md">
                ADM
              </div>
              <div className="hidden md:flex flex-col text-left">
                <span className="text-xs font-bold text-slate-200">System Admin</span>
                <span className="text-[10px] text-slate-400">admin@smkn6tebo</span>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Workspace Workspace */}
        <div className="flex-1 overflow-y-auto p-8">
          
          {/* ==================== TAB 1: DASHBOARD ==================== */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8 fade-in">
              {/* Quick statistics cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="glass-card rounded-2xl p-5 flex items-center gap-5 border border-slate-800 relative overflow-hidden">
                  <div className="absolute right-0 bottom-0 opacity-[0.02] text-white transform translate-x-2 translate-y-2">
                    <Users className="w-28 h-28" />
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/10">
                    <Users className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Siswa Terdata</p>
                    <p className="text-2.5xl font-black text-white mt-0.5">{students.length}</p>
                  </div>
                </div>

                <div className="glass-card rounded-2xl p-5 flex items-center gap-5 border border-slate-800 relative overflow-hidden">
                  <div className="absolute right-0 bottom-0 opacity-[0.02] text-white transform translate-x-2 translate-y-2">
                    <Briefcase className="w-28 h-28" />
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-vibrant-emerald/10 text-vibrant-emerald flex items-center justify-center border border-vibrant-emerald/10">
                    <Briefcase className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tenaga Pengajar</p>
                    <p className="text-2.5xl font-black text-white mt-0.5">{teachers.length}</p>
                  </div>
                </div>

                <div className="glass-card rounded-2xl p-5 flex items-center gap-5 border border-slate-800 relative overflow-hidden">
                  <div className="absolute right-0 bottom-0 opacity-[0.02] text-white transform translate-x-2 translate-y-2">
                    <UserCheck className="w-28 h-28" />
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-vibrant-purple/10 text-vibrant-purple flex items-center justify-center border border-vibrant-purple/10 relative">
                    <UserCheck className="w-5.5 h-5.5" />
                    {unprocessedCount > 0 && (
                      <span className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-vibrant-rose rounded-full border-2 border-brand-950"></span>
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Pendaftar SPMB</p>
                    <p className="text-2.5xl font-black text-white mt-0.5">{applicants.length}</p>
                  </div>
                </div>

                <div className="glass-card rounded-2xl p-5 flex items-center gap-5 border border-slate-800 relative overflow-hidden">
                  <div className="absolute right-0 bottom-0 opacity-[0.02] text-white transform translate-x-2 translate-y-2">
                    <Newspaper className="w-28 h-28" />
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-vibrant-amber/10 text-vibrant-amber flex items-center justify-center border border-vibrant-amber/10">
                    <Newspaper className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Berita Publik</p>
                    <p className="text-2.5xl font-black text-white mt-0.5">{news.length}</p>
                  </div>
                </div>
              </div>

              {/* TWO COLUMN GRID: CHART & QUICK EDIT PANEL */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* COLUMN 1: CHART VISUALIZATIONS */}
                <div className="lg:col-span-7 glass-card rounded-3xl p-6 border border-slate-800 space-y-6">
                  <div>
                    <h3 className="text-base font-black text-white flex items-center gap-2">
                      <Sparkles className="w-4.5 h-4.5 text-vibrant-cyan" /> Statistik Sebaran Program Keahlian
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">Perbandingan jumlah siswa aktif dan peminat pendaftaran baru per jurusan</p>
                  </div>

                  {/* CUSTOM ANIMATED SVG BAR GRAPH */}
                  <div className="pt-4 space-y-5">
                    {chartData.map((data, index) => {
                      const studentPct = (data.studentsCount / maxChartValue) * 100;
                      const applicantPct = (data.applicantsCount / maxChartValue) * 100;

                      return (
                        <div key={data.id} className="space-y-2">
                          <div className="flex justify-between items-center text-xs font-bold">
                            <span className="text-slate-200">{data.fullName} ({data.name})</span>
                            <span className="text-[10px] text-slate-400">
                              Siswa: <span className="text-white font-mono">{data.studentsCount}</span> | 
                              Pendaftar: <span className="text-vibrant-cyan font-mono">{data.applicantsCount}</span>
                            </span>
                          </div>
                          
                          {/* Bar Stack */}
                          <div className="space-y-1.5 bg-slate-950/40 p-2.5 rounded-xl border border-slate-800/50">
                            {/* Student Bar */}
                            <div className="flex items-center gap-3">
                              <span className="w-10 text-[9px] text-slate-500 font-bold uppercase tracking-wide">Siswa</span>
                              <div className="flex-1 h-3 bg-slate-900 rounded-full overflow-hidden">
                                <motion.div 
                                  initial={{ width: 0 }}
                                  animate={{ width: `${studentPct}%` }}
                                  transition={{ duration: 0.8, delay: index * 0.1 }}
                                  className="h-full bg-gradient-to-r from-indigo-600 to-indigo-500 rounded-full"
                                />
                              </div>
                            </div>
                            
                            {/* Applicant Bar */}
                            <div className="flex items-center gap-3">
                              <span className="w-10 text-[9px] text-slate-500 font-bold uppercase tracking-wide">SPMB</span>
                              <div className="flex-1 h-3 bg-slate-900 rounded-full overflow-hidden">
                                <motion.div 
                                  initial={{ width: 0 }}
                                  animate={{ width: `${applicantPct}%` }}
                                  transition={{ duration: 0.8, delay: index * 0.1 + 0.2 }}
                                  className="h-full bg-gradient-to-r from-vibrant-cyan to-brand-500 rounded-full"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  
                  <div className="pt-2 border-t border-slate-800 flex justify-center gap-6 text-[10px] font-black text-slate-400">
                    <span className="flex items-center gap-1.5"><span className="w-3 h-1.5 bg-indigo-500 rounded-full"></span> SISWA AKTIF</span>
                    <span className="flex items-center gap-1.5"><span className="w-3 h-1.5 bg-vibrant-cyan rounded-full"></span> CALON PENDAFTAR BARU</span>
                  </div>
                </div>

                {/* COLUMN 2: QUICK EDIT landing settings */}
                <div className="lg:col-span-5 glass-card rounded-3xl p-6 border border-slate-800 space-y-6">
                  <div>
                    <h3 className="text-base font-black text-white flex items-center gap-2">
                      <ImageIcon className="w-4.5 h-4.5 text-vibrant-pink" /> Visual Kustomisasi Landing
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">Ubah identitas dasar dan aset visual secara instan</p>
                  </div>

                  <div className="space-y-4 text-xs">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Nama Lembaga Sekolah</label>
                      <input 
                        type="text" 
                        value={schoolNameInput}
                        onChange={(e) => setSchoolNameInput(e.target.value)}
                        className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Slogan / Tagline Utama</label>
                      <input 
                        type="text" 
                        value={taglineInput}
                        onChange={(e) => setTaglineInput(e.target.value)}
                        className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none"
                      />
                    </div>

                    {/* Logo Web Kustomisasi */}
                    <div className="pt-2 border-t border-slate-800/80 mt-2 space-y-3">
                      <div className="flex justify-between items-center">
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Logo Web Sekolah</label>
                        {logoInput && (
                          <button
                            type="button"
                            onClick={() => setLogoInput('')}
                            className="text-[10px] font-bold text-vibrant-rose hover:underline"
                          >
                            Hapus Logo
                          </button>
                        )}
                      </div>
                      
                      <div className="flex gap-4 items-center">
                        <div className="w-16 h-16 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0">
                          {logoInput ? (
                            <img src={logoInput} alt="Preview Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                          ) : (
                            <span className="text-[10px] text-slate-500 font-bold">S6 (Default)</span>
                          )}
                        </div>
                        <div className="flex-1 space-y-2">
                          <input 
                            type="text" 
                            value={logoInput}
                            onChange={(e) => setLogoInput(e.target.value)}
                            placeholder="Tautan URL Logo (https://...)"
                            className="w-full px-3 py-2 glass-input rounded-xl focus:outline-none font-mono text-[11px]"
                          />
                          <div className="relative">
                            <input 
                              type="file" 
                              accept="image/*"
                              onChange={handleLogoUpload}
                              className="hidden" 
                              id="logo-file-upload"
                            />
                            <label 
                              htmlFor="logo-file-upload"
                              className="w-full inline-flex justify-center items-center px-4 py-2 bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-white rounded-xl cursor-pointer border border-slate-700/50 transition-all text-center"
                            >
                              📁 Unggah File Logo
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Hero Web Kustomisasi */}
                    <div className="pt-2 border-t border-slate-800/80 mt-2 space-y-3">
                      <div className="flex justify-between items-center">
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ilustrasi Hero Utama</label>
                        {heroInput && (
                          <button
                            type="button"
                            onClick={() => setHeroInput('')}
                            className="text-[10px] font-bold text-vibrant-rose hover:underline"
                          >
                            Reset Hero
                          </button>
                        )}
                      </div>
                      
                      <div className="flex gap-4 items-center">
                        <div className="w-16 h-16 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0">
                          {heroInput ? (
                            <img src={heroInput} alt="Preview Hero" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          ) : (
                            <span className="text-[10px] text-slate-500 font-bold">Kosong</span>
                          )}
                        </div>
                        <div className="flex-1 space-y-2">
                          <input 
                            type="text" 
                            value={heroInput}
                            onChange={(e) => setHeroInput(e.target.value)}
                            placeholder="Tautan URL Gambar (https://...)"
                            className="w-full px-3 py-2 glass-input rounded-xl focus:outline-none font-mono text-[11px]"
                          />
                          <div className="relative">
                            <input 
                              type="file" 
                              accept="image/*"
                              onChange={handleHeroUpload}
                              className="hidden" 
                              id="hero-file-upload"
                            />
                            <label 
                              htmlFor="hero-file-upload"
                              className="w-full inline-flex justify-center items-center px-4 py-2 bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-white rounded-xl cursor-pointer border border-slate-700/50 transition-all text-center"
                            >
                              📁 Unggah File Hero
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Preset Rekomendasi Ilustrasi:</p>
                      <div className="grid grid-cols-2 gap-2 text-[10px] font-black">
                        <button 
                          onClick={() => handleHeroPreset('https://illustrations.popsy.co/blue/studying-on-the-floor.svg')}
                          className="px-3 py-2 bg-slate-800 hover:bg-slate-700/50 rounded-xl transition-all border border-slate-700/30 text-left truncate"
                        >
                          📖 Membaca (Default)
                        </button>
                        <button 
                          onClick={() => handleHeroPreset('https://illustrations.popsy.co/blue/graduating.svg')}
                          className="px-3 py-2 bg-slate-800 hover:bg-slate-700/50 rounded-xl transition-all border border-slate-700/30 text-left truncate"
                        >
                          🎓 Kelulusan Siswa
                        </button>
                        <button 
                          onClick={() => handleHeroPreset('https://illustrations.popsy.co/blue/digital-nomad.svg')}
                          className="px-3 py-2 bg-slate-800 hover:bg-slate-700/50 rounded-xl transition-all border border-slate-700/30 text-left truncate"
                        >
                          💻 Teknologi Digital
                        </button>
                        <button 
                          onClick={() => handleHeroPreset('https://illustrations.popsy.co/blue/idea.svg')}
                          className="px-3 py-2 bg-slate-800 hover:bg-slate-700/50 rounded-xl transition-all border border-slate-700/30 text-left truncate"
                        >
                          💡 Inovasi Sains
                        </button>
                      </div>
                    </div>

                    {/* Kustomisasi Tulisan Komponen */}
                    <div className="pt-4 border-t border-slate-800 space-y-4">
                      <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Kustomisasi Tulisan Komponen</h4>
                      <div>
                        <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Teks Badge Hero</label>
                        <input 
                          type="text" 
                          value={heroBadgeInput} 
                          onChange={(e) => setHeroBadgeInput(e.target.value)}
                          placeholder="Contoh: Portal SPMB Gelombang Utama Aktif..."
                          className="w-full px-2.5 py-2 glass-input rounded-lg focus:outline-none" 
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Judul Utama Hero</label>
                        <input 
                          type="text" 
                          value={heroTitleInput} 
                          onChange={(e) => setHeroTitleInput(e.target.value)}
                          placeholder="Contoh: Maju Bersama"
                          className="w-full px-2.5 py-2 glass-input rounded-lg focus:outline-none" 
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Deskripsi Hero</label>
                        <textarea 
                          rows={2}
                          value={heroDescriptionInput} 
                          onChange={(e) => setHeroDescriptionInput(e.target.value)}
                          placeholder="Contoh: Menempa kompetensi keahlian unggul..."
                          className="w-full px-2.5 py-2 glass-input rounded-lg focus:outline-none resize-none text-xs" 
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Judul Struktur Organisasi</label>
                        <input 
                          type="text" 
                          value={strukturTitleInput} 
                          onChange={(e) => setStrukturTitleInput(e.target.value)}
                          placeholder="Contoh: Struktur Organisasi SMKN 6 Tebo"
                          className="w-full px-2.5 py-2 glass-input rounded-lg focus:outline-none" 
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Deskripsi Struktur Organisasi</label>
                        <textarea 
                          rows={2}
                          value={strukturSubtitleInput} 
                          onChange={(e) => setStrukturSubtitleInput(e.target.value)}
                          placeholder="Contoh: Sinergi pendidik profesional dan staf ahli..."
                          className="w-full px-2.5 py-2 glass-input rounded-lg focus:outline-none resize-none text-xs" 
                        />
                      </div>
                    </div>

                    {/* School Contact Data */}
                    <div className="pt-4 border-t border-slate-800 space-y-4">
                      <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Informasi Hubungi Kami (Footer)</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Telepon</label>
                          <input 
                            type="text" 
                            value={phoneInput} 
                            onChange={(e) => setPhoneInput(e.target.value)}
                            className="w-full px-2.5 py-2 glass-input rounded-lg focus:outline-none" 
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Email Sekolah</label>
                          <input 
                            type="text" 
                            value={emailInput} 
                            onChange={(e) => setEmailInput(e.target.value)}
                            className="w-full px-2.5 py-2 glass-input rounded-lg focus:outline-none" 
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Alamat Lembaga</label>
                        <textarea 
                          rows={2}
                          value={addressInput} 
                          onChange={(e) => setAddressInput(e.target.value)}
                          className="w-full px-2.5 py-2 glass-input rounded-lg focus:outline-none resize-none" 
                        />
                      </div>
                    </div>

                    <button
                      onClick={handleSaveSettings}
                      className="w-full py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-extrabold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer border border-indigo-400/20"
                    >
                      <Check className="w-4 h-4" /> Terapkan & Simpan Profil
                    </button>
                  </div>
                </div>

              </div>

              {/* Status Alert */}
              <div className="glass-card rounded-3xl p-6 border border-slate-800 flex items-start gap-4">
                <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-2xl border border-indigo-500/10">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-white">Sesi Pengamanan Sandboxed Berjalan</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed max-w-4xl">
                    Semua aktivitas penulisan, modifikasi data, dan kelola dokumen terenkripsi tersimpan secara lokal pada cache memori browser (Local Storage) Anda. Penyelarasan format PDF berkas menggunakan library <b>jsPDF</b> dan data lembar kerja Excel menggunakan <b>XLSX</b> bekerja penuh tanpa latensi server.
                  </p>
                </div>
              </div>

            </div>
          )}

          {/* ==================== GENERIC DATA TABLES ==================== */}
          {activeTab !== 'dashboard' && (
            <div className="space-y-6 fade-in flex flex-col h-full">
              
              {/* Table search & Actions header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative">
                  <Search className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Cari data ${activeTab === 'pengguna' ? 'pengguna' : activeTab === 'struktur' ? 'struktur' : activeTab}...`}
                    className="pl-11 pr-4 py-3 glass-input rounded-xl text-xs sm:text-sm font-semibold outline-none w-72"
                  />
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {/* Export buttons */}
                  {activeTab !== 'berita' && activeTab !== 'pengguna' && activeTab !== 'struktur' && (
                    <>
                      <button
                        onClick={handleExportExcel}
                        className="px-4 py-2.5 bg-emerald-600/15 hover:bg-emerald-600 text-vibrant-emerald hover:text-white rounded-xl text-xs font-black border border-emerald-500/20 hover:border-emerald-500/30 transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
                      >
                        <FileSpreadsheet className="w-4 h-4" /> Ekspor Excel
                      </button>
                      <button
                        onClick={handleExportPDF}
                        className="px-4 py-2.5 bg-indigo-600/15 hover:bg-indigo-600 text-indigo-300 hover:text-white rounded-xl text-xs font-black border border-indigo-500/20 hover:border-indigo-500/30 transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
                      >
                        <Printer className="w-4 h-4" /> Cetak PDF Rekap
                      </button>
                    </>
                  )}

                  {activeTab === 'spmb' && (
                    <button
                      onClick={() => setBulkUploadOpen(true)}
                      className="px-4 py-2.5 bg-indigo-600/15 hover:bg-indigo-600 text-indigo-300 hover:text-white rounded-xl text-xs font-black border border-indigo-500/20 hover:border-indigo-500/30 transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
                    >
                      <FileSpreadsheet className="w-4 h-4" /> Unggah Massal (XLSX)
                    </button>
                  )}

                  {/* Add action */}
                  {activeTab !== 'spmb' && (
                    <button
                      onClick={handleOpenAddModal}
                      className="px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-vibrant-purple hover:from-indigo-500 hover:to-vibrant-purple text-white rounded-xl text-xs font-black shadow-lg transition-all flex items-center gap-1.5 cursor-pointer border border-indigo-400/20"
                    >
                      <Plus className="w-4 h-4" /> Tambah {activeTab === 'program' ? 'Jurusan' : activeTab === 'berita' ? 'Berita' : activeTab === 'pengguna' ? 'Pengguna' : activeTab === 'struktur' ? 'Anggota' : activeTab} baru
                    </button>
                  )}
                </div>
              </div>

              {/* TABLE CANVAS */}
              <div className="glass-card rounded-2xl flex-1 overflow-hidden border border-slate-800">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm text-slate-300">
                    
                    {/* --- STUDENTS TABLE HEAD --- */}
                    {activeTab === 'siswa' && (
                      <>
                        <thead className="bg-slate-900/80 text-slate-200 font-extrabold uppercase text-[10px] border-b border-slate-800 tracking-wider">
                          <tr>
                            <th className="px-6 py-4">ID</th>
                            <th className="px-6 py-4">Nama Siswa</th>
                            <th className="px-6 py-4">NISN</th>
                            <th className="px-6 py-4">L/P</th>
                            <th className="px-6 py-4">Kelas</th>
                            <th className="px-6 py-4">Konsentrasi Jurusan</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-center">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/50 font-medium">
                          {filteredStudents.length > 0 ? (
                            filteredStudents.map(s => (
                              <tr key={s.id} className="hover:bg-slate-900/30 transition-colors">
                                <td className="px-6 py-4 font-mono text-[10px] text-slate-400">{s.id}</td>
                                <td className="px-6 py-4 font-bold text-white">{s.name}</td>
                                <td className="px-6 py-4 font-mono text-slate-300">{s.nisn}</td>
                                <td className="px-6 py-4">{s.gender === 'Laki-laki' ? 'L' : 'P'}</td>
                                <td className="px-6 py-4 font-bold text-indigo-300">{s.className}</td>
                                <td className="px-6 py-4">{majors.find(m => m.id === s.majorId)?.name || '-'}</td>
                                <td className="px-6 py-4">
                                  <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black ${
                                    s.status === 'Aktif' ? 'bg-emerald-500/10 text-vibrant-emerald border border-emerald-500/20' : 'bg-slate-800 text-slate-400'
                                  }`}>
                                    {s.status}
                                  </span>
                                </td>
                                <td className="px-6 py-4">
                                  <div className="flex justify-center gap-2">
                                    <button onClick={() => handleOpenEditModal(s)} className="p-1.5 bg-slate-800 hover:bg-indigo-600 hover:text-white rounded-lg transition-colors cursor-pointer"><Edit className="w-3.5 h-3.5" /></button>
                                    <button onClick={() => handleDeleteItem(s.id)} className="p-1.5 bg-slate-800 hover:bg-vibrant-rose hover:text-white rounded-lg transition-colors cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                                  </div>
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr><td colSpan={8} className="px-6 py-8 text-center text-slate-500">Gagal menemukan data siswa.</td></tr>
                          )}
                        </tbody>
                      </>
                    )}

                    {/* --- TEACHERS TABLE HEAD --- */}
                    {activeTab === 'guru' && (
                      <>
                        <thead className="bg-slate-900/80 text-slate-200 font-extrabold uppercase text-[10px] border-b border-slate-800 tracking-wider">
                          <tr>
                            <th className="px-6 py-4">ID</th>
                            <th className="px-6 py-4">Nama Lengkap</th>
                            <th className="px-6 py-4">NIP</th>
                            <th className="px-6 py-4">L/P</th>
                            <th className="px-6 py-4">Mata Pelajaran Diampu</th>
                            <th className="px-6 py-4">Kepegawaian</th>
                            <th className="px-6 py-4 text-center">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/50 font-medium">
                          {filteredTeachers.length > 0 ? (
                            filteredTeachers.map(t => (
                              <tr key={t.id} className="hover:bg-slate-900/30 transition-colors">
                                <td className="px-6 py-4 font-mono text-[10px] text-slate-400">{t.id}</td>
                                <td className="px-6 py-4 font-bold text-white">{t.name}</td>
                                <td className="px-6 py-4 font-mono text-slate-300">{t.nip}</td>
                                <td className="px-6 py-4">{t.gender === 'Laki-laki' ? 'L' : 'P'}</td>
                                <td className="px-6 py-4 font-semibold text-vibrant-cyan">{t.subject}</td>
                                <td className="px-6 py-4">
                                  <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black ${
                                    t.status === 'PNS' ? 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20' : 'bg-slate-800 text-slate-400'
                                  }`}>
                                    {t.status}
                                  </span>
                                </td>
                                <td className="px-6 py-4">
                                  <div className="flex justify-center gap-2">
                                    <button onClick={() => handleOpenEditModal(t)} className="p-1.5 bg-slate-800 hover:bg-indigo-600 hover:text-white rounded-lg transition-colors cursor-pointer"><Edit className="w-3.5 h-3.5" /></button>
                                    <button onClick={() => handleDeleteItem(t.id)} className="p-1.5 bg-slate-800 hover:bg-vibrant-rose hover:text-white rounded-lg transition-colors cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                                  </div>
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr><td colSpan={7} className="px-6 py-8 text-center text-slate-500">Gagal menemukan data guru.</td></tr>
                          )}
                        </tbody>
                      </>
                    )}

                    {/* --- MAJORS TABLE HEAD --- */}
                    {activeTab === 'program' && (
                      <>
                        <thead className="bg-slate-900/80 text-slate-200 font-extrabold uppercase text-[10px] border-b border-slate-800 tracking-wider">
                          <tr>
                            <th className="px-6 py-4">ID</th>
                            <th className="px-6 py-4">Kode</th>
                            <th className="px-6 py-4">Nama Konsentrasi Keahlian</th>
                            <th className="px-6 py-4 text-center">Daya Tampung</th>
                            <th className="px-6 py-4">Prasarana</th>
                            <th className="px-6 py-4 text-center">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/50 font-medium">
                          {filteredMajors.length > 0 ? (
                            filteredMajors.map(m => (
                              <tr key={m.id} className="hover:bg-slate-900/30 transition-colors">
                                <td className="px-6 py-4 font-mono text-[10px] text-slate-400">{m.id}</td>
                                <td className="px-6 py-4 font-mono font-bold text-vibrant-pink">{m.code}</td>
                                <td className="px-6 py-4 font-bold text-white">{m.name}</td>
                                <td className="px-6 py-4 text-center font-bold">{m.capacity} Siswa</td>
                                <td className="px-6 py-4 truncate max-w-[200px]" title={m.facilities.join(', ')}>{m.facilities.join(', ')}</td>
                                <td className="px-6 py-4">
                                  <div className="flex justify-center gap-2">
                                    <button onClick={() => handleOpenEditModal(m)} className="p-1.5 bg-slate-800 hover:bg-indigo-600 hover:text-white rounded-lg transition-colors cursor-pointer"><Edit className="w-3.5 h-3.5" /></button>
                                    <button onClick={() => handleDeleteItem(m.id)} className="p-1.5 bg-slate-800 hover:bg-vibrant-rose hover:text-white rounded-lg transition-colors cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                                  </div>
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr><td colSpan={6} className="px-6 py-8 text-center text-slate-500">Gagal menemukan data program studi.</td></tr>
                          )}
                        </tbody>
                      </>
                    )}

                    {/* --- ADMISSIONS SPMB TABLE HEAD --- */}
                    {activeTab === 'spmb' && (
                      <>
                        <thead className="bg-slate-900/80 text-slate-200 font-extrabold uppercase text-[10px] border-b border-slate-800 tracking-wider">
                          <tr>
                            <th className="px-6 py-4">Kode Berkas</th>
                            <th className="px-6 py-4">Nama Lengkap</th>
                            <th className="px-6 py-4">Asal SMP</th>
                            <th className="px-6 py-4">Jurusan Utama</th>
                            <th className="px-6 py-4">No. WA</th>
                            <th className="px-6 py-4">Status Seleksi</th>
                            <th className="px-6 py-4 text-center">Verifikasi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/50 font-medium">
                          {filteredApplicants.length > 0 ? (
                            filteredApplicants.map(a => (
                              <tr key={a.id} className="hover:bg-slate-900/30 transition-colors">
                                <td className="px-6 py-4 font-mono font-bold text-indigo-400">{a.id}</td>
                                <td className="px-6 py-4 font-bold text-white">
                                  <div className="flex items-center gap-2.5">
                                    <img src={a.photoUrl} alt="" className="w-6.5 h-6.5 rounded-full object-cover border border-slate-700 flex-shrink-0" referrerPolicy="no-referrer" />
                                    {a.name}
                                  </div>
                                </td>
                                <td className="px-6 py-4 font-semibold text-slate-300">{a.originSchool}</td>
                                <td className="px-6 py-4">{majors.find(m => m.id === a.majorId1)?.name || '-'}</td>
                                <td className="px-6 py-4 font-mono text-[11px] text-slate-400">{a.whatsapp}</td>
                                <td className="px-6 py-4">
                                  <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                                    a.status === 'Diterima' ? 'bg-emerald-500/10 text-vibrant-emerald border border-emerald-500/20' :
                                    a.status === 'Cadangan' ? 'bg-amber-500/10 text-vibrant-amber border border-amber-500/20' :
                                    a.status === 'Ditolak' ? 'bg-rose-500/10 text-vibrant-rose border border-rose-500/20' :
                                    'bg-indigo-500/10 text-vibrant-cyan border border-indigo-500/20'
                                  }`}>
                                    {a.status}
                                  </span>
                                </td>
                                <td className="px-6 py-4">
                                  <div className="flex justify-center gap-2">
                                    <button 
                                      onClick={() => handleOpenSpmbAction(a)} 
                                      className="px-2.5 py-1.5 bg-slate-800 hover:bg-indigo-600 text-white rounded-lg transition-colors cursor-pointer text-xs font-bold flex items-center gap-1"
                                    >
                                      <Eye className="w-3.5 h-3.5" /> Nilai Berkas
                                    </button>
                                    <button onClick={() => handleDeleteItem(a.id)} className="p-1.5 bg-slate-800 hover:bg-vibrant-rose hover:text-white rounded-lg transition-colors cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                                  </div>
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr><td colSpan={7} className="px-6 py-8 text-center text-slate-500">Belum ada berkas pendaftaran yang masuk.</td></tr>
                          )}
                        </tbody>
                      </>
                    )}

                    {/* --- NEWS TABLE HEAD --- */}
                    {activeTab === 'berita' && (
                      <>
                        <thead className="bg-slate-900/80 text-slate-200 font-extrabold uppercase text-[10px] border-b border-slate-800 tracking-wider">
                          <tr>
                            <th className="px-6 py-4">ID</th>
                            <th className="px-6 py-4">Judul Berita / Publikasi</th>
                            <th className="px-6 py-4">Kategori</th>
                            <th className="px-6 py-4">Tanggal Rilis</th>
                            <th className="px-6 py-4">Penulis</th>
                            <th className="px-6 py-4 text-center">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/50 font-medium">
                          {filteredNews.length > 0 ? (
                            filteredNews.map(n => (
                              <tr key={n.id} className="hover:bg-slate-900/30 transition-colors">
                                <td className="px-6 py-4 font-mono text-[10px] text-slate-400">{n.id}</td>
                                <td className="px-6 py-4 font-bold text-white truncate max-w-[320px]" title={n.title}>{n.title}</td>
                                <td className="px-6 py-4">
                                  <span className="px-2.5 py-0.5 rounded-full text-[9px] font-black bg-indigo-500/10 text-indigo-300 border border-indigo-500/10">
                                    {n.category}
                                  </span>
                                </td>
                                <td className="px-6 py-4 font-mono text-slate-300">{n.date}</td>
                                <td className="px-6 py-4 text-slate-400 font-bold">{n.author}</td>
                                <td className="px-6 py-4">
                                  <div className="flex justify-center gap-2">
                                    <button onClick={() => handleOpenEditModal(n)} className="p-1.5 bg-slate-800 hover:bg-indigo-600 hover:text-white rounded-lg transition-colors cursor-pointer"><Edit className="w-3.5 h-3.5" /></button>
                                    <button onClick={() => handleDeleteItem(n.id)} className="p-1.5 bg-slate-800 hover:bg-vibrant-rose hover:text-white rounded-lg transition-colors cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                                  </div>
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr><td colSpan={6} className="px-6 py-8 text-center text-slate-500">Gagal menemukan data berita.</td></tr>
                          )}
                        </tbody>
                      </>
                    )}

                    {/* --- USERS TABLE HEAD & BODY --- */}
                    {activeTab === 'pengguna' && (
                      <>
                        <thead className="bg-slate-900/80 text-slate-200 font-extrabold uppercase text-[10px] border-b border-slate-800 tracking-wider">
                          <tr>
                            <th className="px-6 py-4">ID</th>
                            <th className="px-6 py-4">Nama Lengkap</th>
                            <th className="px-6 py-4">Username</th>
                            <th className="px-6 py-4">Sandi (Password)</th>
                            <th className="px-6 py-4">Peran (Role)</th>
                            <th className="px-6 py-4">Dibuat Pada</th>
                            <th className="px-6 py-4 text-center">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/50 font-medium">
                          {filteredUsers.length > 0 ? (
                            filteredUsers.map(u => (
                              <tr key={u.id} className="hover:bg-slate-900/30 transition-colors">
                                <td className="px-6 py-4 font-mono text-[10px] text-slate-400">{u.id}</td>
                                <td className="px-6 py-4 font-bold text-white">{u.name}</td>
                                <td className="px-6 py-4 font-mono text-vibrant-cyan">{u.username}</td>
                                <td className="px-6 py-4 font-mono text-slate-400">{u.password || '******'}</td>
                                <td className="px-6 py-4">
                                  <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black ${
                                    u.role === 'super_admin' 
                                      ? 'bg-vibrant-pink/10 text-vibrant-pink border border-vibrant-pink/15' 
                                      : 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/15'
                                  }`}>
                                    {u.role === 'super_admin' ? 'Super Admin' : 'Panitia SPMB'}
                                  </span>
                                </td>
                                <td className="px-6 py-4 font-mono text-slate-300">
                                  {u.createdAt ? new Date(u.createdAt).toLocaleDateString('id-ID', { dateStyle: 'medium' }) : '-'}
                                </td>
                                <td className="px-6 py-4">
                                  <div className="flex justify-center gap-2">
                                    <button 
                                      onClick={() => handleOpenEditModal(u)} 
                                      className="p-1.5 bg-slate-800 hover:bg-indigo-600 hover:text-white rounded-lg transition-colors cursor-pointer"
                                      title="Edit Pengguna"
                                    >
                                      <Edit className="w-3.5 h-3.5" />
                                    </button>
                                    <button 
                                      onClick={() => handleDeleteItem(u.id)} 
                                      className="p-1.5 bg-slate-800 hover:bg-vibrant-rose hover:text-white rounded-lg transition-colors cursor-pointer"
                                      title="Hapus Pengguna"
                                      disabled={users.length <= 1}
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr><td colSpan={7} className="px-6 py-8 text-center text-slate-500">Gagal menemukan data pengguna.</td></tr>
                          )}
                        </tbody>
                      </>
                    )}

                    {/* --- STRUKTUR ORGANISASI TABLE HEAD & BODY --- */}
                    {activeTab === 'struktur' && (
                      <>
                        <thead className="bg-slate-900/80 text-slate-200 font-extrabold uppercase text-[10px] border-b border-slate-800 tracking-wider">
                          <tr>
                            <th className="px-6 py-4 text-center">Foto</th>
                            <th className="px-6 py-4">Nama Lengkap</th>
                            <th className="px-6 py-4">Jabatan / Peran</th>
                            <th className="px-6 py-4">Kategori Struktur</th>
                            <th className="px-6 py-4 text-center">Urutan</th>
                            <th className="px-6 py-4 text-center">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/50 font-medium">
                          {filteredOrgMembers.length > 0 ? (
                            filteredOrgMembers.map(o => (
                              <tr key={o.id} className="hover:bg-slate-900/30 transition-colors">
                                <td className="px-6 py-3 text-center">
                                  <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-800 border border-slate-700 mx-auto flex items-center justify-center">
                                    {o.imageUrl ? (
                                      <img src={o.imageUrl} alt={o.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                    ) : (
                                      <div className="w-full h-full flex items-center justify-center text-slate-400 font-extrabold text-sm uppercase bg-slate-900">
                                        {o.name.charAt(0)}
                                      </div>
                                    )}
                                  </div>
                                </td>
                                <td className="px-6 py-4 font-bold text-white">{o.name}</td>
                                <td className="px-6 py-4 font-mono text-xs text-vibrant-cyan">{o.role}</td>
                                <td className="px-6 py-4">
                                  <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase ${
                                    o.category === 'kepala' 
                                      ? 'bg-vibrant-pink/10 text-vibrant-pink border border-vibrant-pink/15' 
                                      : o.category === 'wakil'
                                      ? 'bg-vibrant-cyan/10 text-vibrant-cyan border border-vibrant-cyan/15'
                                      : o.category === 'kaprog'
                                      ? 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/15'
                                      : 'bg-slate-800 text-slate-400 border border-slate-700/50'
                                  }`}>
                                    {o.category === 'kepala' ? 'Pimpinan' : o.category === 'wakil' ? 'Waka' : o.category === 'kaprog' ? 'Ketua Jurusan' : o.category === 'pembina' ? 'Pembina OSIS' : o.category === 'rohis' ? 'Rohis' : o.category === 'staf' ? 'Staf' : 'Lainnya'}
                                  </span>
                                </td>
                                <td className="px-6 py-4 text-center font-mono font-bold text-slate-350">
                                  {o.orderIndex}
                                </td>
                                <td className="px-6 py-4">
                                  <div className="flex justify-center gap-2">
                                    <button 
                                      onClick={() => handleOpenEditModal(o)} 
                                      className="p-1.5 bg-slate-800 hover:bg-indigo-600 hover:text-white rounded-lg transition-colors cursor-pointer"
                                      title="Edit Anggota"
                                    >
                                      <Edit className="w-3.5 h-3.5" />
                                    </button>
                                    <button 
                                      onClick={() => handleDeleteItem(o.id)} 
                                      className="p-1.5 bg-slate-800 hover:bg-vibrant-rose hover:text-white rounded-lg transition-colors cursor-pointer"
                                      title="Hapus Anggota"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr><td colSpan={6} className="px-6 py-8 text-center text-slate-500">Gagal menemukan data struktur organisasi.</td></tr>
                          )}
                        </tbody>
                      </>
                    )}

                  </table>
                </div>

                {/* Table Footer */}
                <div className="p-4 bg-slate-900/40 border-t border-slate-800 text-xs text-slate-400 font-bold flex justify-between items-center">
                  <span>
                    Total: {
                      activeTab === 'siswa' ? filteredStudents.length :
                      activeTab === 'guru' ? filteredTeachers.length :
                      activeTab === 'program' ? filteredMajors.length :
                      activeTab === 'spmb' ? filteredApplicants.length : 
                      activeTab === 'pengguna' ? filteredUsers.length :
                      activeTab === 'struktur' ? filteredOrgMembers.length : filteredNews.length
                    } Data Terdaftar
                  </span>
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">
                    Sistem Manajemen SMK Negeri 6 Tebo
                  </span>
                </div>
              </div>

            </div>
          )}

        </div>
      </main>

      {/* ==================== GLOBAL CRUD EDIT/ADD MODAL ==================== */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[110] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="glass-card rounded-3xl w-full max-w-2xl p-8 relative border border-slate-800 max-h-[90vh] overflow-y-auto"
            >
              {/* Close */}
              <button 
                onClick={() => setModalOpen(false)}
                className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800/50 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-lg font-black text-white border-b border-slate-800 pb-3 mb-6 capitalize">
                {modalMode === 'add' ? 'Tambah' : 'Edit'} Data {
                  activeTab === 'siswa' ? 'Siswa' :
                  activeTab === 'guru' ? 'Guru' :
                  activeTab === 'program' ? 'Jurusan' : 'Berita Publik'
                }
              </h3>

              <form onSubmit={handleFormSubmit} className="space-y-5 text-xs sm:text-sm font-semibold text-slate-300">
                
                {/* --- 1. STUDENT FORM --- */}
                {activeTab === 'siswa' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Nama Lengkap</label>
                      <input 
                        type="text" 
                        value={stdName} 
                        onChange={(e) => setStdName(e.target.value)}
                        required 
                        className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">NISN SMP</label>
                      <input 
                        type="text" 
                        value={stdNisn} 
                        onChange={(e) => setStdNisn(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        required 
                        pattern="\d{10}"
                        className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none font-mono" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Jenis Kelamin</label>
                      <select 
                        value={stdGender} 
                        onChange={(e) => setStdGender(e.target.value as any)}
                        className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none"
                      >
                        <option value="Laki-laki">Laki-laki</option>
                        <option value="Perempuan">Perempuan</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Kelas (Aktif)</label>
                      <input 
                        type="text" 
                        value={stdClass} 
                        onChange={(e) => setStdClass(e.target.value)}
                        placeholder="Misal: X TKJ 1, XI DKV 2" 
                        required 
                        className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Konsentrasi Jurusan</label>
                      <select 
                        value={stdMajorId} 
                        onChange={(e) => setStdMajorId(e.target.value)}
                        required
                        className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none"
                      >
                        {majors.map(m => (
                          <option key={m.id} value={m.id}>{m.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Status Siswa</label>
                      <select 
                        value={stdStatus} 
                        onChange={(e) => setStdStatus(e.target.value as any)}
                        className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none"
                      >
                        <option value="Aktif">Aktif</option>
                        <option value="Alumni">Alumni</option>
                        <option value="Keluar">Keluar / Mutasi</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* --- 2. TEACHER FORM --- */}
                {activeTab === 'guru' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Nama Lengkap &amp; Gelar</label>
                      <input 
                        type="text" 
                        value={tchName} 
                        onChange={(e) => setTchName(e.target.value)}
                        required 
                        className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">NIP (Nomor Induk Pegawai)</label>
                      <input 
                        type="text" 
                        value={tchNip} 
                        onChange={(e) => setTchNip(e.target.value)}
                        placeholder="Tulis '-' jika GTT/Honor"
                        className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none font-mono" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Jenis Kelamin</label>
                      <select 
                        value={tchGender} 
                        onChange={(e) => setTchGender(e.target.value as any)}
                        className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none"
                      >
                        <option value="Laki-laki">Laki-laki</option>
                        <option value="Perempuan">Perempuan</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Mata Pelajaran Utama</label>
                      <input 
                        type="text" 
                        value={tchSubject} 
                        onChange={(e) => setTchSubject(e.target.value)}
                        placeholder="Misal: Pemrograman Web, Fisika Otomotif" 
                        required 
                        className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none" 
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Status Kepegawaian</label>
                      <select 
                        value={tchStatus} 
                        onChange={(e) => setTchStatus(e.target.value as any)}
                        className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none"
                      >
                        <option value="PNS">Pegawai Negeri Sipil (PNS)</option>
                        <option value="GTT">Guru Tidak Tetap (GTT)</option>
                        <option value="Honor">Guru Komite / Honor</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* --- 3. MAJOR FORM --- */}
                {activeTab === 'program' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Nama Konsentrasi Keahlian</label>
                        <input 
                          type="text" 
                          value={mjName} 
                          onChange={(e) => setMjName(e.target.value)}
                          required 
                          className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none" 
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Kode Singkatan</label>
                        <input 
                          type="text" 
                          value={mjCode} 
                          onChange={(e) => setMjCode(e.target.value)}
                          placeholder="Misal: TKJ, AKL"
                          required 
                          className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none font-mono" 
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Daya Tampung Seleksi (Siswa)</label>
                        <input 
                          type="number" 
                          value={mjCapacity} 
                          onChange={(e) => setMjCapacity(Number(e.target.value))}
                          required 
                          className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none" 
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Ikon Tampilan (Lucide name)</label>
                        <select 
                          value={mjIcon} 
                          onChange={(e) => setMjIcon(e.target.value)}
                          className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none"
                        >
                          <option value="Network">Network (TKJ)</option>
                          <option value="Wrench">Wrench (TKRO)</option>
                          <option value="Calculator">Calculator (AKL)</option>
                          <option value="Palette">Palette (DKV)</option>
                          <option value="Award">Award</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Ringkasan Deskripsi Jurusan</label>
                      <textarea 
                        rows={3}
                        value={mjDesc} 
                        onChange={(e) => setMjDesc(e.target.value)}
                        required 
                        className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none resize-none" 
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Fasilitas &amp; Prasarana (Pisahkan dengan koma)</label>
                        <input 
                          type="text" 
                          value={mjFacilities} 
                          onChange={(e) => setMjFacilities(e.target.value)}
                          placeholder="Lab Cisco, Engine EFI Trainer, Bengkel Industri"
                          required 
                          className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none" 
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Prospek Karir Utama (Pisahkan dengan koma)</label>
                        <input 
                          type="text" 
                          value={mjCareers} 
                          onChange={(e) => setMjCareers(e.target.value)}
                          placeholder="Network Administrator, Teknisi Otomotif, Akuntan"
                          required 
                          className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none" 
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">URL Tautan Gambar Ilustrasi</label>
                      <input 
                        type="text" 
                        value={mjImage} 
                        onChange={(e) => setMjImage(e.target.value)}
                        required 
                        className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none font-mono" 
                      />
                    </div>

                    <div className="pt-4 border-t border-slate-800/80 space-y-3">
                      <div className="flex justify-between items-center">
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Logo / Ikon Kustom Jurusan</label>
                        {mjLogo && (
                          <button
                            type="button"
                            onClick={() => setMjLogo('')}
                            className="text-[10px] font-bold text-vibrant-rose hover:underline"
                          >
                            Hapus Logo
                          </button>
                        )}
                      </div>
                      
                      <div className="flex gap-4 items-center">
                        <div className="w-14 h-14 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-center overflow-hidden flex-shrink-0">
                          {mjLogo ? (
                            <img src={mjLogo} alt="Preview Logo" className="w-full h-full object-contain p-1" referrerPolicy="no-referrer" />
                          ) : (
                            <div className="text-center p-1">
                              <ImageIcon className="w-4 h-4 text-slate-500 mx-auto mb-0.5" />
                              <span className="text-[8px] text-slate-500 font-bold block">Bawaan</span>
                            </div>
                          )}
                        </div>
                        <div className="flex-1 space-y-2">
                          <input 
                            type="text" 
                            value={mjLogo}
                            onChange={(e) => setMjLogo(e.target.value)}
                            placeholder="Tautan URL Logo (https://...) atau unggah di bawah"
                            className="w-full px-3 py-2 glass-input rounded-xl focus:outline-none font-mono text-xs"
                          />
                          <div>
                            <input 
                              type="file" 
                              accept="image/*"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  const reader = new FileReader();
                                  reader.onloadend = () => {
                                    setMjLogo(reader.result as string);
                                    showToast('Logo kustom jurusan berhasil diunggah!', 'success');
                                  };
                                  reader.readAsDataURL(file);
                                }
                              }}
                              className="hidden" 
                              id="mj-logo-file-upload"
                            />
                            <label 
                              htmlFor="mj-logo-file-upload"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[10px] font-black transition-colors cursor-pointer border border-slate-700/50"
                            >
                              📁 Unggah File Logo
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* --- 4. NEWS FORM --- */}
                {activeTab === 'berita' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                      <div className="sm:col-span-3">
                        <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Judul Pengumuman / Berita Utama</label>
                        <input 
                          type="text" 
                          value={nwTitle} 
                          onChange={(e) => setNwTitle(e.target.value)}
                          required 
                          className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none" 
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Kategori</label>
                        <select 
                          value={nwCategory} 
                          onChange={(e) => setNwCategory(e.target.value as any)}
                          className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none"
                        >
                          <option value="Pengumuman">Pengumuman</option>
                          <option value="Prestasi">Prestasi</option>
                          <option value="Akademik">Akademik</option>
                          <option value="Kegiatan">Kegiatan</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Ringkasan Singkat (Muncul di Halaman Depan)</label>
                      <input 
                        type="text" 
                        value={nwSummary} 
                        onChange={(e) => setNwSummary(e.target.value)}
                        required 
                        className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none" 
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Konten Isi Berita Lengkap</label>
                      <textarea 
                        rows={6}
                        value={nwContent} 
                        onChange={(e) => setNwContent(e.target.value)}
                        required 
                        className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none resize-none font-serif text-sm leading-relaxed" 
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Tautan URL Gambar Unsplash</label>
                      <input 
                        type="text" 
                        value={nwImage} 
                        onChange={(e) => setNwImage(e.target.value)}
                        required 
                        className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none font-mono" 
                      />
                    </div>
                  </div>
                )}

                {/* --- 5. USER ACCOUNTS FORM --- */}
                {activeTab === 'pengguna' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Nama Lengkap Pengguna</label>
                        <input 
                          type="text" 
                          value={usrName} 
                          onChange={(e) => setUsrName(e.target.value)}
                          required 
                          placeholder="Contoh: Budi Santoso, S.Pd"
                          className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none" 
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Peran / Hak Akses (Role)</label>
                        <select 
                          value={usrRole} 
                          onChange={(e) => setUsrRole(e.target.value as any)}
                          className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none text-slate-300 bg-slate-900"
                        >
                          <option value="super_admin" className="bg-slate-900">Super Admin (Akses Penuh)</option>
                          <option value="spmb_admin" className="bg-slate-900">Panitia SPMB (Hanya Seleksi)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Username Login</label>
                        <input 
                          type="text" 
                          value={usrUsername} 
                          onChange={(e) => setUsrUsername(e.target.value)}
                          required 
                          placeholder="Masukkan username unik"
                          disabled={modalMode === 'edit' && (activeId === 'usr-1' || activeId === 'usr-2')}
                          className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none font-mono disabled:opacity-50" 
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Kata Sandi (Password)</label>
                        <input 
                          type="text" 
                          value={usrPassword} 
                          onChange={(e) => setUsrPassword(e.target.value)}
                          required 
                          placeholder="Masukkan password login"
                          className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none font-mono" 
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* --- 6. STRUKTUR ORGANISASI FORM --- */}
                {activeTab === 'struktur' && (
                  <div className="space-y-4 text-left">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Nama Lengkap</label>
                        <input 
                          type="text" 
                          value={orgName} 
                          onChange={(e) => setOrgName(e.target.value)}
                          required 
                          placeholder="Contoh: Drs. H. Tamrin, M.Pd"
                          className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none text-white text-sm" 
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Jabatan / Peran</label>
                        <input 
                          type="text" 
                          value={orgRole} 
                          onChange={(e) => setOrgRole(e.target.value)}
                          required 
                          placeholder="Contoh: Kepala SMKN 6 Tebo, Waka Kurikulum, dll."
                          className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none text-white text-sm" 
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Kategori Struktur</label>
                        <select 
                          value={orgCategory} 
                          onChange={(e) => setOrgCategory(e.target.value as any)}
                          className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none text-slate-300 bg-slate-900 text-sm"
                        >
                          <option value="kepala" className="bg-slate-900">Pimpinan Utama / Kepala Sekolah</option>
                          <option value="wakil" className="bg-slate-900">Wakil Kepala Sekolah</option>
                          <option value="kaprog" className="bg-slate-900">Ketua Jurusan / Kepala Program Keahlian</option>
                          <option value="pembina" className="bg-slate-900">Pembina OSIS</option>
                          <option value="rohis" className="bg-slate-900">Pembina Rohis</option>
                          <option value="staf" className="bg-slate-900">Staf Administrasi / Tata Usaha</option>
                          <option value="lainnya" className="bg-slate-900">Struktur Lainnya</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase">Urutan Tampilan (Display Order)</label>
                        <input 
                          type="number" 
                          value={orgOrderIndex} 
                          onChange={(e) => setOrgOrderIndex(Number(e.target.value) || 1)}
                          required 
                          min="1"
                          className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none text-white text-sm" 
                        />
                      </div>
                    </div>

                    {/* Image handling block */}
                    <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 space-y-3.5">
                      <span className="block text-xs font-bold text-slate-300 uppercase">Foto Profil Anggota</span>
                      <div className="flex flex-col sm:flex-row items-center gap-4">
                        {/* Profile preview */}
                        <div className="w-16 h-16 rounded-full overflow-hidden bg-slate-950 border border-slate-800 flex-shrink-0 flex items-center justify-center">
                          {orgImageUrl ? (
                            <img src={orgImageUrl} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          ) : (
                            <ImageIcon className="w-6 h-6 text-slate-600" />
                          )}
                        </div>
                        <div className="flex-1 w-full space-y-2">
                          {/* File input (Upload) */}
                          <div>
                            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Unggah Berkas Foto</label>
                            <input 
                              type="file" 
                              accept="image/*"
                              onChange={handleOrgImageUpload}
                              className="text-xs text-slate-400 file:mr-4 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-[10px] file:font-black file:uppercase file:bg-indigo-600/20 file:text-indigo-300 hover:file:bg-indigo-600/30 file:cursor-pointer"
                            />
                          </div>
                          {/* Text input (URL) */}
                          <div>
                            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Atau Gunakan Alamat URL Foto</label>
                            <input 
                              type="text" 
                              value={orgImageUrl} 
                              onChange={(e) => setOrgImageUrl(e.target.value)}
                              placeholder="https://images.unsplash.com/..."
                              className="w-full px-3 py-1.5 glass-input rounded-lg focus:outline-none text-slate-300 text-xs font-mono" 
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Modal actions footer */}
                <div className="pt-6 border-t border-slate-800 flex justify-end gap-3">
                  <button 
                    type="button" 
                    onClick={() => setModalOpen(false)}
                    className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-bold transition-all cursor-pointer"
                  >
                    Batal
                  </button>
                  <button 
                    type="submit" 
                    className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-extrabold rounded-xl transition-all shadow-md cursor-pointer border border-indigo-400/20"
                  >
                    Simpan Perubahan
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ==================== SPMB DETAIL VERIFICATION SIDE PANEL / MODAL ==================== */}
      <AnimatePresence>
        {selectedApplicant && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[110] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="glass-card rounded-3xl w-full max-w-4xl p-8 relative border border-slate-800 max-h-[90vh] overflow-y-auto"
            >
              {/* Close */}
              <button 
                onClick={() => setSelectedApplicant(null)}
                className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800/50 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-xl font-black text-white border-b border-slate-800 pb-3 mb-6">
                Penilaian Berkas Seleksi Siswa: <span className="text-indigo-400 font-mono font-bold">{selectedApplicant.id}</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-xs sm:text-sm font-semibold text-slate-300">
                
                {/* Applicant Bio (Left col) */}
                <div className="md:col-span-7 space-y-6">
                  
                  {/* Photo & Basic Identity */}
                  <div className="flex flex-col sm:flex-row items-center gap-5 bg-slate-900/50 p-4 rounded-2xl border border-slate-800/80">
                    <img 
                      src={selectedApplicant.photoUrl} 
                      alt="" 
                      className="w-20 h-24 rounded-xl object-cover border border-slate-700 shadow-md flex-shrink-0" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="space-y-1 text-center sm:text-left">
                      <h4 className="text-base font-black text-white">{selectedApplicant.name}</h4>
                      <p className="text-xs text-slate-400 font-medium">Asal Sekolah: <span className="text-indigo-300 font-bold">{selectedApplicant.originSchool}</span></p>
                      <p className="text-xs text-slate-400 font-medium">NISN: <span className="font-mono text-slate-200">{selectedApplicant.nisn}</span> | NIK: <span className="font-mono text-slate-200">{selectedApplicant.nik}</span></p>
                      <p className="text-xs text-slate-400 font-medium">WhatsApp: <span className="font-mono text-slate-200">{selectedApplicant.whatsapp}</span></p>
                    </div>
                  </div>

                  {/* Complete Bio detail block */}
                  <div className="grid grid-cols-2 gap-x-6 gap-y-4 bg-slate-950/20 p-5 rounded-2xl border border-slate-800/50 text-xs">
                    <div>
                      <p className="text-slate-500 font-bold">Agama</p>
                      <p className="text-slate-200 mt-0.5">{selectedApplicant.religion}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 font-bold">Alamat Rumah Lengkap</p>
                      <p className="text-slate-200 mt-0.5 whitespace-pre-line leading-relaxed">{selectedApplicant.address}</p>
                    </div>
                    <div className="border-t border-slate-800/50 pt-3">
                      <p className="text-slate-500 font-bold">Pilihan Jurusan Utama</p>
                      <p className="text-white font-bold mt-0.5">
                        {majors.find(m => m.id === selectedApplicant.majorId1)?.name || '-'}
                      </p>
                    </div>
                    <div className="border-t border-slate-800/50 pt-3">
                      <p className="text-slate-500 font-bold">Pilihan Jurusan Cadangan</p>
                      <p className="text-white font-bold mt-0.5">
                        {majors.find(m => m.id === selectedApplicant.majorId2)?.name || 'Tidak ada'}
                      </p>
                    </div>
                    <div className="border-t border-slate-800/50 pt-3">
                      <p className="text-slate-500 font-bold">Identitas Ayah</p>
                      <p className="text-slate-200 mt-0.5">{selectedApplicant.fatherName} ({selectedApplicant.fatherJob})</p>
                    </div>
                    <div className="border-t border-slate-800/50 pt-3">
                      <p className="text-slate-500 font-bold">Identitas Ibu</p>
                      <p className="text-slate-200 mt-0.5">{selectedApplicant.motherName} ({selectedApplicant.motherJob})</p>
                    </div>
                  </div>

                  {/* Documents scanner mock visual */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mb-3">
                      <Plus className="w-4 h-4 text-vibrant-pink" /> Dokumen & Berkas Pendukung Pelamar
                    </p>
                    
                    <div className="space-y-2">
                      {/* Document 1: SKL / Ijazah */}
                      <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-between">
                        <div className="min-w-0 flex-1 pr-2">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">1. Scan SKL / Ijazah SMP</p>
                          <p className="text-[11px] text-indigo-300 font-semibold font-mono truncate">DOKUMEN_SKL_{selectedApplicant.name.toUpperCase().replace(/\s+/g, '_')}.pdf</p>
                        </div>
                        <a 
                          href={selectedApplicant.documentUrl} 
                          target="_blank" 
                          rel="noreferrer"
                          className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[10px] font-black transition-colors flex-shrink-0"
                        >
                          Lihat Berkas
                        </a>
                      </div>

                      {/* Document 2: Kartu Keluarga */}
                      <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-between">
                        <div className="min-w-0 flex-1 pr-2">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">2. Kartu Keluarga (KK)</p>
                          {selectedApplicant.kkUrl ? (
                            <p className="text-[11px] text-indigo-300 font-semibold font-mono truncate">DOKUMEN_KK_{selectedApplicant.name.toUpperCase().replace(/\s+/g, '_')}.pdf</p>
                          ) : (
                            <p className="text-[11px] text-slate-500 font-semibold italic">Belum diunggah / Berkas Lama</p>
                          )}
                        </div>
                        {selectedApplicant.kkUrl && (
                          <a 
                            href={selectedApplicant.kkUrl} 
                            target="_blank" 
                            rel="noreferrer"
                            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[10px] font-black transition-colors flex-shrink-0"
                          >
                            Lihat Berkas
                          </a>
                        )}
                      </div>

                      {/* Document 3: Akta Kelahiran */}
                      <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-between">
                        <div className="min-w-0 flex-1 pr-2">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">3. Akta Kelahiran</p>
                          {selectedApplicant.aktaUrl ? (
                            <p className="text-[11px] text-indigo-300 font-semibold font-mono truncate">DOKUMEN_AKTA_{selectedApplicant.name.toUpperCase().replace(/\s+/g, '_')}.pdf</p>
                          ) : (
                            <p className="text-[11px] text-slate-500 font-semibold italic">Belum diunggah / Berkas Lama</p>
                          )}
                        </div>
                        {selectedApplicant.aktaUrl && (
                          <a 
                            href={selectedApplicant.aktaUrl} 
                            target="_blank" 
                            rel="noreferrer"
                            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[10px] font-black transition-colors flex-shrink-0"
                          >
                            Lihat Berkas
                          </a>
                        )}
                      </div>

                      {/* Document 4: Sertifikat TKA */}
                      <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-between">
                        <div className="min-w-0 flex-1 pr-2">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">4. Sertifikat TKA</p>
                          {selectedApplicant.tkaUrl ? (
                            <p className="text-[11px] text-indigo-300 font-semibold font-mono truncate">SERTIFIKAT_TKA_{selectedApplicant.name.toUpperCase().replace(/\s+/g, '_')}.pdf</p>
                          ) : (
                            <p className="text-[11px] text-slate-500 font-semibold italic">Tidak diunggah (Opsional)</p>
                          )}
                        </div>
                        {selectedApplicant.tkaUrl && (
                          <a 
                            href={selectedApplicant.tkaUrl} 
                            target="_blank" 
                            rel="noreferrer"
                            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[10px] font-black transition-colors flex-shrink-0"
                          >
                            Lihat Berkas
                          </a>
                        )}
                      </div>

                      {/* Document 5: Kartu Indonesia Pintar (KIP) */}
                      <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-between">
                        <div className="min-w-0 flex-1 pr-2">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">5. Kartu Indonesia Pintar (KIP)</p>
                          {selectedApplicant.kipUrl ? (
                            <p className="text-[11px] text-indigo-300 font-semibold font-mono truncate">DOKUMEN_KIP_{selectedApplicant.name.toUpperCase().replace(/\s+/g, '_')}.pdf</p>
                          ) : (
                            <p className="text-[11px] text-slate-500 font-semibold italic">Tidak ada / Tidak diunggah</p>
                          )}
                        </div>
                        {selectedApplicant.kipUrl && (
                          <a 
                            href={selectedApplicant.kipUrl} 
                            target="_blank" 
                            rel="noreferrer"
                            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[10px] font-black transition-colors flex-shrink-0"
                          >
                            Lihat Berkas
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                </div>

                {/* Status Assignment Actions (Right col) */}
                <div className="md:col-span-5 bg-slate-900/40 p-6 rounded-3xl border border-slate-800 flex flex-col justify-between">
                  <div className="space-y-5">
                    <div>
                      <h4 className="text-sm font-black text-white flex items-center gap-1.5">
                        <UserCheck className="w-4.5 h-4.5 text-vibrant-purple" /> Keputusan Seleksi Berkas
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">Tentukan kelayakan akademik siswa di bawah ini</p>
                    </div>

                    {/* Status radio select options */}
                    <div className="space-y-2 text-xs font-bold">
                      <label 
                        className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                          spmbStatus === 'Diproses' 
                            ? 'bg-blue-500/10 border-blue-500/30 text-vibrant-cyan' 
                            : 'bg-slate-950/20 border-slate-800 hover:border-slate-700 text-slate-300'
                        }`}
                      >
                        <input 
                          type="radio" 
                          name="statusSelect" 
                          value="Diproses" 
                          checked={spmbStatus === 'Diproses'} 
                          onChange={() => setSpmbStatus('Diproses')}
                          className="accent-indigo-500"
                        />
                        <div>
                          <p>Diproses (Tahap Penilaian)</p>
                          <p className="text-[10px] font-medium text-slate-400 mt-0.5">Berkas sedang berada dalam antrean peninjau</p>
                        </div>
                      </label>

                      <label 
                        className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                          spmbStatus === 'Diterima' 
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-vibrant-emerald' 
                            : 'bg-slate-950/20 border-slate-800 hover:border-slate-700 text-slate-300'
                        }`}
                      >
                        <input 
                          type="radio" 
                          name="statusSelect" 
                          value="Diterima" 
                          checked={spmbStatus === 'Diterima'} 
                          onChange={() => setSpmbStatus('Diterima')}
                          className="accent-indigo-500"
                        />
                        <div>
                          <p>Diterima (Lulus Seleksi)</p>
                          <p className="text-[10px] font-medium text-slate-400 mt-0.5">Calon siswa lolos kriteria utama gelombang rilis</p>
                        </div>
                      </label>

                      <label 
                        className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                          spmbStatus === 'Cadangan' 
                            ? 'bg-amber-500/10 border-amber-500/30 text-vibrant-amber' 
                            : 'bg-slate-950/20 border-slate-800 hover:border-slate-700 text-slate-300'
                        }`}
                      >
                        <input 
                          type="radio" 
                          name="statusSelect" 
                          value="Cadangan" 
                          checked={spmbStatus === 'Cadangan'} 
                          onChange={() => setSpmbStatus('Cadangan')}
                          className="accent-indigo-500"
                        />
                        <div>
                          <p>Cadangan (Waiting List)</p>
                          <p className="text-[10px] font-medium text-slate-400 mt-0.5">Berkas valid, menunggu ketersediaan kursi kosong</p>
                        </div>
                      </label>

                      <label 
                        className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                          spmbStatus === 'Ditolak' 
                            ? 'bg-rose-500/10 border-rose-500/30 text-vibrant-rose' 
                            : 'bg-slate-950/20 border-slate-800 hover:border-slate-700 text-slate-300'
                        }`}
                      >
                        <input 
                          type="radio" 
                          name="statusSelect" 
                          value="Ditolak" 
                          checked={spmbStatus === 'Ditolak'} 
                          onChange={() => setSpmbStatus('Ditolak')}
                          className="accent-indigo-500"
                        />
                        <div>
                          <p>Ditolak (Tidak Memenuhi)</p>
                          <p className="text-[10px] font-medium text-slate-400 mt-0.5">Berkas bermasalah atau gagal verifikasi utama</p>
                        </div>
                      </label>
                    </div>

                    {/* Official Notes / Feedback textarea */}
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Catatan Resmi Panitia (Tampil di Akun Calon Siswa)</label>
                      <textarea
                        rows={3}
                        value={spmbNotes}
                        onChange={(e) => setSpmbNotes(e.target.value)}
                        placeholder="Misal: Berkas Anda sudah lengkap. Harap melakukan penyerahan dokumen fisik pada tanggal..."
                        className="w-full px-3 py-2.5 glass-input rounded-xl focus:outline-none resize-none"
                      />
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-800 flex justify-end gap-3 mt-4">
                    <button 
                      onClick={() => setSelectedApplicant(null)}
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-bold transition-all cursor-pointer"
                    >
                      Batal
                    </button>
                    <button 
                      onClick={handleSaveSpmbAction}
                      className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-extrabold rounded-xl transition-all shadow-md cursor-pointer border border-indigo-400/20"
                    >
                      Terapkan Keputusan
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ==================== CONFIRM DELETE MODAL ==================== */}
      <AnimatePresence>
        {deleteConfirmOpen && (
          <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-[200] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="glass-card rounded-3xl w-full max-w-md p-6 relative border border-slate-800 text-center"
            >
              <div className="w-12 h-12 bg-rose-500/10 border border-rose-500/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-6 h-6 text-vibrant-rose" />
              </div>
              
              <h3 className="text-lg font-black text-white mb-2">
                Konfirmasi Hapus Data
              </h3>
              
              <p className="text-xs text-slate-400 mb-6 font-semibold leading-relaxed">
                Apakah Anda yakin ingin menghapus data ini secara permanen? Tindakan ini tidak dapat dibatalkan dan seluruh berkas terkait akan terhapus.
              </p>

              <div className="flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setDeleteConfirmOpen(false);
                    setDeleteTargetId(null);
                  }}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-bold text-xs transition-all cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={executeDelete}
                  className="px-5 py-2 bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white font-extrabold rounded-xl text-xs transition-all shadow-md cursor-pointer border border-rose-500/20"
                >
                  Ya, Hapus Permanen
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ==================== BULK UPLOAD XLSX MODAL ==================== */}
      <AnimatePresence>
        {bulkUploadOpen && (
          <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-[200] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="glass-card rounded-3xl w-full max-w-4xl p-6 md:p-8 relative border border-slate-800 flex flex-col max-h-[90vh] overflow-hidden"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => {
                  setBulkUploadOpen(false);
                  setBulkUploadedData([]);
                }}
                className="absolute top-6 right-6 w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all flex items-center justify-center cursor-pointer border border-slate-700/50"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Title Header */}
              <div className="mb-6 space-y-1">
                <h3 className="text-xl font-black text-white flex items-center gap-2">
                  <FileSpreadsheet className="w-5 h-5 text-vibrant-emerald" /> Impor Pendaftar Massal (Excel)
                </h3>
                <p className="text-xs text-slate-400 font-semibold leading-relaxed">
                  Fitur impor massal memudahkan panitia dalam menginput data calon siswa pendaftar manual ke dalam sistem dalam jumlah banyak sekaligus menggunakan file Excel (.xlsx).
                </p>
              </div>

              {/* Steps Layout */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {/* Step 1: Download Template */}
                <div className="p-4 bg-slate-950/50 rounded-2xl border border-slate-800/80 space-y-3 flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="text-[10px] text-vibrant-emerald font-mono font-bold uppercase tracking-wider">Langkah 1</div>
                    <h4 className="text-xs font-black text-white">Unduh Template Excel</h4>
                    <p className="text-[11px] text-slate-400 font-medium">
                      Unduh contoh template kolom data Excel resmi untuk mempermudah pemetaan kolom secara otomatis oleh sistem.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleDownloadTemplate}
                    className="w-full py-2 bg-emerald-600/15 hover:bg-emerald-600 text-vibrant-emerald hover:text-white rounded-xl text-[11px] font-black border border-emerald-500/20 hover:border-emerald-500/40 transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-md"
                  >
                    <Download className="w-3.5 h-3.5" /> Unduh Template Excel
                  </button>
                </div>

                {/* Step 2: Fill template instruction */}
                <div className="p-4 bg-slate-950/50 rounded-2xl border border-slate-800/80 space-y-1">
                  <div className="text-[10px] text-indigo-400 font-mono font-bold uppercase tracking-wider">Langkah 2</div>
                  <h4 className="text-xs font-black text-white">Isi Kolom Data</h4>
                  <p className="text-[11px] text-slate-400 font-medium leading-relaxed">
                    Isi baris data calon siswa. Pastikan kolom wajib seperti <span className="text-slate-200 font-bold">Nama Lengkap, NIK (16 digit)</span>, dan <span className="text-slate-200 font-bold">NISN (10 digit)</span> terisi dengan benar. Kode jurusan yang tersedia: <span className="text-indigo-400 font-bold font-mono">TSM, DKV, AK, MP</span>.
                  </p>
                </div>

                {/* Step 3: Choose & Upload file */}
                <div className="p-4 bg-slate-950/50 rounded-2xl border border-slate-800/80 space-y-3 flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="text-[10px] text-vibrant-purple font-mono font-bold uppercase tracking-wider">Langkah 3</div>
                    <h4 className="text-xs font-black text-white">Unggah & Tinjau Berkas</h4>
                    <p className="text-[11px] text-slate-400 font-medium">
                      Pilih file Excel hasil pengisian Anda dari penyimpanan lokal komputer untuk mulai divalidasi dan diimpor.
                    </p>
                  </div>
                  <div>
                    <input
                      type="file"
                      accept=".xlsx, .xls"
                      id="spmb-bulk-file-input"
                      onChange={handleImportFile}
                      className="hidden"
                    />
                    <label
                      htmlFor="spmb-bulk-file-input"
                      className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-[11px] font-black transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-md border border-indigo-500/20"
                    >
                      📁 Pilih File Excel
                    </label>
                  </div>
                </div>
              </div>

              {/* Data Preview Table */}
              <div className="flex-1 overflow-hidden flex flex-col border border-slate-800 rounded-2xl bg-slate-950/20 p-4 min-h-[200px]">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-400" /> Pratinjau Data yang Terbaca ({bulkUploadedData.length} Pendaftar)
                  </h4>
                  {bulkUploadedData.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setBulkUploadedData([])}
                      className="text-[10px] font-bold text-rose-500 hover:underline"
                    >
                      Reset Berkas
                    </button>
                  )}
                </div>

                <div className="flex-1 overflow-y-auto overflow-x-auto rounded-xl border border-slate-800/60">
                  {bulkUploadedData.length > 0 ? (
                    <table className="w-full text-left text-[11px] text-slate-300">
                      <thead className="bg-slate-950 text-slate-400 font-extrabold uppercase text-[9px] tracking-wider border-b border-slate-800 sticky top-0">
                        <tr>
                          <th className="px-4 py-2">Nama Lengkap</th>
                          <th className="px-4 py-2">NISN</th>
                          <th className="px-4 py-2">Asal Sekolah</th>
                          <th className="px-4 py-2">Pilihan 1</th>
                          <th className="px-4 py-2">No WA</th>
                          <th className="px-4 py-2 text-center">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/40">
                        {bulkUploadedData.map((row, idx) => (
                          <tr key={idx} className="hover:bg-slate-900/30">
                            <td className="px-4 py-2 font-bold text-white whitespace-nowrap">{row.name}</td>
                            <td className="px-4 py-2 font-mono whitespace-nowrap">{row.nisn}</td>
                            <td className="px-4 py-2 whitespace-nowrap">{row.originSchool}</td>
                            <td className="px-4 py-2 font-bold text-indigo-400 whitespace-nowrap">
                              {majors.find(m => m.id === row.majorId1)?.code || '-'}
                            </td>
                            <td className="px-4 py-2 whitespace-nowrap">{row.whatsapp}</td>
                            <td className="px-4 py-2 text-center whitespace-nowrap">
                              <span className={`inline-flex px-1.5 py-0.5 rounded text-[8px] font-bold ${
                                row.status === 'Diterima' ? 'bg-emerald-500/15 text-vibrant-emerald' :
                                row.status === 'Cadangan' ? 'bg-amber-500/15 text-vibrant-amber' :
                                row.status === 'Ditolak' ? 'bg-rose-500/15 text-vibrant-rose' :
                                'bg-blue-500/15 text-vibrant-cyan'
                              }`}>
                                {row.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center p-8 text-center text-slate-500 gap-2">
                      <FileSpreadsheet className="w-8 h-8 text-slate-700 animate-pulse" />
                      <p className="text-xs font-semibold">Belum ada file Excel yang diunggah</p>
                      <p className="text-[10px] text-slate-600 max-w-xs">Silakan unduh template pada Langkah 1, isi data, lalu unggah file Anda pada Langkah 3.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Footer Buttons */}
              <div className="flex justify-end gap-3 pt-6 mt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setBulkUploadOpen(false);
                    setBulkUploadedData([]);
                  }}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-bold text-xs transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="button"
                  disabled={bulkUploadedData.length === 0}
                  onClick={handleSaveBulkImport}
                  className={`px-5 py-2 text-white font-extrabold rounded-xl text-xs transition-all shadow-md flex items-center gap-1.5 border border-indigo-500/20 ${
                    bulkUploadedData.length > 0 
                      ? 'bg-gradient-to-r from-indigo-600 to-vibrant-purple hover:from-indigo-500 hover:to-vibrant-purple cursor-pointer' 
                      : 'bg-slate-800 text-slate-500 border-slate-800 cursor-not-allowed'
                  }`}
                >
                  <Check className="w-4 h-4" /> Simpan & Impor Massal
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
