// Friendly variable names — used in the UI form, NOT in API calls.
// API still uses studytime/absences/Dalc/Walc/famsup/activities.

export const VARIABLE_META = {
  studytime: {
    apiName: 'studytime',
    label: 'Jam Belajar',
    gameLabel: 'Training Hours',
    icon: 'book-open',
    description: 'Kategori jam belajar terstruktur per minggu',
    unit: 'kategori',
    type: 'category',
    options: [
      { value: 1, label: '< 2 jam',    sublabel: 'Sangat sedikit' },
      { value: 2, label: '2 – 5 jam',  sublabel: 'Ringan' },
      { value: 3, label: '5 – 10 jam', sublabel: 'Sedang' },
      { value: 4, label: '> 10 jam',   sublabel: 'Intensif' },
    ],
    category: 'daily',  // logged daily/weekly
    benefit: true,
  },
  absences: {
    apiName: 'absences',
    label: 'Total Hari Tidak Hadir',
    gameLabel: 'Days Skipped',
    icon: 'calendar-x',
    description: 'Akumulasi hari tidak hadir di semester ini',
    unit: 'hari',
    type: 'slider',
    min: 0,
    max: 40,
    step: 1,
    category: 'cumulative',
    benefit: false,
  },
  dalc: {
    apiName: 'dalc',
    label: 'Distraksi Hari Kerja',
    gameLabel: 'Weekday Distraction',
    icon: 'flame',
    description: 'Tingkat distraksi/konsumsi yang mengganggu fokus di hari sekolah',
    unit: '',
    type: 'scale',
    min: 1,
    max: 5,
    scaleLabels: ['Tidak ada', 'Rendah', 'Sedang', 'Tinggi', 'Berat'],
    category: 'weekly',
    benefit: false,
  },
  walc: {
    apiName: 'walc',
    label: 'Distraksi Weekend',
    gameLabel: 'Weekend Distraction',
    icon: 'flame',
    description: 'Tingkat distraksi/konsumsi di akhir pekan',
    unit: '',
    type: 'scale',
    min: 1,
    max: 5,
    scaleLabels: ['Tidak ada', 'Rendah', 'Sedang', 'Tinggi', 'Berat'],
    category: 'weekly',
    benefit: false,
  },
  famsup: {
    apiName: 'famsup',
    label: 'Dukungan Keluarga',
    gameLabel: 'Family Support',
    icon: 'heart',
    description: 'Apakah keluarga mendukung studimu',
    unit: '',
    type: 'toggle',
    category: 'profile',
    benefit: true,
  },
  activities: {
    apiName: 'activities',
    label: 'Aktivitas Positif',
    gameLabel: 'Side Quests Active',
    icon: 'star',
    description: 'Apakah kamu aktif di kegiatan ekstrakurikuler/komunitas',
    unit: '',
    type: 'toggle',
    category: 'profile',
    benefit: true,
  },
}

// Recommendation-to-game-flavor mapping
export const REC_FLAVOR = {
  'Kurangi Absensi':                { icon: 'calendar-check',  flavor: 'Hadir di setiap pertempuran. Skipping = kehilangan XP.' },
  'Tambah Jam Belajar':             { icon: 'book-open',       flavor: 'Train your skills longer. The grind pays off.' },
  'Kurangi Alkohol Hari Kerja':     { icon: 'shield',          flavor: 'Buang debuff "Hangover" di hari kerja.' },
  'Kurangi Alkohol Weekend':        { icon: 'shield',          flavor: 'Recover energy untuk minggu depan.' },
  'Ikut Aktivitas Positif':         { icon: 'sparkles',        flavor: 'Side quest = bonus XP + social network.' },
  'Tingkatkan Dukungan Keluarga':   { icon: 'heart',           flavor: 'Family buff +20% emotional resilience.' },
  'Sudah Optimal':                  { icon: 'crown',           flavor: 'Semua indikator solid. Pertahankan!' },
}

export const PROFILE_LABEL = {
  'High Performer':           'Sang Bijak',
  'Low Engagement':           'Pengelana Tertidur',
  'Struggling but Diligent':  'Cendekiawan Tekun',
  'Passive Average':          'Petualang Stabil',
}
