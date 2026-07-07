// Data statis (hardcode) — bersumber dari KRS Alvisto Dhenova, NPM 233510235
// TA 2025/2026 Genap, Program Studi Teknik Informatika (S1) - Universitas Islam Riau
//
// Field tambahan (warna, icon, status, badge, kategori) dipakai untuk
// mengikuti desain baru "Akademika" (lihat src/theme/theme.js untuk palet).

import { colors } from '../theme/theme';

// ============================================================
// A. RINGKASAN MATA KULIAH (untuk halaman .map())
// warna & icon dirotasi primary -> secondary -> tertiary supaya
// tiap matkul punya identitas visual yang konsisten di semua screen.
// ============================================================
export const mataKuliah = [
  {
    kode: 'STI2546142',
    nama: 'Pemrograman Mobile',
    sks: 3,
    dosen: 'Panji Rachmat Setiawan, S.Kom., MMSI',
    warna: colors.primary,
    icon: 'phone-portrait-outline',
  },
  {
    kode: 'STI2546143',
    nama: 'Switching Routing dan Jaringan Nirkabel',
    sks: 3,
    dosen: 'Yudhi Arta, ST., M.Kom',
    warna: colors.secondary,
    icon: 'git-network-outline',
  },
  {
    kode: 'STI2545167',
    nama: 'Implementasi dan Pengujian Perangkat Lunak',
    sks: 3,
    dosen: 'Dr. Akmar Efendi, S.Kom., M.Kom',
    warna: colors.tertiary,
    icon: 'checkmark-done-outline',
  },
  {
    kode: 'STI2545250',
    nama: 'Pemrosesan Bahasa Alami',
    sks: 3,
    dosen: 'Prof. Dr. Arbi Haza Nasution, B.IT.(Hons), M.IT',
    warna: colors.primary,
    icon: 'language-outline',
  },
  {
    kode: 'STI2546168',
    nama: 'Big Data',
    sks: 3,
    dosen: 'Dr. Evizal, ST., M.Eng',
    warna: colors.secondary,
    icon: 'server-outline',
  },
  {
    kode: 'STI2540165',
    nama: 'Kerja Praktek',
    sks: 2,
    dosen: 'Team Teaching',
    warna: colors.tertiary,
    icon: 'briefcase-outline',
  },
  {
    kode: 'STI2546141',
    nama: 'Pembelajaran Mesin',
    sks: 3,
    dosen: 'Ause Labellapansa, ST., M.Cs., M.Kom',
    warna: colors.primary,
    icon: 'hardware-chip-outline',
  },
];

// Cari warna & ikon matkul berdasarkan nama -> dipakai di PertemuanScreen
// & JadwalMingguanScreen supaya satu matkul konsisten warnanya di semua tempat.
export function getCourseMeta(matkulNama) {
  const found = mataKuliah.find((mk) => mk.nama === matkulNama);
  return found
    ? { warna: found.warna, icon: found.icon }
    : { warna: colors.neutral, icon: 'book-outline' };
}

// ============================================================
// B. DAFTAR PERTEMUAN (untuk halaman FlatList, minimal 10 item)
// status      : 'terjadwal' | 'selesai' | 'tertunda'
// hariLabel   : label relatif yang tampil di kanan atas card
// mingguIni   : true jika masuk filter "Minggu Ini"
// badgeType   : 'action' (Ikuti Kelas) | 'outline-blue' (Daring)
//               | 'outline-orange' (mis. Lab Komputer) | 'done' (selesai)
// badgeLabel  : teks badge (tidak dipakai untuk badgeType 'done')
// ============================================================
export const pertemuanList = [
  {
    id: 'PM-1',
    matkul: 'Pemrograman Mobile',
    pertemuanKe: 1,
    judul: 'Pengenalan React Native & Expo',
    topik: 'Instalasi SDK, konfigurasi IDE, dan pembuatan proyek pertama Hello World.',
    tanggal: '3 Feb 2026 · 08:00',
    hariLabel: 'Hari Ini',
    status: 'terjadwal',
    mingguIni: true,
    badgeType: 'action',
    badgeLabel: 'Ikuti Kelas',
  },
  {
    id: 'PM-2',
    matkul: 'Pemrograman Mobile',
    pertemuanKe: 2,
    judul: 'Component, Props & Flexbox',
    topik: 'Membangun komponen reusable dan penataan layout dengan Flexbox.',
    tanggal: '10 Feb 2026 · 08:00',
    hariLabel: 'Selesai',
    status: 'selesai',
    mingguIni: false,
    badgeType: 'done',
    badgeLabel: null,
  },
  {
    id: 'PM-3',
    matkul: 'Pemrograman Mobile',
    pertemuanKe: 3,
    judul: 'State Management',
    topik: 'Pengelolaan state dengan useState & useEffect pada aplikasi React Native.',
    tanggal: '17 Feb 2026 · 08:00',
    hariLabel: 'Selesai',
    status: 'selesai',
    mingguIni: false,
    badgeType: 'done',
    badgeLabel: null,
  },
  {
    id: 'BD-1',
    matkul: 'Big Data',
    pertemuanKe: 1,
    judul: 'Pengantar Big Data',
    topik: 'Konsep dasar Big Data dan karakteristik 5V (Volume, Velocity, Variety, Veracity, Value).',
    tanggal: '3 Feb 2026 · 13:00',
    hariLabel: 'Besok',
    status: 'terjadwal',
    mingguIni: true,
    badgeType: 'outline-blue',
    badgeLabel: 'Daring',
  },
  {
    id: 'BD-2',
    matkul: 'Big Data',
    pertemuanKe: 2,
    judul: 'Arsitektur Hadoop',
    topik: 'Arsitektur Hadoop, HDFS, dan MapReduce untuk pengolahan data skala besar.',
    tanggal: '10 Feb 2026 · 13:00',
    hariLabel: 'Selesai',
    status: 'selesai',
    mingguIni: false,
    badgeType: 'done',
    badgeLabel: null,
  },
  {
    id: 'SRJN-1',
    matkul: 'Switching Routing dan Jaringan Nirkabel',
    pertemuanKe: 1,
    judul: 'Konsep Dasar Switching',
    topik: 'Konsep dasar switching dan pembagian VLAN pada jaringan lokal.',
    tanggal: '4 Feb 2026 · 10:20',
    hariLabel: 'Selesai',
    status: 'selesai',
    mingguIni: false,
    badgeType: 'done',
    badgeLabel: null,
  },
  {
    id: 'SRJN-2',
    matkul: 'Switching Routing dan Jaringan Nirkabel',
    pertemuanKe: 2,
    judul: 'Routing Protokol Dinamis',
    topik: 'Praktik OSPF & EIGRP — dijadwalkan ulang menunggu ketersediaan lab jaringan.',
    tanggal: 'Menunggu jadwal ulang',
    hariLabel: 'Tertunda',
    status: 'tertunda',
    mingguIni: false,
    badgeType: 'outline-orange',
    badgeLabel: 'Ditunda',
  },
  {
    id: 'IPPL-1',
    matkul: 'Implementasi dan Pengujian Perangkat Lunak',
    pertemuanKe: 1,
    judul: 'Software Testing & QA',
    topik: 'Pengantar software testing dan quality assurance dalam siklus pengembangan.',
    tanggal: '4 Feb 2026 · 13:00',
    hariLabel: 'Selesai',
    status: 'selesai',
    mingguIni: false,
    badgeType: 'done',
    badgeLabel: null,
  },
  {
    id: 'IPPL-2',
    matkul: 'Implementasi dan Pengujian Perangkat Lunak',
    pertemuanKe: 2,
    judul: 'Black Box & White Box Testing',
    topik: 'Teknik pengujian black box dan white box — belum ada konfirmasi ruangan.',
    tanggal: 'Menunggu jadwal ulang',
    hariLabel: 'Tertunda',
    status: 'tertunda',
    mingguIni: false,
    badgeType: 'outline-orange',
    badgeLabel: 'Ditunda',
  },
  {
    id: 'PBA-1',
    matkul: 'Pemrosesan Bahasa Alami',
    pertemuanKe: 1,
    judul: 'Pengantar NLP',
    topik: 'Pengantar Natural Language Processing dan tahapan text preprocessing.',
    tanggal: '6 Feb 2026 · 10:20',
    hariLabel: 'Minggu Ini',
    status: 'terjadwal',
    mingguIni: true,
    badgeType: 'outline-orange',
    badgeLabel: 'Lab Komputer',
  },
  {
    id: 'PBA-2',
    matkul: 'Pemrosesan Bahasa Alami',
    pertemuanKe: 2,
    judul: 'Tokenisasi & Stemming',
    topik: 'Tokenisasi dan stemming khusus untuk teks berbahasa Indonesia.',
    tanggal: '13 Feb 2026 · 10:20',
    hariLabel: 'Selesai',
    status: 'selesai',
    mingguIni: false,
    badgeType: 'done',
    badgeLabel: null,
  },
  {
    id: 'PML-1',
    matkul: 'Pembelajaran Mesin',
    pertemuanKe: 1,
    judul: 'Pengantar Machine Learning',
    topik: 'Jenis-jenis pembelajaran mesin: supervised, unsupervised, dan reinforcement.',
    tanggal: '6 Feb 2026 · 08:40',
    hariLabel: 'Minggu Ini',
    status: 'terjadwal',
    mingguIni: true,
    badgeType: 'outline-blue',
    badgeLabel: 'Daring',
  },
  {
    id: 'PML-2',
    matkul: 'Pembelajaran Mesin',
    pertemuanKe: 2,
    judul: 'Regresi Linear & Logistik',
    topik: 'Penerapan regresi linear dan regresi logistik pada studi kasus sederhana.',
    tanggal: '13 Feb 2026 · 08:40',
    hariLabel: 'Selesai',
    status: 'selesai',
    mingguIni: false,
    badgeType: 'done',
    badgeLabel: null,
  },
  {
    id: 'KP-1',
    matkul: 'Kerja Praktek',
    pertemuanKe: 1,
    judul: 'Bimbingan Awal & Penempatan',
    topik: 'Pengarahan dosen pembimbing dan konfirmasi tempat kerja praktek.',
    tanggal: '5 Feb 2026 · Menyesuaikan',
    hariLabel: 'Selesai',
    status: 'selesai',
    mingguIni: false,
    badgeType: 'done',
    badgeLabel: null,
  },
  {
    id: 'KP-2',
    matkul: 'Kerja Praktek',
    pertemuanKe: 2,
    judul: 'Monitoring Progress Bulanan',
    topik: 'Bimbingan lanjutan — tidak memiliki jam/ruangan tetap, menyesuaikan jadwal pembimbing.',
    tanggal: 'Menunggu konfirmasi pembimbing',
    hariLabel: 'Minggu Ini',
    status: 'terjadwal',
    mingguIni: true,
    badgeType: 'outline-blue',
    badgeLabel: 'Daring',
  },
];

// ============================================================
// C. JADWAL PER HARI (untuk halaman SectionList)
// kategori dipakai untuk badge & border warna kartu jadwal mingguan,
// independen dari warna identitas matkul di screen lain.
// Catatan: Kerja Praktek tidak memiliki ruangan/hari/jam tetap di KRS,
// sehingga tidak dimasukkan ke jadwal mingguan.
// ============================================================
export const jadwalMingguan = [
  {
    title: 'Selasa',
    data: [
      {
        id: 'sel-1',
        matkul: 'Pemrograman Mobile',
        ruangan: '3C.2.07',
        jam: '08.40 – 11.10',
        kategori: 'Lab Komputer',
      },
      {
        id: 'sel-2',
        matkul: 'Big Data',
        ruangan: '3C.2.05',
        jam: '13.00 – 15.30',
        kategori: 'Teori',
      },
    ],
  },
  {
    title: 'Rabu',
    data: [
      {
        id: 'rab-1',
        matkul: 'Switching Routing dan Jaringan Nirkabel',
        ruangan: '3C.2.08',
        jam: '10.20 – 12.50',
        kategori: 'Praktikum',
      },
      {
        id: 'rab-2',
        matkul: 'Implementasi dan Pengujian Perangkat Lunak',
        ruangan: '3A.1.08',
        jam: '13.00 – 15.30',
        kategori: 'Lab Komputer',
      },
    ],
  },
  {
    title: 'Jumat',
    data: [
      {
        id: 'jum-1',
        matkul: 'Pembelajaran Mesin',
        ruangan: '3A.1.09',
        jam: '08.40 – 11.10',
        kategori: 'Teori',
      },
      {
        id: 'jum-2',
        matkul: 'Pemrosesan Bahasa Alami',
        ruangan: '3C.1.04',
        jam: '10.20 – 12.50',
        kategori: 'Bahasa',
      },
    ],
  },
];

// Warna badge/border per kategori jadwal mingguan
export const kategoriColor = {
  'Lab Komputer': colors.primary,
  Teori: colors.secondary,
  Bahasa: colors.tertiary,
  Praktikum: colors.danger,
};

// Warna label nama hari (SELASA, RABU, JUMAT) pada Jadwal Mingguan
export const hariColor = {
  Selasa: colors.primary,
  Rabu: colors.tertiary,
  Jumat: colors.danger,
};