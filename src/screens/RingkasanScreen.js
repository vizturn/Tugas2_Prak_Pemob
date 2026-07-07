import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { mataKuliah } from '../data/scheduleData';
import { colors, fonts, getInitials } from '../theme/theme';
import AppHeader from '../components/AppHeader';

function DosenAvatar({ nama, warna }) {
  return (
    <View style={[styles.avatar, { backgroundColor: warna }]}>
      <Text style={styles.avatarText}>{getInitials(nama)}</Text>
    </View>
  );
}

function MatkulCard({ mk }) {
  return (
    <View style={[styles.card, { borderLeftColor: mk.warna }]}>
      <View style={styles.cardTopRow}>
        <Text style={styles.kode}>{mk.kode}</Text>
        <View style={[styles.sksBadge, { backgroundColor: `${mk.warna}1A` }]}>
          <Ionicons name="school-outline" size={12} color={mk.warna} />
          <Text style={[styles.sksBadgeText, { color: mk.warna }]}>{mk.sks} SKS</Text>
        </View>
      </View>

      <Text style={styles.namaMatkul}>{mk.nama}</Text>

      <View style={styles.dosenRow}>
        <DosenAvatar nama={mk.dosen} warna={mk.warna} />
        <View style={styles.dosenTextWrap}>
          <Text style={styles.dosenLabel}>Dosen Pengampu</Text>
          <Text style={styles.dosenNama} numberOfLines={1}>
            {mk.dosen}
          </Text>
        </View>
      </View>
    </View>
  );
}

function TotalSksCard() {
  const totalSks = mataKuliah.reduce((total, mk) => total + mk.sks, 0);
  return (
    <View style={styles.totalCard}>
      <View style={styles.totalIconWrap}>
        <Ionicons name="book-outline" size={18} color={colors.primary} />
      </View>
      <View style={styles.totalTextWrap}>
        <Text style={styles.totalLabel}>Total SKS</Text>
        <Text style={styles.totalValue}>{totalSks} SKS Diambil</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.primary} />
    </View>
  );
}

export default function RingkasanScreen() {
  return (
    <View style={styles.container}>
      <AppHeader />

      <ScrollView contentContainerStyle={styles.listContent}>
        <Text style={styles.eyebrow}>SEMESTER GANJIL 2025/2026</Text>
        <Text style={styles.headerTitle}>Mata Kuliah Semester Ini</Text>

        {mataKuliah.map((mk) => (
          // key unik per item -> pakai kode matkul karena selalu unik
          <MatkulCard key={mk.kode} mk={mk} />
        ))}

        <TotalSksCard />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  eyebrow: {
    fontFamily: fonts.bold,
    fontSize: 11,
    letterSpacing: 0.5,
    color: colors.primary,
    marginTop: 4,
  },
  headerTitle: {
    fontFamily: fonts.extraBold,
    fontSize: 21,
    color: colors.textPrimary,
    marginTop: 2,
    marginBottom: 14,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 4,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  kode: {
    fontFamily: fonts.medium,
    fontSize: 11,
    color: colors.textMuted,
  },
  sksBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
    gap: 4,
  },
  sksBadgeText: {
    fontFamily: fonts.bold,
    fontSize: 11,
    marginLeft: 3,
  },
  namaMatkul: {
    fontFamily: fonts.bold,
    fontSize: 15,
    color: colors.textPrimary,
    marginBottom: 10,
  },
  dosenRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  avatarText: {
    color: colors.white,
    fontFamily: fonts.bold,
    fontSize: 12,
  },
  dosenTextWrap: {
    flex: 1,
  },
  dosenLabel: {
    fontFamily: fonts.medium,
    fontSize: 11,
    color: colors.textMuted,
  },
  dosenNama: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.textPrimary,
  },
  totalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryLight,
    borderRadius: 14,
    padding: 14,
    marginTop: 4,
  },
  totalIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  totalTextWrap: {
    flex: 1,
  },
  totalLabel: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.textSecondary,
  },
  totalValue: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.textPrimary,
  },
});
