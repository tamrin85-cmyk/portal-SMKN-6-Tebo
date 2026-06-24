/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Student {
  id: string;
  name: string;
  nisn: string;
  gender: 'Laki-laki' | 'Perempuan';
  className: string;
  majorId: string;
  status: 'Aktif' | 'Alumni' | 'Keluar';
}

export interface Teacher {
  id: string;
  name: string;
  nip: string;
  subject: string;
  gender: 'Laki-laki' | 'Perempuan';
  status: 'PNS' | 'GTT' | 'Honor';
}

export interface Major {
  id: string;
  name: string;
  code: string;
  description: string;
  iconName: string;
  capacity: number;
  facilities: string[];
  careers: string[];
  imageUrl: string;
  logoUrl?: string;
}

export interface News {
  id: string;
  title: string;
  category: 'Pengumuman' | 'Prestasi' | 'Akademik' | 'Kegiatan';
  date: string;
  author: string;
  summary: string;
  content: string;
  imageUrl: string;
}

export interface SpmbApplicant {
  id: string;
  name: string;
  nik: string;
  nisn: string;
  originSchool: string;
  religion: string;
  whatsapp: string;
  fatherName: string;
  fatherJob: string;
  motherName: string;
  motherJob: string;
  majorId1: string;
  majorId2: string;
  address: string;
  photoUrl: string; // Base64 or standard placeholder
  documentUrl: string; // Base64 or standard placeholder
  kkUrl?: string; // Kartu Keluarga
  tkaUrl?: string; // Sertifikat TKA
  aktaUrl?: string; // Akta Kelahiran
  kipUrl?: string; // Kartu Indonesia Pintar (KIP)
  status: 'Diproses' | 'Diterima' | 'Cadangan' | 'Ditolak';
  adminNotes: string;
  createdAt: string;
}

export interface AppSettings {
  heroImageUrl: string;
  logoImageUrl?: string;
  schoolName: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  heroTitle?: string;
  heroDescription?: string;
  heroBadge?: string;
  strukturTitle?: string;
  strukturSubtitle?: string;
}

export interface AdminUser {
  id: string;
  username: string;
  password?: string;
  name: string;
  role: 'super_admin' | 'spmb_admin';
  createdAt: string;
}

export interface OrgMember {
  id: string;
  name: string;
  role: string;
  category: 'kepala' | 'wakil' | 'kaprog' | 'pembina' | 'rohis' | 'staf' | 'lainnya';
  imageUrl: string;
  orderIndex: number;
}

