/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Student, Teacher, Major, News, SpmbApplicant, AppSettings, AdminUser, OrgMember } from '../types';

export const initialSettings: AppSettings = {
  heroImageUrl: 'https://illustrations.popsy.co/blue/studying-on-the-floor.svg',
  logoImageUrl: '',
  schoolName: 'SMK Negeri 6 Tebo',
  tagline: 'UNGGUL & BERPRESTASI',
  address: 'Jl. Raya Lintas Sumatera KM. 12, Kabupaten Tebo, Provinsi Jambi',
  phone: '0822-8145-9230',
  email: 'info@smkn6tebo.sch.id',
  heroTitle: 'Maju Bersama',
  heroDescription: 'Menempa kompetensi keahlian unggul, membangun nilai integritas karakter luhur, dan mengantarkan alumni siap kerja, wirausaha mandiri, maupun melanjutkan ke jenjang perguruan tinggi nasional.',
  heroBadge: 'Portal SPMB Gelombang Utama Aktif TP 2026/2027',
  strukturTitle: 'Struktur Organisasi SMKN 6 Tebo',
  strukturSubtitle: 'Sinergi pendidik profesional dan staf ahli berkomitmen mendampingi siswa meraih keahlian vokasional unggul untuk masa depan gemilang.'
};

export const initialMajors: Major[] = [
  {
    id: 'mj-1',
    name: 'Teknik Sepeda Motor',
    code: 'TSM',
    description: 'Mempelajari pemeliharaan, perbaikan, dan perawatan mesin sepeda motor, sistem sasis, pemindah tenaga, kelistrikan motor, serta teknik wirausaha perbengkelan.',
    iconName: 'Wrench',
    capacity: 108,
    facilities: ['Bengkel Motor Standar Industri', 'Engine Trainer Karburator & Injeksi', 'Peralatan Bengkel Lengkap (SST)', 'Suku Cadang & Mesin Peraga'],
    careers: ['Mekanik Bengkel Resmi', 'Wirausahawan Bengkel Motor', 'Operator Perakitan Otomotif', 'Modifikator Sepeda Motor'],
    imageUrl: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'mj-2',
    name: 'Desain Komunikasi Visual',
    code: 'DKV',
    description: 'Mengembangkan kreativitas dalam pembuatan konten multimedia, desain grafis, ilustrasi digital, videografi, editing video, dan animasi 2D/3D.',
    iconName: 'Palette',
    capacity: 72,
    facilities: ['Laboratorium iMac & PC High-End', 'Studio Fotografi & Green Screen', 'Kamera DSLR & Mirrorless', 'Drawing Tablet Wacom'],
    careers: ['Graphic Designer', 'Video Editor / Videographer', 'Social Media Specialist', 'Illustrator & Animator'],
    imageUrl: 'https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'mj-3',
    name: 'Akuntansi',
    code: 'AK',
    description: 'Membekali siswa dengan keterampilan pembukuan keuangan, perpajakan, audit dasar, pengoperasian software akuntansi akurat, dan perbankan syariah.',
    iconName: 'Calculator',
    capacity: 72,
    facilities: ['Laboratorium Akuntansi Komputer', 'Bank Mini S6', 'Software MYOB & Accurate', 'Uji Kompetensi Ikatan Akuntan Indonesia'],
    careers: ['Staff Akuntansi & Keuangan', 'Kasir / Teller Bank', 'Tax Administrator', 'Credit Analyst Assistant'],
    imageUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'mj-4',
    name: 'Manajemen Perkantoran',
    code: 'MP',
    description: 'Mempelajari pengelolaan dokumen, administrasi perkantoran, komunikasi bisnis, kearsipan digital, otomatisasi tata kelola humas, dan keprotokolan.',
    iconName: 'Network',
    capacity: 72,
    facilities: ['Laboratorium Otomatisasi Perkantoran', 'Simulasi Ruang Kantor Modern', 'Sistem Kearsipan Elektronik', 'Mesin-mesin Kantor Komplet'],
    careers: ['Sekretaris / Administrator', 'Customer Service Representative', 'Arsiparis Digital', 'Resepsionis Perusahaan'],
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600'
  }
];

export const initialStudents: Student[] = [
  { id: 'std-001', name: 'Ahmad Faisal', nisn: '0081234567', gender: 'Laki-laki', className: 'XII TSM 1', majorId: 'mj-1', status: 'Aktif' },
  { id: 'std-002', name: 'Budi Santoso', nisn: '0072345678', gender: 'Laki-laki', className: 'XII DKV 2', majorId: 'mj-2', status: 'Aktif' },
  { id: 'std-003', name: 'Citra Kirana', nisn: '0083456789', gender: 'Perempuan', className: 'XI AK 1', majorId: 'mj-3', status: 'Aktif' },
  { id: 'std-004', name: 'Dwi Cahyono', nisn: '0094567890', gender: 'Laki-laki', className: 'X MP 2', majorId: 'mj-4', status: 'Aktif' },
  { id: 'std-005', name: 'Eka Lestari', nisn: '0085678901', gender: 'Perempuan', className: 'XI TSM 2', majorId: 'mj-1', status: 'Aktif' },
  { id: 'std-006', name: 'Fajar Nugroho', nisn: '0076789012', gender: 'Laki-laki', className: 'XII DKV 1', majorId: 'mj-2', status: 'Aktif' },
  { id: 'std-007', name: 'Gita Permata', nisn: '0097890123', gender: 'Perempuan', className: 'X AK 2', majorId: 'mj-3', status: 'Aktif' },
  { id: 'std-008', name: 'Hadi Wijaya', nisn: '0088901234', gender: 'Laki-laki', className: 'XI MP 1', majorId: 'mj-4', status: 'Aktif' }
];

export const initialTeachers: Teacher[] = [
  { id: 'tch-001', name: 'Hadi Saputra, M.Kom.', nip: '198504122010011005', subject: 'Dasar Komputer & Jaringan', gender: 'Laki-laki', status: 'PNS' },
  { id: 'tch-002', name: 'Suryadi, S.Pd.', nip: '197808232005021002', subject: 'Pemeliharaan Sasis Kendaraan', gender: 'Laki-laki', status: 'PNS' },
  { id: 'tch-003', name: 'Dewi Rahmawati, S.E.', nip: '199011052015032007', subject: 'Komputer Akuntansi (MYOB)', gender: 'Perempuan', status: 'PNS' },
  { id: 'tch-004', name: 'Rian Aditama, S.Sn.', nip: '-', subject: 'Desain Grafis & Fotografi', gender: 'Laki-laki', status: 'GTT' },
  { id: 'tch-005', name: 'Amelia Fitri, S.Pd.', nip: '198801122018012012', subject: 'Matematika Terapan', gender: 'Perempuan', status: 'PNS' },
  { id: 'tch-006', name: 'Zulkifli, S.Ag.', nip: '-', subject: 'Pendidikan Agama Islam', gender: 'Laki-laki', status: 'Honor' }
];

export const initialNews: News[] = [
  {
    id: 'nws-1',
    title: 'Pendaftaran Siswa Baru (SPMB) Tahun Pelajaran 2026/2027 Resmi Dibuka!',
    category: 'Pengumuman',
    date: '2026-06-20',
    author: 'Panitia SPMB',
    summary: 'SMK Negeri 6 Tebo membuka pendaftaran peserta didik baru gelombang pertama secara online. Segera daftarkan diri Anda dan pilih program keahlian terbaik.',
    content: 'Kabar gembira bagi siswa/siswi lulusan SMP/MTs sederajat! SMK Negeri 6 Tebo secara resmi membuka Penerimaan Peserta Didik Baru (PPDB) atau Seleksi Penerimaan Murid Baru (SPMB) untuk tahun ajaran 2026/2027.\n\nDalam rangka memberikan kemudahan bagi calon pendaftar, seluruh berkas pendaftaran dapat dikirimkan secara elektronik melalui formulir digital di portal ini. Gelombang Utama dibuka mulai 20 Juni hingga 30 Juli 2026.\n\nPilihan program keahlian yang dapat dipilih adalah:\n1. Teknik Sepeda Motor (TSM)\n2. Desain Komunikasi Visual (DKV)\n3. Akuntansi (AK)\n4. Manajemen Perkantoran (MP)\n\nCalon siswa diharapkan melengkapi data pribadi, data orang tua, serta mengunggah berkas wajib berupa pas foto berwarna dan scan Surat Keterangan Lulus (SKL) / Ijazah SMP. Hubungi Panitia SPMB di WhatsApp sekolah jika ada kendala.',
    imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'nws-2',
    title: 'Prestasi Gemilang: Tim LKS SMKN 6 Tebo Meraih Juara 1 Tingkat Provinsi',
    category: 'Prestasi',
    date: '2026-06-15',
    author: 'Wakasek Kesiswaan',
    summary: 'Tim perwakilan jurusan TSM meraih medali emas dalam cabang lomba Otomotif Sepeda Motor di Lomba Kompetensi Siswa (LKS) tingkat Provinsi Jambi.',
    content: 'Prestasi membanggakan kembali diukir oleh civitas akademika SMK Negeri 6 Tebo. Pada ajang Lomba Kompetensi Siswa (LKS) Sekolah Menengah Kejuruan tingkat Provinsi Jambi yang diadakan pekan lalu, tim perwakilan SMKN 6 Tebo berhasil menyabet Juara Pertama.\n\nCabang lomba Otomotif Sepeda Motor diwakili oleh Ananda Ahmad Faisal, siswa kelas XII TSM 1, di bawah bimbingan langsung Guru Produktif kami. Keberhasilan ini mengukuhkan dominasi SMK Negeri 6 Tebo sebagai salah satu SMK rujukan.\n\nDengan raihan ini, Ahmad Faisal berhak mewakili Provinsi Jambi untuk melaju ke LKS tingkat Nasional yang akan diselenggarakan akhir tahun ini. Kepala Sekolah menyampaikan apresiasi yang setinggi-tingginya dan berharap prestasi ini dapat memotivasi siswa-siswi lainnya.',
    imageUrl: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'nws-3',
    title: 'Kerjasama Industri Strategis (MoU) dengan PT Astra Honda Motor',
    category: 'Kegiatan',
    date: '2026-06-08',
    author: 'Humas Hubin',
    summary: 'Langkah nyata peningkatan kualitas lulusan, SMKN 6 Tebo menyepakati kerjasama link & match berupa penyelarasan kurikulum TSM dan program magang industri.',
    content: 'Sebagai upaya mempersempit kesenjangan antara dunia pendidikan kejuruan dan dunia industri, SMK Negeri 6 Tebo telah menandatangani nota kesepahaman (MoU) kemitraan dengan PT Astra Honda Motor.\n\nKerjasama strategis ini mencakup beberapa poin utama, di antaranya:\n1. Penyelarasan kurikulum operasional sekolah khususnya untuk jurusan Teknik Sepeda Motor (TSM) dengan standar teknologi Astra.\n2. Alokasi kuota khusus magang / Praktik Kerja Lapangan (PKL) bagi siswa berprestasi.\n3. Program magang guru dan sertifikasi industri.\n4. Prioritas rekrutmen bagi lulusan SMK Negeri 6 Tebo.\n\nPenandatanganan ini disaksikan oleh perwakilan Dinas Pendidikan dan merupakan bentuk komitmen sekolah dalam menciptakan lulusan yang siap kerja dengan keahlian yang teruji.',
    imageUrl: 'https://images.unsplash.com/photo-1521791136364-7286d35243dd?auto=format&fit=crop&q=80&w=600'
  }
];

export const initialApplicants: SpmbApplicant[] = [
  {
    id: 'SPMB-2026-001',
    name: 'Andi Saputra',
    nik: '1509121210080002',
    nisn: '0101234567',
    originSchool: 'SMP Negeri 1 Tebo',
    religion: 'Islam',
    whatsapp: '085381223344',
    fatherName: 'Hermawan',
    fatherJob: 'Petani',
    motherName: 'Siti Aminah',
    motherJob: 'Ibu Rumah Tangga',
    majorId1: 'mj-1',
    majorId2: 'mj-4',
    address: 'Jl. Melati No. 45, Kecamatan Rimbo Bujang, Kabupaten Tebo',
    photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150',
    documentUrl: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&q=80&w=150',
    status: 'Diterima',
    adminNotes: 'Selamat! Berkas lengkap dan memenuhi kriteria seleksi utama. Silakan lakukan daftar ulang fisik pada tanggal 5-8 Juli 2026.',
    createdAt: '2026-06-21T09:30:00Z'
  },
  {
    id: 'SPMB-2026-002',
    name: 'Bella Lestari',
    nik: '1509124403090003',
    nisn: '0102345678',
    originSchool: 'MTs Negeri 2 Tebo',
    religion: 'Islam',
    whatsapp: '081373556677',
    fatherName: 'Supardi',
    fatherJob: 'Pegawai Negeri Sipil',
    motherName: 'Hartati',
    motherJob: 'Guru',
    majorId1: 'mj-3',
    majorId2: 'mj-1',
    address: 'Desa Sapta Mulia Unit 6, Kecamatan Rimbo Ulu, Kabupaten Tebo',
    photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    documentUrl: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&q=80&w=150',
    status: 'Diproses',
    adminNotes: 'Berkas pendaftaran sedang diverifikasi oleh tim penilai akademik.',
    createdAt: '2026-06-22T14:15:00Z'
  },
  {
    id: 'SPMB-2026-003',
    name: 'Chandra Wijaya',
    nik: '1509121508080004',
    nisn: '0103456789',
    originSchool: 'SMP Swasta Al-Ikhlas Tebo',
    religion: 'Islam',
    whatsapp: '089531234567',
    fatherName: 'Mulyono',
    fatherJob: 'Wiraswasta',
    motherName: 'Rina Herawati',
    motherJob: 'Pedagang',
    majorId1: 'mj-2',
    majorId2: 'mj-3',
    address: 'Jl. Sudirman No. 12, Kelurahan Muara Tebo, Kabupaten Tebo',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    documentUrl: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&q=80&w=150',
    status: 'Cadangan',
    adminNotes: 'Berkas valid. Anda berada pada status Cadangan Utama gelombang 1. Silakan pantau ketersediaan kursi setelah masa daftar ulang utama ditutup.',
    createdAt: '2026-06-23T11:05:00Z'
  }
];

export const initialUsers: AdminUser[] = [
  {
    id: 'usr-1',
    username: 'admin',
    password: 'admin123',
    name: 'Super Admin Utama',
    role: 'super_admin',
    createdAt: '2026-01-01T08:00:00Z'
  },
  {
    id: 'usr-2',
    username: 'spmb',
    password: 'spmb123',
    name: 'Panitia SPMB',
    role: 'spmb_admin',
    createdAt: '2026-01-01T08:00:00Z'
  }
];

export const initialOrgMembers: OrgMember[] = [
  {
    id: 'org-1',
    name: 'Drs. H. Tamrin, M.Pd',
    role: 'Kepala SMKN 6 Tebo',
    category: 'kepala',
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300',
    orderIndex: 1
  },
  {
    id: 'org-2',
    name: 'Yulianti, S.Pd',
    role: 'Waka Kurikulum',
    category: 'wakil',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300',
    orderIndex: 2
  },
  {
    id: 'org-3',
    name: 'Ahmad Yani, S.T',
    role: 'Waka Kesiswaan',
    category: 'wakil',
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300',
    orderIndex: 3
  },
  {
    id: 'org-4',
    name: 'Rian Saputra, S.Kom',
    role: 'Ketua Jurusan TJKT',
    category: 'kaprog',
    imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300',
    orderIndex: 4
  },
  {
    id: 'org-5',
    name: 'Nita Rosita, S.E',
    role: 'Ketua Jurusan AKL',
    category: 'kaprog',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300',
    orderIndex: 5
  },
  {
    id: 'org-6',
    name: 'Hendra Wijaya, S.Pd',
    role: 'Pembina OSIS',
    category: 'pembina',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300',
    orderIndex: 6
  },
  {
    id: 'org-7',
    name: 'Ustadz M. Syakir, S.Ag',
    role: 'Pembina Rohis',
    category: 'rohis',
    imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300',
    orderIndex: 7
  }
];


