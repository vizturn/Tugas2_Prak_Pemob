import React, { useMemo, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { pertemuanList, getCourseMeta } from '../data/scheduleData';
import { colors, fonts } from '../theme/theme';
import AppHeader from '../components/AppHeader';

const FILTERS = [
  { key: 'semua', label: 'Semua' },
  { key: 'mingguIni', label: 'Minggu Ini' },
  { key: 'selesai', label: 'Selesai' },
  { key: 'tertunda', label: 'Tertunda' },
];

function cocokFilter(item, filterKey) {
  if (filterKey === 'semua') return true;
  if (filterKey === 'mingguIni') return item.mingguIni;
  return item.status === filterKey;
}

function FilterChips({ aktif, onPilih }) {
  return (
    <View style={styles.chipsRow}>
      {FILTERS.map((f) => {
        const terpilih = aktif === f.key;
        return (
          <TouchableOpacity
            key={f.key}
            onPress={() => onPilih(f.key)}
            activeOpacity={0.8}
            style={[styles.chip, terpilih && styles.chipAktif]}
          >
            <Text style={[styles.chipText, terpilih && styles.chipTextAktif]}>{f.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

function StatusBadge({ item }) {
  if (item.badgeType === 'done') {
    return <Ionicons name="checkmark-circle" size={22} color={colors.primary} />;
  }
  if (item.badgeType === 'action') {
    return (
      <View style={[styles.badge, { backgroundColor: colors.primary }]}>
        <Text style={styles.badgeTextAction}>{item.badgeLabel}</Text>
      </View>
    );
  }
  if (item.badgeType === 'outline-blue') {
    return (
      <View style={[styles.badge, styles.badgeOutline, { borderColor: colors.secondary }]}>
        <Text style={[styles.badgeTextOutline, { color: colors.secondary }]}>{item.badgeLabel}</Text>
      </View>
    );
  }
  // outline-orange (mis. "Lab Komputer" atau "Ditunda")
  return (
    <View style={[styles.badge, styles.badgeOutline, { borderColor: colors.tertiary }]}>
      <Text style={[styles.badgeTextOutline, { color: colors.tertiary }]}>{item.badgeLabel}</Text>
    </View>
  );
}

function PertemuanItem({ item }) {
  const { warna, icon } = getCourseMeta(item.matkul);
  return (
    <View style={[styles.item, { borderLeftColor: warna }]}>
      <View style={styles.itemTopRow}>
        <View style={styles.itemTopLeft}>
          <View style={[styles.iconBox, { backgroundColor: `${warna}1A` }]}>
            <Ionicons name={icon} size={16} color={warna} />
          </View>
          <Text style={[styles.matkulLabel, { color: warna }]} numberOfLines={1}>
            {item.matkul.toUpperCase()}
          </Text>
        </View>
        <Text style={styles.hariLabel}>{item.hariLabel}</Text>
      </View>

      <Text style={styles.judul}>
        Pertemuan {item.pertemuanKe}: {item.judul}
      </Text>
      <Text style={styles.topik} numberOfLines={2}>
        {item.topik}
      </Text>

      <View style={styles.itemBottomRow}>
        <View style={styles.tanggalRow}>
          <Ionicons name="calendar-outline" size={13} color={colors.textMuted} />
          <Text style={styles.tanggal}>{item.tanggal}</Text>
        </View>
        <StatusBadge item={item} />
      </View>
    </View>
  );
}

function Header({ filterAktif, onPilihFilter }) {
  return (
    <View style={styles.headerBox}>
      <Text style={styles.headerTitle}>Daftar Pertemuan</Text>
      <Text style={styles.headerSubtitle}>Kelola jadwal belajar dan absensi kelasmu.</Text>
      <FilterChips aktif={filterAktif} onPilih={onPilihFilter} />
    </View>
  );
}

function EmptyState() {
  return (
    <View style={styles.emptyBox}>
      <Ionicons name="calendar-clear-outline" size={28} color={colors.textMuted} />
      <Text style={styles.emptyText}>Tidak ada pertemuan pada filter ini.</Text>
    </View>
  );
}

export default function PertemuanScreen() {
  const [filterAktif, setFilterAktif] = useState('semua');

  const dataTersaring = useMemo(
    () => pertemuanList.filter((item) => cocokFilter(item, filterAktif)),
    [filterAktif]
  );

  return (
    <View style={styles.container}>
      <AppHeader />
      <FlatList
        data={dataTersaring}
        // keyExtractor -> key unik per item pertemuan
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PertemuanItem item={item} />}
        // ItemSeparatorComponent -> pemisah visual antar item
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        // ListHeaderComponent -> judul halaman + filter di atas daftar
        ListHeaderComponent={<Header filterAktif={filterAktif} onPilihFilter={setFilterAktif} />}
        // ListEmptyComponent -> tampil jika data kosong (mis. filter tidak ada hasil)
        ListEmptyComponent={EmptyState}
        contentContainerStyle={styles.listContent}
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
  headerBox: {
    paddingTop: 8,
    paddingBottom: 14,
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
    marginBottom: 14,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  chipAktif: {
    backgroundColor: colors.primaryDeep,
    borderColor: colors.primaryDeep,
  },
  chipText: {
    fontFamily: fonts.semiBold,
    fontSize: 12,
    color: colors.textSecondary,
  },
  chipTextAktif: {
    color: colors.white,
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
    alignItems: 'center',
    marginBottom: 8,
  },
  itemTopLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    marginRight: 8,
  },
  iconBox: {
    width: 24,
    height: 24,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 7,
  },
  matkulLabel: {
    fontFamily: fonts.bold,
    fontSize: 11,
    letterSpacing: 0.3,
    flexShrink: 1,
  },
  hariLabel: {
    fontFamily: fonts.medium,
    fontSize: 11,
    color: colors.textMuted,
  },
  judul: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  topik: {
    fontFamily: fonts.regular,
    fontSize: 12.5,
    color: colors.textSecondary,
    lineHeight: 18,
    marginBottom: 10,
  },
  itemBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tanggalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  tanggal: {
    fontFamily: fonts.medium,
    fontSize: 11.5,
    color: colors.textMuted,
    marginLeft: 5,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeOutline: {
    borderWidth: 1,
    backgroundColor: colors.surface,
  },
  badgeTextAction: {
    fontFamily: fonts.bold,
    fontSize: 11,
    color: colors.white,
  },
  badgeTextOutline: {
    fontFamily: fonts.bold,
    fontSize: 11,
  },
  separator: {
    height: 10,
  },
  emptyBox: {
    paddingVertical: 40,
    alignItems: 'center',
    gap: 8,
  },
  emptyText: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.textMuted,
  },
});
