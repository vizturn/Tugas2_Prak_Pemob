# Jadwal Kuliah App

Tugas Praktikum Pemrograman Mobile — Handling Lists & Data Rendering.
Dibuat dengan React Native (Expo SDK 54), data statis (hardcode), 3 halaman:

1. **Ringkasan** — daftar mata kuliah semester ini, dirender dengan `.map()`.
2. **Pertemuan** — daftar pertemuan (13 item, ≥10 sesuai ketentuan), dirender dengan `FlatList`
   lengkap dengan `keyExtractor`, `ItemSeparatorComponent`, `ListHeaderComponent`, `ListEmptyComponent`.
3. **Jadwal Mingguan** — jadwal dikelompokkan per hari, dirender dengan `SectionList`,
   header hari bergaya berbeda (background gelap) dari item biasa.

Data bersumber dari KRS Genap 2025/2026 (`src/data/scheduleData.js`).

## Cara menjalankan

```bash
npm install
npx expo install --fix   # menyesuaikan versi paket dengan SDK 54 di mesin kamu
npx expo start
```

Lalu scan QR code dengan Expo Go (SDK 54), atau tekan `a` untuk emulator Android / `i` untuk simulator iOS.

## Struktur folder

```
jadwal-kuliah-app/
├── App.js
├── app.json
├── babel.config.js
├── package.json
└── src/
    ├── data/
    │   └── scheduleData.js
    └── screens/
        ├── RingkasanScreen.js
        ├── PertemuanScreen.js
        └── JadwalMingguanScreen.js
```
