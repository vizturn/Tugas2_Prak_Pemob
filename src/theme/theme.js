// ============================================================
// THEME — sumber tunggal warna & tipografi untuk seluruh app
// Mengikuti design system: Primary hijau, Secondary biru,
// Tertiary oranye, Neutral abu. Font: Plus Jakarta Sans.
// ============================================================

export const colors = {
  // Primary — hijau (aksi utama, tab aktif, status "hari ini")
  primary: '#10B981',
  primaryDeep: '#065F46', // untuk chip filter terpilih
  primaryLight: '#D1FAE5',

  // Secondary — biru (kategori "Daring" / "Teori")
  secondary: '#3B82F6',
  secondaryLight: '#DBEAFE',

  // Tertiary — oranye (kategori "Lab Komputer" / "Bahasa")
  tertiary: '#F59E0B',
  tertiaryLight: '#FEF3C7',

  // Danger — merah (kategori "Praktikum")
  danger: '#EF4444',
  dangerLight: '#FEE2E2',

  // Neutral — abu
  neutral: '#64748B',
  neutralLight: '#94A3B8',

  // Netral dasar
  background: '#F5F7FA',
  surface: '#FFFFFF',
  border: '#E7E9F0',
  textPrimary: '#1E293B',
  textSecondary: '#64748B',
  textMuted: '#94A3B8',
  white: '#FFFFFF',
};

// Nama family font Plus Jakarta Sans dari paket @expo-google-fonts
export const fonts = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semiBold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
  extraBold: 'PlusJakartaSans_800ExtraBold',
};

// Ambil huruf inisial dari nama (untuk avatar dosen tanpa foto)
export function getInitials(nama) {
  const bersih = nama.replace(/(Dr\.|Prof\.|Ir\.|S\.Kom\.|M\.Kom|MMSI|ST\.|M\.Cs\.|M\.Eng|B\.IT\.\(Hons\)|M\.IT|S\.H\.|M\.H\.|Ph\.D)/gi, '').trim();
  const kata = bersih.split(' ').filter(Boolean);
  if (kata.length === 0) return '?';
  if (kata.length === 1) return kata[0].charAt(0).toUpperCase();
  return (kata[0].charAt(0) + kata[1].charAt(0)).toUpperCase();
}
