import React from 'react';
import { View, Text, SectionList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { jadwalMingguan, kategoriColor, hariColor } from '../data/scheduleData';
import { colors, fonts } from '../theme/theme';
import AppHeader from '../components/AppHeader';

function SectionHeader({ section }) {
  const warnaHari = hariColor[section.title] || colors.neutral;
  return (
    <View style={styles.sectionHeader}>
      <Text style={[styles.sectionHeaderText, { color: warnaHari }]}>
        {section.title.toUpperCase()}
      </Text>
    </View>
  );
}

function JadwalItem({ item }) {
  const warna = kategoriColor[item.kategori] || colors.neutral;
  return (
    <View style={[styles.item, { borderLeftColor: warna }]}>
      <View style={styles.itemTopRow}>
        <Text style={styles.matkul}>{item.matkul}</Text>
        <View style={[styles.kategoriBadge, { backgroundColor: `${warna}1A` }]}>
          <Text style={[styles.kategoriText, { color: warna }]}>{item.kategori}</Text>
        </View>
      </View>

      <View style={styles.detailRow}>
        <Ionicons name="location-outline" size={13} color={colors.textMuted} />
        <Text style={styles.detail}>Ruangan {item.ruangan}</Text>
      </View>
      <View style={styles.detailRow}>
        <Ionicons name="time-outline" size={13} color={warna} />
        <Text style={[styles.detail, { color: warna }]}>{item.jam}</Text>
      </View>
    </View>
  );
}

export default function JadwalMingguanScreen() {
  return (
    <View style={styles.container}>
      <AppHeader />
      <SectionList
        sections={jadwalMingguan}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <JadwalItem item={item} />}
        renderSectionHeader={({ section }) => <SectionHeader section={section} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          <View style={styles.pageHeader}>
            <Text style={styles.headerTitle}>Jadwal Mingguan</Text>
            <Text style={styles.headerSubtitle}>Semester Ganjil 2025/2026</Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
        stickySectionHeadersEnabled={false}
      />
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
  pageHeader: {
    paddingTop: 8,
    paddingBottom: 4,
  },
  headerTitle: {
    fontFamily: fonts.extraBold,
    fontSize: 21,
    color: colors.textPrimary,
  },
  headerSubtitle: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
  },
  sectionHeader: {
    marginTop: 16,
    marginBottom: 8,
  },
  sectionHeaderText: {
    fontFamily: fonts.bold,
    fontSize: 12,
    letterSpacing: 0.6,
  },
  item: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 4,
  },
  itemTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
    gap: 8,
  },
  matkul: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.textPrimary,
    flex: 1,
  },
  kategoriBadge: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 20,
  },
  kategoriText: {
    fontFamily: fonts.bold,
    fontSize: 10.5,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
    gap: 5,
  },
  detail: {
    fontFamily: fonts.medium,
    fontSize: 12.5,
    color: colors.textSecondary,
    marginLeft: 5,
  },
  separator: {
    height: 10,
  },
});
