export type TrackId = 'word' | 'excel' | 'ppt'

export interface TrackMeta {
  id: TrackId
  name: string
  subtitle: string
  tagline: string
  colorHex: string
  bgSoft: string
  borderSoft: string
  textAccent: string
  btnBg: string
  btnShadow: string
}

export interface VideoScene {
  id: string
  durationSec: number
  title: string
  caption: string
  highlightBadge: string
  visualType:
    | 'word-typography'
    | 'word-styles'
    | 'word-toc'
    | 'word-mailmerge'
    | 'excel-sum'
    | 'excel-if'
    | 'excel-lookup'
    | 'excel-pivot'
    | 'ppt-message'
    | 'ppt-grid'
    | 'ppt-morph'
    | 'canva-color'
    | 'canva-layer'
    | 'canva-brand'
}

export interface ShortcutItem {
  keys: string
  action: string
}

export interface QuizQuestion {
  id: string
  prompt: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface ModuleItem {
  id: string
  track: TrackId
  order: number
  title: string
  shortTitle: string
  durationLabel: string
  xpReward: number
  requires?: string
  unlocksFeature?: string
  summary: string
  proTip: string
  youtubeQuery: string
  shortcuts: ShortcutItem[]
  videoScenes: VideoScene[]
  labConfig: {
    kind: 'excel' | 'word' | 'design' | 'checklist'
    instruction: string
    hint: string
    // Excel lab
    expectedFormula?: string
    sampleRows?: { label: string; a: string; b: number; c?: number }[]
    // Word lab
    targetWordChecks?: ('heading' | 'bold' | 'alignLeft' | 'bullets')[]
    // Design lab (PPT / Canva)
    designGoal?: 'hierarchy' | 'contrast' | 'grid'
    checklistItems?: { id: string; label: string }[]
  }
  questions: QuizQuestion[]
}

export const TRACKS: TrackMeta[] = [
  {
    id: 'word',
    name: 'Microsoft Word',
    subtitle: 'Dokumen & Penulisan Rapi',
    tagline: 'Dari surat resmi sampai laporan otomatis tanpa berantakan.',
    colorHex: '#2563EB',
    bgSoft: 'bg-blue-50',
    borderSoft: 'border-blue-300',
    textAccent: 'text-blue-700',
    btnBg: 'bg-blue-600 hover:bg-blue-500 text-white',
    btnShadow: '0 4px 0 #1D4ED8',
  },
  {
    id: 'excel',
    name: 'Microsoft Excel',
    subtitle: 'Angka, Rumus & Analisis',
    tagline: 'Kuasai logika spreadsheet, lookup tabel, dan ringkasan cepat.',
    colorHex: '#15803D',
    bgSoft: 'bg-emerald-50',
    borderSoft: 'border-emerald-300',
    textAccent: 'text-emerald-700',
    btnBg: 'bg-emerald-600 hover:bg-emerald-500 text-white',
    btnShadow: '0 4px 0 #166534',
  },
  {
    id: 'ppt',
    name: 'PowerPoint & Canva',
    subtitle: 'Slide, Desain & Konten',
    tagline: 'Susun slide, desain visual, dan konten presentasi yang jelas serta menarik.',
    colorHex: '#EA580C',
    bgSoft: 'bg-orange-50',
    borderSoft: 'border-orange-300',
    textAccent: 'text-orange-700',
    btnBg: 'bg-orange-600 hover:bg-orange-500 text-white',
    btnShadow: '0 4px 0 #C2410C',
  },
]

const MODULE_DEFINITIONS: ModuleItem[] = [
  // ================= WORD =================
  {
    id: 'word-1',
    track: 'word',
    order: 1,
    title: 'Mengenal Word, Mengetik & Menyimpan',
    shortTitle: 'Mulai di Word',
    durationLabel: '30 mnt',
    xpReward: 70,
    unlocksFeature: 'Membuka Format Huruf & Paragraf',
    summary:
      'Word adalah aplikasi pengolah kata. Kenali area dokumen, kursor, tab Ribbon, dan perintah dasar. Klik area kosong untuk mulai mengetik, lalu simpan dokumen dengan nama yang mudah ditemukan.',
    proTip: 'Biasakan tekan Ctrl + S setelah membuat perubahan penting agar tulisanmu tidak hilang.',
    youtubeQuery: 'tutorial dasar Microsoft Word mengenal tampilan mengetik dan menyimpan dokumen pemula bahasa Indonesia',
    shortcuts: [
      { keys: 'Ctrl + N', action: 'Membuat dokumen baru' },
      { keys: 'Ctrl + S', action: 'Menyimpan dokumen' },
      { keys: 'Ctrl + Z', action: 'Membatalkan tindakan terakhir' },
      { keys: 'Ctrl + P', action: 'Membuka pratinjau cetak' },
    ],
    videoScenes: [
      {
        id: 'w1-s1',
        durationSec: 4,
        title: '1. Kenali Area Kerja Word',
        caption: 'Ribbon berisi alat, halaman putih adalah dokumen, dan garis berkedip menunjukkan posisi teks berikutnya.',
        highlightBadge: 'Kenali Layar',
        visualType: 'word-typography',
      },
      {
        id: 'w1-s2',
        durationSec: 5,
        title: '2. Mulai Mengetik',
        caption: 'Klik halaman dokumen dan ketik kalimat sederhana. Tekan Enter untuk memulai paragraf baru.',
        highlightBadge: 'Teks Pertama',
        visualType: 'word-styles',
      },
      {
        id: 'w1-s3',
        durationSec: 5,
        title: '3. Simpan Dokumen',
        caption: 'Tekan Ctrl+S, pilih lokasi, beri nama file, lalu tekan Simpan.',
        highlightBadge: 'Ctrl + S',
        visualType: 'word-toc',
      },
    ],
    labConfig: {
      kind: 'checklist',
      instruction: 'Coba buat dokumen pertama di Microsoft Word menggunakan aplikasi di perangkatmu.',
      hint: 'Centang setiap langkah setelah kamu benar-benar mencobanya.',
      checklistItems: [
        { id: 'open', label: 'Buka Word dan pilih dokumen kosong' },
        { id: 'type', label: 'Ketik nama dan dua kalimat tentang kegiatan hari ini' },
        { id: 'save', label: 'Simpan dokumen dengan nama Latihan Word 1' },
      ],
    },
    questions: [
      {
        id: 'w1-q1',
        prompt: 'Apa fungsi utama Microsoft Word?',
        options: ['Mengolah kata dan membuat dokumen', 'Menghitung data dalam tabel', 'Membuat animasi video'],
        correctIndex: 0,
        explanation: 'Word digunakan untuk mengetik, menyunting, dan memformat dokumen.',
      },
      {
        id: 'w1-q2',
        prompt: 'Bagian berkedip pada halaman dokumen menandakan...',
        options: ['Lokasi teks berikutnya akan muncul', 'Dokumen sudah dicetak', 'Koneksi internet aktif'],
        correctIndex: 0,
        explanation: 'Kursor menunjukkan posisi tempat teks yang kamu ketik akan dimasukkan.',
      },
    ],
  },
  {
    id: 'word-2',
    track: 'word',
    order: 2,
    title: 'Format Huruf & Paragraf',
    shortTitle: 'Format Teks',
    durationLabel: '20 mnt',
    xpReward: 80,
    requires: 'word-1',
    unlocksFeature: 'Membuka Daftar, Gambar & Tabel',
    summary:
      'Format membantu menonjolkan bagian penting dan membuat dokumen mudah dibaca. Pilih teks terlebih dahulu, lalu ubah jenis huruf, ukuran, warna, perataan, dan jarak paragraf dari tab Home.',
    proTip: 'Pilih teks sebelum mengubah format supaya perubahan hanya diterapkan ke bagian yang kamu maksud.',
    youtubeQuery: 'tutorial Microsoft Word format huruf paragraf ukuran font bold italic alignment pemula bahasa Indonesia',
    shortcuts: [
      { keys: 'Ctrl + B', action: 'Tebalkan teks terpilih' },
      { keys: 'Ctrl + I', action: 'Miringkan teks terpilih' },
      { keys: 'Ctrl + U', action: 'Garisbawahi teks terpilih' },
      { keys: 'Ctrl + L', action: 'Ratakan paragraf ke kiri' },
    ],
    videoScenes: [
      {
        id: 'w2-s1',
        durationSec: 4,
        title: '1. Pilih Teks yang Akan Diubah',
        caption: 'Seret mouse pada kata atau kalimat agar terpilih sebelum menerapkan format.',
        highlightBadge: 'Pilih Teks',
        visualType: 'word-styles',
      },
      {
        id: 'w2-s2',
        durationSec: 5,
        title: '2. Atur Huruf dan Paragraf',
        caption: 'Gunakan ukuran huruf yang nyaman dan perataan yang konsisten untuk membuat tulisan mudah dibaca.',
        highlightBadge: 'Format Rapi',
        visualType: 'word-styles',
      },
    ],
    labConfig: {
      kind: 'checklist',
      instruction: 'Format teks latihanmu agar judul dan paragraf mudah dibaca.',
      hint: 'Lakukan perubahan di Word, lalu centang langkah yang sudah selesai.',
      checklistItems: [
        { id: 'title', label: 'Buat judul lebih besar daripada isi' },
        { id: 'bold', label: 'Tebalkan satu kata penting' },
        { id: 'align', label: 'Ratakan paragraf ke kiri' },
      ],
    },
    questions: [
      {
        id: 'w2-q1',
        prompt: 'Apa yang sebaiknya dilakukan sebelum menebalkan sebuah kata?',
        options: ['Pilih kata tersebut', 'Tutup dokumen', 'Ubah ukuran halaman'],
        correctIndex: 0,
        explanation: 'Memilih teks terlebih dahulu memastikan format diterapkan pada bagian yang tepat.',
      },
    ],
  },
  {
    id: 'word-3',
    track: 'word',
    order: 3,
    title: 'Daftar, Gambar & Tabel',
    shortTitle: 'Daftar & Tabel',
    durationLabel: '25 mnt',
    xpReward: 90,
    requires: 'word-2',
    unlocksFeature: 'Membuka materi Menengah',
    summary:
      'Gunakan daftar berpoin untuk beberapa hal yang urutannya bebas. Sisipkan gambar untuk membantu menjelaskan isi, dan gunakan tabel untuk menyusun informasi dalam baris serta kolom.',
    proTip: 'Tambahkan keterangan gambar dan judul kolom tabel agar pembaca mudah memahami isinya.',
    youtubeQuery: 'tutorial Microsoft Word membuat bullet list insert gambar dan tabel untuk pemula bahasa Indonesia',
    shortcuts: [
      { keys: 'Ctrl + Shift + L', action: 'Membuat daftar berpoin' },
      { keys: 'Alt + N, P', action: 'Menyisipkan gambar' },
      { keys: 'Alt + N, T', action: 'Menyisipkan tabel' },
    ],
    videoScenes: [
      {
        id: 'w3-s1',
        durationSec: 5,
        title: '1. Buat Daftar Berpoin',
        caption: 'Pilih ikon Bullets untuk menyusun beberapa poin yang tidak harus berurutan.',
        highlightBadge: 'Daftar Rapi',
        visualType: 'word-typography',
      },
      {
        id: 'w3-s2',
        durationSec: 4,
        title: '2. Sisipkan Gambar dan Tabel',
        caption: 'Pilih Insert, lalu Picture untuk gambar atau Table untuk membuat baris dan kolom.',
        highlightBadge: 'Visual & Data',
        visualType: 'word-toc',
      },
    ],
    labConfig: {
      kind: 'checklist',
      instruction: 'Buat satu halaman ringkas yang memakai daftar, gambar, dan tabel.',
      hint: 'Kerjakan di Word, lalu tandai tiap butir yang sudah kamu lakukan.',
      checklistItems: [
        { id: 'list', label: 'Buat daftar berpoin berisi tiga perlengkapan sekolah' },
        { id: 'image', label: 'Sisipkan satu gambar yang sesuai' },
        { id: 'table', label: 'Buat tabel sederhana dengan dua kolom' },
      ],
    },
    questions: [
      {
        id: 'w3-q1',
        prompt: 'Fitur apa yang paling tepat untuk menyusun daftar perlengkapan yang urutannya bebas?',
        options: ['Daftar berpoin', 'Header halaman', 'Nomor halaman'],
        correctIndex: 0,
        explanation: 'Daftar berpoin cocok untuk item yang tidak memiliki urutan langkah tertentu.',
      },
    ],
  },
  {
    id: 'word-4',
    track: 'word',
    order: 4,
    title: 'Mail Merge (Surat Massal) & Ekspor PDF',
    shortTitle: 'Mail Merge Pro',
    durationLabel: '9 mnt',
    xpReward: 110,
    requires: 'word-3',
    unlocksFeature: 'Gelar Master Dokumen Word!',
    summary:
      'Kirim 200 undangan, sertifikat, atau slip gaji dengan nama berbeda-beda hanya dari satu template Word yang tersambung ke file Excel.',
    proTip:
      'Selalu klik "Preview Results" sebelum Finish & Merge untuk memastikan tidak ada nama yang terpotong.',
    youtubeQuery: 'tutorial mail merge word dan excel buat sertifikat undangan massal',
    shortcuts: [
      { keys: 'Alt + Shift + N', action: 'Gabungkan ke dokumen baru' },
      { keys: 'Alt + F9', action: 'Lihat kode field Mail Merge' },
      { keys: 'F12', action: 'Save As / Ekspor ke PDF cepat' },
    ],
    videoScenes: [
      {
        id: 'w4-s1',
        durationSec: 5,
        title: '1. Hubungkan Daftar Penerima Excel',
        caption: 'Tab Mailings > Select Recipients > Use an Existing List, lalu pilih file Excel daftar nama.',
        highlightBadge: 'Koneksi Excel -> Word',
        visualType: 'word-mailmerge',
      },
      {
        id: 'w4-s2',
        durationSec: 5,
        title: '2. Sisipkan Merge Field «Nama»',
        caption: 'Klik Insert Merge Field untuk menaruh placeholder dinamis, lalu klik Finish & Merge.',
        highlightBadge: '200 Surat dalam 5 Detik',
        visualType: 'word-toc',
      },
    ],
    labConfig: {
      kind: 'word',
      instruction:
        'Finalisasi template surat resmi sebelum dihubungkan ke Mail Merge.',
      hint: 'Rapikan struktur template menggunakan 4 kontrol format.',
      targetWordChecks: ['heading', 'bold', 'alignLeft', 'bullets'],
    },
    questions: [
      {
        id: 'w4-q1',
        prompt: 'Sumber data paling umum dan praktis untuk mengisi nama & alamat di Mail Merge Word adalah...',
        options: ['File Gambar PNG', 'Tabel Microsoft Excel (.xlsx)', 'File Audio MP3'],
        correctIndex: 1,
        explanation: 'Excel menyimpan data terstruktur per kolom (Nama, Jabatan, Alamat) yang langsung terbaca oleh Mail Merge.',
      },
    ],
  },

  // ================= EXCEL =================
  {
    id: 'excel-1',
    track: 'excel',
    order: 1,
    title: 'Mengenal Sel, Baris, Kolom & Input Data',
    shortTitle: 'Dasar Spreadsheet',
    durationLabel: '25 mnt',
    xpReward: 75,
    unlocksFeature: 'Membuka Format Tabel & Angka',
    summary:
      'Spreadsheet tersusun dari kolom berhuruf, baris bernomor, dan sel pada perpotongannya. Nama sel seperti B3 menunjukkan kolom B dan baris 3. Klik sebuah sel untuk memasukkan teks atau angka.',
    proTip: 'Gunakan judul kolom yang jelas supaya data mudah dibaca dan dicari.',
    youtubeQuery: 'tutorial Excel pemula mengenal sel baris kolom dan input data bahasa Indonesia',
    shortcuts: [
      { keys: 'Tab', action: 'Berpindah ke sel berikutnya' },
      { keys: 'Enter', action: 'Menyelesaikan input sel' },
      { keys: 'Ctrl + S', action: 'Menyimpan workbook' },
      { keys: 'F2', action: 'Mengedit isi sel aktif' },
    ],
    videoScenes: [
      {
        id: 'e1-s1',
        durationSec: 4,
        title: '1. Kenali Kolom, Baris, dan Sel',
        caption: 'Kolom memakai huruf, baris memakai angka, dan alamat sel menggabungkan keduanya.',
        highlightBadge: 'Alamat Sel',
        visualType: 'excel-sum',
      },
      {
        id: 'e1-s2',
        durationSec: 5,
        title: '2. Masukkan Data',
        caption: 'Klik sel, ketik teks atau angka, lalu tekan Enter untuk menyelesaikan input.',
        highlightBadge: 'Input Data',
        visualType: 'excel-if',
      },
    ],
    labConfig: {
      kind: 'checklist',
      instruction: 'Buat tabel kecil daftar kegiatan dan jam belajarnya di Excel atau spreadsheet lain.',
      hint: 'Pastikan kamu mencoba mengisi data sendiri.',
      checklistItems: [
        { id: 'columns', label: 'Buat kolom Kegiatan dan Durasi' },
        { id: 'rows', label: 'Isi minimal tiga baris kegiatan' },
        { id: 'save', label: 'Simpan workbook dengan nama Latihan Excel 1' },
      ],
    },
    questions: [
      {
        id: 'e1-q1',
        prompt: 'Kolom pada spreadsheet biasanya ditandai dengan...',
        options: ['Huruf seperti A, B, C', 'Warna saja', 'Simbol mata uang'],
        correctIndex: 0,
        explanation: 'Kolom memakai huruf, sedangkan baris memakai angka.',
      },
      {
        id: 'e1-q2',
        prompt: 'Alamat sel C4 merujuk ke...',
        options: ['Kolom C, baris 4', 'Kolom 4, baris C', 'Baris C saja'],
        correctIndex: 0,
        explanation: 'Alamat sel menuliskan huruf kolom lebih dulu, lalu nomor baris.',
      },
    ],
  },
  {
    id: 'excel-2',
    track: 'excel',
    order: 2,
    title: 'Format Tabel & Angka',
    shortTitle: 'Format Data',
    durationLabel: '20 mnt',
    xpReward: 90,
    requires: 'excel-1',
    unlocksFeature: 'Membuka Rumus SUM, AVERAGE, MIN & MAX',
    summary:
      'Tabel yang rapi punya judul kolom, lebar kolom yang pas, dan format angka sesuai isi. Angka uang dapat ditampilkan sebagai Rupiah; tanggal dan persentase juga memiliki format khusus.',
    proTip: 'Format angka mengubah tampilannya, bukan nilai aslinya. Periksa kembali angka sebelum mengubah format.',
    youtubeQuery: 'tutorial Excel format tabel dan format angka Rupiah pemula bahasa Indonesia',
    shortcuts: [
      { keys: 'Ctrl + B', action: 'Menebalkan judul kolom' },
      { keys: 'Alt + H, O, I', action: 'Menyesuaikan lebar kolom' },
      { keys: 'Ctrl + Shift + 4', action: 'Menerapkan format mata uang' },
    ],
    videoScenes: [
      {
        id: 'e2-s1',
        durationSec: 5,
        title: '1. Jadikan Baris Pertama sebagai Judul',
        caption: 'Gunakan judul singkat untuk memberi tahu isi setiap kolom.',
        highlightBadge: 'Judul Kolom',
        visualType: 'excel-sum',
      },
      {
        id: 'e2-s2',
        durationSec: 5,
        title: '2. Terapkan Format Angka',
        caption: 'Pilih format mata uang untuk harga dan format persen untuk nilai persentase.',
        highlightBadge: 'Angka Mudah Dibaca',
        visualType: 'excel-if',
      },
    ],
    labConfig: {
      kind: 'checklist',
      instruction: 'Rapikan tabel pengeluaran dengan judul kolom dan tampilan angka yang sesuai.',
      hint: 'Gunakan spreadsheet di perangkatmu, lalu centang langkah yang sudah dikerjakan.',
      checklistItems: [
        { id: 'headers', label: 'Buat judul kolom Barang dan Harga' },
        { id: 'currency', label: 'Format kolom Harga sebagai mata uang Rupiah' },
        { id: 'readable', label: 'Rapikan lebar kolom agar data terbaca' },
      ],
    },
    questions: [
      {
        id: 'e2-q1',
        prompt: 'Apa manfaat memberi judul pada setiap kolom tabel?',
        options: ['Membuat isi kolom mudah dikenali', 'Menghapus isi data', 'Mengunci workbook'],
        correctIndex: 0,
        explanation: 'Judul kolom membantu pembaca memahami jenis data yang disimpan.',
      },
    ],
  },
  {
    id: 'excel-3',
    track: 'excel',
    order: 3,
    title: 'Rumus Dasar: SUM, AVERAGE, MIN & MAX',
    shortTitle: 'Rumus Dasar',
    durationLabel: '25 mnt',
    xpReward: 100,
    requires: 'excel-2',
    unlocksFeature: 'Membuka materi Menengah',
    summary:
      'Rumus dasar membantu mengolah angka dengan cepat. SUM menjumlahkan, AVERAGE mencari rata-rata, MIN mencari nilai terkecil, dan MAX mencari nilai terbesar. Semua rumus diawali tanda sama dengan.',
    proTip: 'Pilih rentang sel yang benar dan cek kembali hasil rumus sebelum menggunakannya.',
    youtubeQuery: 'tutorial Excel SUM AVERAGE MIN MAX untuk pemula bahasa Indonesia',
    shortcuts: [
      { keys: 'Alt + =', action: 'Memasukkan AutoSum' },
      { keys: 'F2', action: 'Mengedit rumus dalam sel' },
    ],
    videoScenes: [
      {
        id: 'e3-s1',
        durationSec: 5,
        title: '1. Tulis Rumus dengan Tanda Sama Dengan',
        caption: 'Contoh: =SUM(B2:B4) menjumlahkan isi sel dari B2 sampai B4.',
        highlightBadge: 'Mulai dengan =',
        visualType: 'excel-sum',
      },
      {
        id: 'e3-s2',
        durationSec: 5,
        title: '2. Pilih Fungsi yang Tepat',
        caption: 'Gunakan AVERAGE untuk rata-rata, MIN untuk nilai terkecil, dan MAX untuk nilai terbesar.',
        highlightBadge: 'Empat Rumus Dasar',
        visualType: 'excel-if',
      },
    ],
    labConfig: {
      kind: 'excel',
      instruction:
        'Cari nilai terkecil dari data pada sel B2 sampai B4 menggunakan fungsi MIN.',
      hint: 'Ketik rumus: =MIN(B2:B4)',
      expectedFormula: '=MIN(B2:B4)',
      sampleRows: [
        { label: 'SKU-01 Mouse', a: 'Elektronik', b: 150000 },
        { label: 'SKU-02 Keyboard', a: 'Elektronik', b: 300000 },
        { label: 'SKU-03 Stand', a: 'Aksesoris', b: 150000 },
      ],
    },
    questions: [
      {
        id: 'e3-q1',
        prompt: 'Fungsi apa yang digunakan untuk menjumlahkan beberapa angka?',
        options: [
          '=SUM()',
          '=AVERAGE()',
          '=MIN()',
        ],
        correctIndex: 0,
        explanation: 'SUM menjumlahkan nilai dalam rentang sel.',
      },
    ],
  },
  {
    id: 'excel-4',
    track: 'excel',
    order: 4,
    title: 'PivotTable & Grafik Eksekutif 10 Detik',
    shortTitle: 'PivotTable & Grafik',
    durationLabel: '9 mnt',
    xpReward: 120,
    requires: 'excel-3',
    unlocksFeature: 'Gelar Master Data Excel!',
    summary:
      'Ubah ribuan baris catatan transaksi mentah menjadi ringkasan laporan per cabang, per bulan, dan grafik interaktif hanya dengan drag & drop.',
    proTip:
      'Ubah data mentah menjadi Excel Table (Ctrl + T) sebelum membuat PivotTable agar saat ada data baru masuk, cukup klik Refresh!',
    youtubeQuery: 'tutorial pivottable dan dashboard excel bahasa indonesia',
    shortcuts: [
      { keys: 'Ctrl + T', action: 'Ubah range jadi Excel Table resmi' },
      { keys: 'Alt + N + V', action: 'Sisipkan PivotTable cepat' },
      { keys: 'Alt + F1', action: 'Buat grafik instan di sheet sama' },
    ],
    videoScenes: [
      {
        id: 'e4-s1',
        durationSec: 5,
        title: '1. Dari Data Mentah ke PivotTable',
        caption: 'Klik satu sel di tabel > Insert > PivotTable. Tarik Kategori ke Rows dan Penjualan ke Values.',
        highlightBadge: 'Ringkasan 10 Detik',
        visualType: 'excel-pivot',
      },
      {
        id: 'e4-s2',
        durationSec: 4,
        title: '2. Tambahkan Slicer Tombol Filter',
        caption: 'Slicer membuat atasan atau klien bisa memfilter laporan bulanan cukup dengan klik tombol.',
        highlightBadge: 'Dashboard Interaktif',
        visualType: 'excel-lookup',
      },
    ],
    labConfig: {
      kind: 'excel',
      instruction:
        'Sebelum masuk Pivot, cek nilai penjualan tertinggi di sel B2:B4 menggunakan fungsi =MAX(B2:B4).',
      hint: 'Ketik persis: =MAX(B2:B4)',
      expectedFormula: '=MAX(B2:B4)',
      sampleRows: [
        { label: 'Cabang Bandung', a: 'Q1', b: 42000000 },
        { label: 'Cabang Surabaya', a: 'Q1', b: 68500000 },
        { label: 'Cabang Medan', a: 'Q1', b: 39000000 },
      ],
    },
    questions: [
      {
        id: 'e4-q1',
        prompt: 'Keuntungan mengubah data menjadi Excel Table (Ctrl + T) sebelum membuat PivotTable adalah...',
        options: [
          'Data baru di baris bawah otomatis ikut masuk saat PivotTable di-Refresh',
          'Warna tabel otomatis berubah menjadi pelangi',
          'Menghapus semua rumus SUM secara otomatis',
        ],
        correctIndex: 0,
        explanation: 'Excel Table bersifat dinamis sehingga PivotTable selalu memperluas cakupan datanya saat ada baris tambahan.',
      },
    ],
  },

  // ================= POWERPOINT =================
  {
    id: 'ppt-1',
    track: 'ppt',
    order: 1,
    title: 'Mengenal Slide & Menyimpan Presentasi',
    shortTitle: 'Dasar Presentasi',
    durationLabel: '25 mnt',
    xpReward: 70,
    unlocksFeature: 'Membuka Teks, Gambar & Tata Letak',
    summary:
      'Presentasi terdiri dari slide. Kenali panel daftar slide, area kerja, dan tombol untuk menambah slide. Simpan file dengan nama yang jelas agar mudah ditemukan dan dilanjutkan.',
    proTip: 'Tekan Ctrl + S secara berkala. Beri judul singkat pada setiap slide untuk menjaga alurnya.',
    youtubeQuery: 'tutorial PowerPoint pemula mengenal slide membuat presentasi baru dan menyimpan bahasa Indonesia',
    shortcuts: [
      { keys: 'Ctrl + M', action: 'Tambah slide baru' },
      { keys: 'Ctrl + S', action: 'Menyimpan presentasi' },
      { keys: 'F5', action: 'Mulai Slide Show dari awal' },
      { keys: 'Shift + F5', action: 'Slide Show dari slide aktif' },
    ],
    videoScenes: [
      {
        id: 'p1-s1',
        durationSec: 4,
        title: '1. Kenali Area Slide',
        caption: 'Panel kiri menampilkan urutan slide, sedangkan area utama adalah tempat mengedit slide aktif.',
        highlightBadge: 'Layar Presentasi',
        visualType: 'ppt-message',
      },
      {
        id: 'p1-s2',
        durationSec: 5,
        title: '2. Tambah dan Simpan Slide',
        caption: 'Tambahkan slide baru, beri judul, lalu simpan presentasi dengan nama yang mudah diingat.',
        highlightBadge: 'Simpan Presentasi',
        visualType: 'ppt-grid',
      },
    ],
    labConfig: {
      kind: 'checklist',
      instruction: 'Buat presentasi kosong dan simpan di aplikasi yang tersedia di perangkatmu.',
      hint: 'Centang setiap langkah setelah mencobanya.',
      checklistItems: [
        { id: 'new', label: 'Buat presentasi baru dan tambahkan satu slide' },
        { id: 'title', label: 'Tambahkan judul pada slide pertama' },
        { id: 'save', label: 'Simpan sebagai Latihan Presentasi 1' },
      ],
    },
    questions: [
      {
        id: 'p1-q1',
        prompt: 'Sebuah presentasi biasanya terdiri dari...',
        options: ['Slide', 'Lembar kerja dan sel', 'Halaman web saja'],
        correctIndex: 0,
        explanation: 'Slide adalah halaman-halaman yang menyusun sebuah presentasi.',
      },
    ],
  },
  {
    id: 'ppt-2',
    track: 'ppt',
    order: 2,
    title: 'Teks, Gambar & Tata Letak',
    shortTitle: 'Isi Slide',
    durationLabel: '20 mnt',
    xpReward: 85,
    requires: 'ppt-1',
    unlocksFeature: 'Membuka Tema, Warna & Font',
    summary:
      'Slide yang jelas memadukan teks singkat, gambar yang mendukung pesan, dan tata letak yang mudah diikuti. Gunakan placeholder agar elemen tidak saling bertumpuk.',
    proTip: 'Satu slide sebaiknya fokus pada satu gagasan utama. Hindari menaruh paragraf panjang.',
    youtubeQuery: 'tutorial PowerPoint menambah teks gambar dan layout slide untuk pemula bahasa Indonesia',
    shortcuts: [
      { keys: 'Ctrl + G', action: 'Satukan objek (Group)' },
      { keys: 'Ctrl + Shift + G', action: 'Pisahkan Group' },
      { keys: 'Shift + Drag', action: 'Geser objek tetap lurus' },
    ],
    videoScenes: [
      {
        id: 'p2-s1',
        durationSec: 5,
        title: '1. Tambahkan Teks dan Gambar',
        caption: 'Gunakan kotak teks untuk isi utama dan pilih gambar yang membantu menjelaskan pesan.',
        highlightBadge: 'Teks & Gambar',
        visualType: 'ppt-grid',
      },
      {
        id: 'p2-s2',
        durationSec: 4,
        title: '2. Pilih Tata Letak yang Tepat',
        caption: 'Gunakan susunan judul dan konten yang rapi agar tulisan dan gambar mudah dibaca.',
        highlightBadge: 'Tata Letak',
        visualType: 'ppt-message',
      },
    ],
    labConfig: {
      kind: 'design',
      instruction: 'Susun teks dan gambar pada satu slide agar pesannya jelas.',
      hint: 'Coba praktikkan di PowerPoint atau Canva, lalu centang daftar.',
      checklistItems: [
        { id: 'text', label: 'Tambahkan judul dan satu kalimat singkat' },
        { id: 'image', label: 'Sisipkan gambar yang mendukung isi' },
        { id: 'layout', label: 'Atur tata letak agar teks tidak menutupi gambar' },
      ],
    },
    questions: [
      {
        id: 'p2-q1',
        prompt: 'Mengapa gambar sebaiknya mendukung isi slide?',
        options: ['Agar pesan lebih mudah dipahami', 'Agar judul tidak terlihat', 'Supaya ukuran file selalu kecil'],
        correctIndex: 0,
        explanation: 'Gambar yang relevan membantu audiens memahami pesan yang disampaikan.',
      },
    ],
  },
  {
    id: 'ppt-3',
    track: 'ppt',
    order: 3,
    title: 'Tema, Warna & Font',
    shortTitle: 'Tema Visual',
    durationLabel: '25 mnt',
    xpReward: 100,
    requires: 'ppt-2',
    unlocksFeature: 'Membuka materi Menengah',
    summary:
      'Tema mengatur warna dan huruf agar presentasi terlihat seragam. Pilih palet sederhana dengan kontras yang cukup dan gunakan sedikit jenis font supaya semua slide terasa satu kesatuan.',
    proTip: 'Pakai warna teks yang kontras dengan latar. Jangan gunakan terlalu banyak warna atau jenis font.',
    youtubeQuery: 'tutorial PowerPoint tema warna font presentasi Canva pemula bahasa Indonesia',
    shortcuts: [
      { keys: 'Ctrl + D', action: 'Duplikat slide untuk Morph' },
      { keys: 'Alt + Shift + Panah', action: 'Naik/turunkan urutan poin' },
    ],
    videoScenes: [
      {
        id: 'p3-s1',
        durationSec: 5,
        title: '1. Pilih Tema',
        caption: 'Tema memberi tampilan warna dan huruf yang konsisten pada seluruh slide.',
        highlightBadge: 'Tema Seragam',
        visualType: 'ppt-grid',
      },
      {
        id: 'p3-s2',
        durationSec: 4,
        title: '2. Atur Warna dan Font',
        caption: 'Pilih warna yang mudah dibaca dan batasi jenis font agar desain tetap rapi.',
        highlightBadge: 'Warna & Huruf',
        visualType: 'canva-color',
      },
    ],
    labConfig: {
      kind: 'design',
      instruction: 'Terapkan tema sederhana yang konsisten pada presentasi atau desainmu.',
      hint: 'Pilih warna dan huruf yang nyaman dibaca, kemudian tandai butir yang selesai.',
      checklistItems: [
        { id: 'theme', label: 'Pilih satu tema atau gaya visual' },
        { id: 'colors', label: 'Gunakan maksimal tiga warna yang serasi' },
        { id: 'fonts', label: 'Gunakan paling banyak dua jenis font' },
      ],
    },
    questions: [
      {
        id: 'p3-q1',
        prompt: 'Apa manfaat memilih tema yang konsisten?',
        options: [
          'Tampilan slide terasa seragam dan mudah diikuti',
          'Semua isi slide otomatis berubah menjadi gambar',
          'Presentasi tidak perlu disimpan',
        ],
        correctIndex: 0,
        explanation: 'Tema yang konsisten menyatukan warna dan tipografi di seluruh presentasi.',
      },
    ],
  },

  // ================= CANVA =================
  {
    id: 'canva-1',
    track: 'ppt',
    order: 4,
    requires: 'ppt-3',
    title: 'Kanvas, Aturan Warna 60-30-10 & Font Pairing',
    shortTitle: 'Warna & Tipografi',
    durationLabel: '6 mnt',
    xpReward: 70,
    unlocksFeature: 'Membuka Modul Layering & Efek Teks',
    summary:
      'Desain poster atau feed Instagram jadi enak dipandang dengan komposisi warna 60% dominan netral, 30% warna pendukung, dan 10% warna aksen tombol/judul.',
    proTip:
      'Maksimal pakai 2 jenis font dalam satu desain: 1 font berkarakter untuk Judul, 1 font bersih (sans-serif) untuk isi.',
    youtubeQuery: 'belajar canva pemula kombinasi warna dan font desain grafis',
    shortcuts: [
      { keys: 'T', action: 'Tambah kotak teks langsung' },
      { keys: 'R', action: 'Buat kotak persegi (Rectangle)' },
      { keys: 'C', action: 'Buat lingkaran (Circle)' },
      { keys: 'L', action: 'Tambah garis pembagi' },
    ],
    videoScenes: [
      {
        id: 'c1-s1',
        durationSec: 5,
        title: '1. Aturan Warna 60-30-10',
        caption: 'Jangan campur 6 warna mencolok sekaligus. Gunakan latar netral 60%, warna tema 30%, aksen 10%.',
        highlightBadge: 'Harmoni Warna',
        visualType: 'canva-color',
      },
      {
        id: 'c1-s2',
        durationSec: 4,
        title: '2. Pasangan Font Kontras',
        caption: 'Gabungkan judul Serif tegas (seperti Playfair/Fraunces) dengan isi Sans-Serif bersih.',
        highlightBadge: 'Font Pairing',
        visualType: 'canva-layer',
      },
    ],
    labConfig: {
      kind: 'design',
      instruction:
        'Poster promo ini warnanya saling bertabrakan dan tulisannya sulit dibaca! Aktifkan 3 perbaikan komposisi desain di kanan.',
      hint: 'Aktifkan Judul Jelas, Kontras 60-30-10, dan Ruang Napas.',
      designGoal: 'contrast',
    },
    questions: [
      {
        id: 'c1-q1',
        prompt: 'Shortcut satu huruf di Canva untuk langsung memunculkan kotak teks baru adalah...',
        options: ['Huruf T', 'Huruf X', 'Huruf P'],
        correctIndex: 0,
        explanation: 'Menekan huruf T di kanvas Canva langsung menambahkan kotak teks, R untuk Rectangle, dan C untuk Circle.',
      },
    ],
  },
  {
    id: 'canva-2',
    track: 'ppt',
    order: 5,
    title: 'Layering, Position & Bingkai Foto (Frames)',
    shortTitle: 'Layer & Frames',
    durationLabel: '7 mnt',
    xpReward: 85,
    requires: 'canva-1',
    unlocksFeature: 'Membuka Modul Brand Kit & Ekspor Cetak',
    summary:
      'Atur elemen depan-belakang tanpa bingung lewat panel Position > Layers, dan masukkan foto ke dalam bentuk Frame unik atau huruf secara instan.',
    proTip:
      'Tahan tombol Alt sambil menggeser elemen di Canva untuk menduplikat sekaligus menjaga posisi tetap rapi!',
    youtubeQuery: 'tutorial layer position dan frame canva mudah',
    shortcuts: [
      { keys: 'Ctrl + ]', action: 'Majukan layer ke depan' },
      { keys: 'Ctrl + [', action: 'Mundurkan layer ke belakang' },
      { keys: 'Alt + Drag', action: 'Duplikat cepat objek' },
      { keys: 'Ctrl + Shift + L', action: 'Kunci/buka kunci posisi elemen' },
    ],
    videoScenes: [
      {
        id: 'c2-s1',
        durationSec: 5,
        title: '1. Mengelola Tumpukan via Panel Layers',
        caption: 'Klik Position > Layers untuk melihat urutan tumpukan elemen dan menyeret teks ke depan foto.',
        highlightBadge: 'Urutan Layer',
        visualType: 'canva-layer',
      },
      {
        id: 'c2-s2',
        durationSec: 4,
        title: '2. Drag Foto ke Dalam Frame',
        caption: 'Pilih Elements > Frames, lalu seret foto langsung ke dalamnya agar terpotong rapi.',
        highlightBadge: 'Crop Otomatis',
        visualType: 'canva-brand',
      },
    ],
    labConfig: {
      kind: 'design',
      instruction:
        'Rapikan poster acara dengan mengatur kesejajaran elemen, kontras teks di atas foto, dan hirarki judul.',
      hint: 'Aktifkan ketiga toggle komposisi.',
      designGoal: 'grid',
    },
    questions: [
      {
        id: 'c2-q1',
        prompt: 'Jika ada teks tertutup oleh foto latar belakang di Canva, fitur apa yang paling cepat memperbaiki urutannya?',
        options: [
          'Hapus fotonya lalu unggah ulang',
          'Buka Position > Layers lalu geser layer teks ke paling atas',
          'Zoom kanvas sampai 200%',
        ],
        correctIndex: 1,
        explanation: 'Panel Layers memungkinkan kamu mengatur urutan depan-belakang elemen secara presisi.',
      },
    ],
  },
  {
    id: 'canva-3',
    track: 'ppt',
    order: 6,
    title: 'Brand Kit Konsisten & Ekspor Kualitas Cetak',
    shortTitle: 'Brand Kit & Ekspor',
    durationLabel: '8 mnt',
    xpReward: 105,
    requires: 'canva-2',
    unlocksFeature: 'Gelar Master Desain Canva!',
    summary:
      'Bedakan kapan harus ekspor PNG (layar/sosmed), PDF Standard (kirim WA/email), dan PDF Print + CMYK + Crop Marks (percetakan banner/brosur agar tidak pecah).',
    proTip:
      'Untuk dicetak di percetakan, selalu pilih PDF Print dan aktifkan "Crop marks and bleed" supaya potongan kertas tidak meninggalkan garis putih.',
    youtubeQuery: 'cara export canva agar tidak pecah pdf print dan png',
    shortcuts: [
      { keys: 'Ctrl + Shift + G', action: 'Tampilkan garis bantu/Rulers' },
      { keys: 'Ctrl + /', action: 'Cari fitur cepat di Canva' },
    ],
    videoScenes: [
      {
        id: 'c3-s1',
        durationSec: 5,
        title: '1. Memilih Format Ekspor yang Tepat',
        caption: 'Sosmed pakai PNG resolusi tinggi. Cetak spanduk atau brosur pakai PDF Print agar teks tetap vektor tajam.',
        highlightBadge: 'Anti-Pecah',
        visualType: 'canva-brand',
      },
      {
        id: 'c3-s2',
        durationSec: 4,
        title: '2. Menjaga Identitas Brand',
        caption: 'Simpan 3 kode warna Hex utama dan pasangan fontmu agar setiap konten terlihat satu keluarga.',
        highlightBadge: 'Brand Konsisten',
        visualType: 'canva-color',
      },
    ],
    labConfig: {
      kind: 'design',
      instruction:
        'Selesaikan kartu Brand Kit ini agar siap diekspor dengan kontras, grid, dan hirarki tipografi yang tepat.',
      hint: 'Aktifkan seluruh perbaikan kartu.',
      designGoal: 'hierarchy',
    },
    questions: [
      {
        id: 'c3-q1',
        prompt: 'Format ekspor terbaik di Canva saat ingin mencetak brosur atau poster di percetakan profesional adalah...',
        options: ['JPG ukuran kecil', 'PDF Print', 'GIF animasi'],
        correctIndex: 1,
        explanation: 'PDF Print menjaga teks dan garis tetap tajam (vektor) serta mendukung profil warna cetak.',
      },
    ],
  },
]

type QuizSeed = readonly [
  prompt: string,
  options: readonly [string, string, string],
  correctIndex: number,
  explanation: string,
]

const quizBanks: Record<string, readonly QuizSeed[]> = {
  'word-1': [
    ['Apa fungsi utama Microsoft Word?', ['Mengolah kata dan membuat dokumen', 'Menghitung data angka', 'Membuat video'], 0, 'Word digunakan untuk menulis dan mengolah dokumen.'],
    ['Bagian berkedip pada halaman dokumen menunjukkan...', ['Tempat teks berikutnya muncul', 'Dokumen sudah dicetak', 'Ukuran kertas'], 0, 'Kursor menunjukkan posisi pengetikan.'],
    ['Perintah untuk menyimpan dokumen dengan cepat adalah...', ['Ctrl + S', 'Ctrl + P', 'Ctrl + X'], 0, 'Ctrl + S menyimpan perubahan dokumen.'],
    ['Apa yang dilakukan Ctrl + N?', ['Membuat dokumen baru', 'Menutup aplikasi', 'Mencetak halaman'], 0, 'Ctrl + N membuka dokumen baru.'],
    ['Ribbon pada Word berisi...', ['Tab dan alat untuk mengolah dokumen', 'Daftar file yang dihapus', 'Hanya nama pengguna'], 0, 'Ribbon menyediakan perintah seperti Home, Insert, dan Layout.'],
    ['Untuk memulai paragraf baru, biasanya tekan...', ['Enter', 'Esc', 'Caps Lock'], 0, 'Enter mengakhiri paragraf dan memulai paragraf berikutnya.'],
    ['Mengapa dokumen perlu diberi nama yang jelas?', ['Agar mudah ditemukan kembali', 'Agar otomatis terkirim', 'Agar ukuran huruf berubah'], 0, 'Nama file deskriptif membantu menemukan dokumen.'],
    ['Perintah Ctrl + Z digunakan untuk...', ['Membatalkan tindakan terakhir', 'Menyimpan dokumen', 'Membuat tabel'], 0, 'Ctrl + Z adalah Undo.'],
    ['Saat pertama membuka Word, cara memulai dokumen kosong adalah...', ['Pilih Blank document', 'Pilih Print', 'Pilih Close'], 0, 'Blank document membuat halaman kosong baru.'],
    ['Apa yang sebaiknya dilakukan setelah selesai mengetik?', ['Simpan dokumen', 'Hapus nama file', 'Matikan layar tanpa menyimpan'], 0, 'Simpan agar pekerjaan tidak hilang.'],
  ],
  'word-2': [
    ['Apa yang dilakukan sebelum memformat satu kata?', ['Pilih teksnya', 'Tutup dokumen', 'Ubah orientasi halaman'], 0, 'Pilih teks agar format diterapkan pada bagian yang tepat.'],
    ['Shortcut untuk menebalkan teks adalah...', ['Ctrl + B', 'Ctrl + I', 'Ctrl + P'], 0, 'Ctrl + B mengaktifkan format tebal.'],
    ['Shortcut untuk membuat teks miring adalah...', ['Ctrl + I', 'Ctrl + S', 'Ctrl + N'], 0, 'Ctrl + I mengaktifkan format miring.'],
    ['Fitur untuk menambahkan garis bawah pada teks adalah...', ['Underline', 'Sort', 'Page Color'], 0, 'Underline memberi garis bawah pada teks terpilih.'],
    ['Apa yang diatur oleh perataan paragraf?', ['Posisi teks terhadap margin', 'Nama file', 'Bahasa keyboard'], 0, 'Alignment mengatur posisi paragraf, misalnya rata kiri atau tengah.'],
    ['Ukuran huruf yang lebih besar paling tepat dipakai untuk...', ['Judul', 'Semua catatan kaki', 'Nama folder'], 0, 'Ukuran yang lebih besar membantu membedakan judul dari isi.'],
    ['Fungsi Ctrl + L adalah...', ['Meratakan paragraf ke kiri', 'Membuat huruf miring', 'Membuka file'], 0, 'Ctrl + L menerapkan rata kiri.'],
    ['Bagaimana membatalkan format yang baru diterapkan?', ['Gunakan Ctrl + Z', 'Tekan Ctrl + P', 'Tekan Tab dua kali'], 0, 'Undo membatalkan perubahan terakhir.'],
    ['Mengapa format dokumen sebaiknya konsisten?', ['Agar mudah dibaca', 'Agar semua kata kapital', 'Agar file tidak bisa dibuka'], 0, 'Konsistensi membuat dokumen lebih nyaman dibaca.'],
    ['Jika ingin mengubah ukuran satu bagian teks saja, kamu perlu...', ['Pilih bagian teks itu terlebih dahulu', 'Pilih seluruh folder', 'Mencetak dokumen'], 0, 'Teks yang dipilih menjadi target pemformatan.'],
  ],
  'word-3': [
    ['Daftar berpoin paling sesuai untuk...', ['Kumpulan item tanpa urutan langkah', 'Langkah yang harus berurutan', 'Nomor halaman'], 0, 'Bullet list menandai item yang tidak harus berurutan.'],
    ['Daftar bernomor cocok digunakan untuk...', ['Langkah-langkah berurutan', 'Daftar warna acak', 'Alamat file'], 0, 'Penomoran membantu menunjukkan urutan.'],
    ['Tabel menyusun informasi dalam...', ['Baris dan kolom', 'Slide dan animasi', 'Folder dan file'], 0, 'Tabel mengatur data ke dalam baris dan kolom.'],
    ['Untuk menambahkan gambar ke dokumen, gunakan tab...', ['Insert', 'Review', 'View'], 0, 'Insert berisi perintah menambahkan gambar dan tabel.'],
    ['Apa fungsi judul kolom dalam tabel?', ['Menjelaskan isi setiap kolom', 'Menghapus baris', 'Mengganti nama aplikasi'], 0, 'Judul membuat data dalam tabel mudah dipahami.'],
    ['Gambar yang baik dalam dokumen seharusnya...', ['Mendukung isi tulisan', 'Menutupi seluruh teks', 'Tidak terkait topik'], 0, 'Gambar relevan membantu menjelaskan informasi.'],
    ['Jika ingin menambah tiga item sederhana, fitur yang tepat adalah...', ['Daftar berpoin', 'Header', 'Page Number'], 0, 'Bullet list cocok untuk beberapa item.'],
    ['Perpotongan baris dan kolom pada tabel disebut...', ['Sel', 'Slide', 'Paragraf'], 0, 'Sel adalah bagian tabel pada perpotongan baris dan kolom.'],
    ['Apa yang harus diperiksa setelah menyisipkan gambar?', ['Apakah ukuran dan posisinya rapi', 'Apakah file berubah nama', 'Apakah keyboard terkunci'], 0, 'Periksa tata letak agar gambar tidak mengganggu isi.'],
    ['Cara paling jelas menyajikan data nama dan nilai adalah...', ['Tabel dengan judul kolom', 'Satu paragraf tanpa pemisah', 'Teks acak'], 0, 'Tabel membuat data mudah dibandingkan.'],
  ],
  'excel-1': [
    ['Kolom spreadsheet biasanya diberi tanda...', ['Huruf seperti A, B, C', 'Angka saja', 'Warna saja'], 0, 'Kolom menggunakan huruf.'],
    ['Baris spreadsheet biasanya diberi tanda...', ['Angka seperti 1, 2, 3', 'Huruf saja', 'Simbol mata uang'], 0, 'Baris menggunakan nomor.'],
    ['Alamat sel B3 berarti...', ['Kolom B, baris 3', 'Kolom 3, baris B', 'Baris B saja'], 0, 'Alamat sel menyebut kolom lalu baris.'],
    ['Sebuah sel adalah...', ['Perpotongan baris dan kolom', 'Satu file workbook', 'Nama lembar kerja'], 0, 'Sel berada di perpotongan baris dan kolom.'],
    ['Bagaimana memasukkan angka ke sel?', ['Pilih sel, ketik angka, lalu Enter', 'Klik judul file saja', 'Tekan Esc berulang'], 0, 'Pilih sel sebelum memasukkan data.'],
    ['Apa kegunaan judul kolom?', ['Menjelaskan jenis data dalam kolom', 'Menghapus data otomatis', 'Mengunci komputer'], 0, 'Header membantu mengenali data.'],
    ['File Excel yang dapat berisi beberapa lembar kerja disebut...', ['Workbook', 'Slide deck', 'Dokumen teks'], 0, 'Workbook dapat memuat satu atau lebih worksheet.'],
    ['Tombol yang biasanya berpindah ke sel di bawah setelah input adalah...', ['Enter', 'Esc', 'F1'], 0, 'Enter menyelesaikan input dan memindahkan fokus.'],
    ['Apa yang dilakukan Tab setelah mengisi sel?', ['Berpindah ke sel berikutnya', 'Menghapus worksheet', 'Mencetak workbook'], 0, 'Tab berpindah ke sel berikutnya.'],
    ['Shortcut untuk menyimpan workbook adalah...', ['Ctrl + S', 'Ctrl + B', 'Ctrl + Shift + N'], 0, 'Ctrl + S menyimpan perubahan.'],
  ],
  'excel-2': [
    ['Apa manfaat memberi judul pada setiap kolom?', ['Data lebih mudah dikenali', 'Rumus terhapus', 'Workbook terkunci'], 0, 'Judul menjelaskan isi kolom.'],
    ['Format yang sesuai untuk menampilkan harga adalah...', ['Mata uang Rupiah', 'Persentase', 'Tanggal'], 0, 'Harga umumnya ditampilkan dalam format mata uang.'],
    ['Format persen paling cocok untuk...', ['Nilai seperti 25%', 'Nama barang', 'Alamat sel'], 0, 'Persentase menampilkan nilai sebagai bagian per seratus.'],
    ['Mengubah format angka biasanya...', ['Mengubah tampilan nilainya', 'Menghapus nilai aslinya', 'Menghapus seluruh baris'], 0, 'Format mengubah cara nilai ditampilkan.'],
    ['Jika judul kolom terpotong, apa yang bisa dilakukan?', ['Lebarkan kolom', 'Hapus worksheet', 'Ubah semua angka jadi teks'], 0, 'Lebar kolom bisa disesuaikan agar isi terbaca.'],
    ['Tanggal sebaiknya ditampilkan dengan...', ['Format tanggal', 'Format mata uang', 'Format gambar'], 0, 'Format tanggal membuat tanggal mudah dikenali.'],
    ['Kenapa tabel sebaiknya memiliki header?', ['Agar tiap kolom memiliki keterangan', 'Agar sel tidak bisa diedit', 'Supaya semua nilai sama'], 0, 'Header membantu menjelaskan isi kolom.'],
    ['Format angka mata uang seharusnya diterapkan pada...', ['Kolom harga atau biaya', 'Kolom nama orang', 'Kolom catatan bebas'], 0, 'Kolom nilai uang sebaiknya memakai format mata uang.'],
    ['Apa dampak lebar kolom yang terlalu sempit?', ['Isi data sulit dibaca', 'Rumus menjadi benar otomatis', 'File langsung tersimpan'], 0, 'Kolom sempit dapat memotong tampilan isi.'],
    ['Sebelum mengurutkan tabel, pastikan...', ['Data dan header tersusun dengan benar', 'Semua sel kosong', 'Workbook ditutup'], 0, 'Tabel yang rapi membantu pengurutan tetap sesuai kolom.'],
  ],
  'excel-3': [
    ['Tanda awal yang digunakan untuk menulis rumus Excel adalah...', ['=', '+', '#'], 0, 'Rumus Excel diawali tanda sama dengan.'],
    ['Fungsi SUM digunakan untuk...', ['Menjumlahkan nilai', 'Mencari rata-rata', 'Mencari nilai terkecil'], 0, 'SUM menjumlahkan nilai dalam rentang.'],
    ['Fungsi AVERAGE digunakan untuk...', ['Menghitung rata-rata', 'Mengurutkan teks', 'Mencari nilai terbesar'], 0, 'AVERAGE menghitung nilai rata-rata.'],
    ['Fungsi MIN menghasilkan...', ['Nilai terkecil', 'Nilai terbesar', 'Jumlah seluruh nilai'], 0, 'MIN mencari nilai paling kecil.'],
    ['Fungsi MAX menghasilkan...', ['Nilai terbesar', 'Nilai terkecil', 'Rata-rata'], 0, 'MAX mencari nilai paling besar.'],
    ['Apa arti rentang B2:B4?', ['Sel dari B2 sampai B4', 'Kolom B dan baris 24', 'Hanya sel B2'], 0, 'Titik dua menandakan rentang berurutan.'],
    ['Rumus untuk menjumlahkan B2 sampai B4 adalah...', ['=SUM(B2:B4)', '=MIN(B2:B4)', '=TEXT(B2:B4)'], 0, 'SUM adalah fungsi untuk menjumlahkan rentang.'],
    ['Jika nilai B2:B4 adalah 2, 4, 6, hasil AVERAGE adalah...', ['4', '12', '2'], 0, 'Rata-rata 2, 4, dan 6 adalah 4.'],
    ['Jika nilai B2:B4 adalah 3, 8, 5, hasil MIN adalah...', ['3', '8', '16'], 0, 'MIN memilih nilai terkecil yaitu 3.'],
    ['Jika nilai B2:B4 adalah 3, 8, 5, hasil MAX adalah...', ['8', '3', '5'], 0, 'MAX memilih nilai terbesar yaitu 8.'],
  ],
  'ppt-1': [
    ['Presentasi tersusun dari...', ['Slide', 'Sel dan kolom', 'Baris tabel saja'], 0, 'Slide adalah halaman penyusun presentasi.'],
    ['Perintah untuk menambahkan slide baru adalah...', ['Ctrl + M', 'Ctrl + S', 'Ctrl + Z'], 0, 'Ctrl + M menambahkan slide baru.'],
    ['Shortcut untuk menyimpan presentasi adalah...', ['Ctrl + S', 'Ctrl + I', 'Ctrl + L'], 0, 'Ctrl + S menyimpan presentasi.'],
    ['Panel di sisi kiri biasanya menampilkan...', ['Urutan slide', 'Daftar rumus', 'Catatan kaki dokumen'], 0, 'Panel thumbnail menampilkan susunan slide.'],
    ['Judul slide sebaiknya...', ['Menggambarkan topik slide', 'Berisi semua isi presentasi', 'Dikosongkan selalu'], 0, 'Judul membantu audiens memahami topik.'],
    ['Untuk memulai presentasi dari awal, tekan...', ['F5', 'F2', 'Esc'], 0, 'F5 memulai slideshow dari awal.'],
    ['Kenapa file presentasi perlu disimpan dengan nama jelas?', ['Agar mudah ditemukan kembali', 'Agar slide otomatis bertambah', 'Agar warna berubah'], 0, 'Nama yang jelas memudahkan pencarian file.'],
    ['Area utama di tengah aplikasi digunakan untuk...', ['Mengedit slide aktif', 'Mengatur email', 'Mencari file yang dihapus'], 0, 'Area utama adalah kanvas slide aktif.'],
    ['Apa yang sebaiknya dilakukan sebelum menutup aplikasi?', ['Simpan perubahan', 'Hapus semua slide', 'Ubah nama pengguna'], 0, 'Menyimpan mencegah kehilangan perubahan.'],
    ['Shortcut untuk memulai slideshow dari slide aktif adalah...', ['Shift + F5', 'Ctrl + N', 'Alt + F4'], 0, 'Shift + F5 memulai dari slide yang sedang dipilih.'],
  ],
  'ppt-2': [
    ['Gambar dalam slide sebaiknya...', ['Mendukung pesan slide', 'Menutupi judul', 'Dipilih tanpa kaitan topik'], 0, 'Gambar yang relevan memperjelas pesan.'],
    ['Kotak teks digunakan untuk...', ['Menambahkan tulisan', 'Menghitung angka', 'Mengubah nama file'], 0, 'Kotak teks menambahkan tulisan di slide.'],
    ['Tata letak slide membantu...', ['Menata posisi teks dan gambar', 'Menyimpan file otomatis', 'Menghapus tema'], 0, 'Layout mengatur susunan placeholder.'],
    ['Satu slide sebaiknya fokus pada...', ['Satu gagasan utama', 'Semua detail laporan', 'Banyak topik tanpa urutan'], 0, 'Satu pesan utama membantu audiens mengikuti presentasi.'],
    ['Teks kecil dan terlalu banyak akan membuat slide...', ['Sulit dibaca', 'Lebih mudah diingat', 'Otomatis lebih menarik'], 0, 'Teks terlalu kecil menyulitkan audiens.'],
    ['Kontras yang cukup antara teks dan latar membuat...', ['Tulisan lebih mudah dibaca', 'File lebih ringan', 'Slide terkunci'], 0, 'Kontras membantu keterbacaan.'],
    ['Untuk merapikan elemen, sebaiknya...', ['Sejajarkan posisinya', 'Letakkan semuanya bertumpuk', 'Gunakan ukuran acak'], 0, 'Alignment membuat tata letak terasa rapi.'],
    ['Ruang kosong di slide dapat membantu...', ['Memberi fokus pada pesan', 'Membuat file rusak', 'Menyembunyikan semua isi'], 0, 'Whitespace memberi ruang visual.'],
    ['Gambar yang buram sebaiknya...', ['Diganti dengan gambar yang lebih jelas', 'Diperbesar terus', 'Ditutupi teks kecil'], 0, 'Gambar jelas menjaga kualitas presentasi.'],
    ['Sebelum presentasi, periksa...', ['Teks tidak menutupi gambar', 'Semua warna harus sama', 'Semua slide harus kosong'], 0, 'Periksa keterbacaan dan tumpang tindih.'],
  ],
  'ppt-3': [
    ['Apa manfaat tema presentasi?', ['Menjaga tampilan slide konsisten', 'Menghapus isi slide', 'Membuat rumus otomatis'], 0, 'Tema menyatukan warna dan tipografi.'],
    ['Warna teks dan latar sebaiknya...', ['Memiliki kontras yang cukup', 'Selalu sama persis', 'Sulit dibedakan'], 0, 'Kontras membantu teks dibaca.'],
    ['Mengapa jenis font sebaiknya dibatasi?', ['Agar tampilan tetap konsisten', 'Agar file tidak bisa dibuka', 'Supaya semua judul hilang'], 0, 'Sedikit font menjaga konsistensi.'],
    ['Palet warna yang baik biasanya...', ['Terbatas dan serasi', 'Memakai semua warna sekaligus', 'Tidak memiliki warna latar'], 0, 'Palet terbatas menjaga harmoni visual.'],
    ['Font isi presentasi sebaiknya...', ['Mudah dibaca dari jarak jauh', 'Sangat dekoratif dan kecil', 'Berbeda di tiap kata'], 0, 'Keterbacaan penting untuk audiens.'],
    ['Jika latar gelap, teks yang tepat umumnya...', ['Cukup terang dan kontras', 'Sama gelap dengan latar', 'Transparan'], 0, 'Perbedaan terang-gelap meningkatkan keterbacaan.'],
    ['Apa yang membuat slide terasa satu kesatuan?', ['Warna dan font konsisten', 'Tema berbeda setiap slide', 'Tata letak acak'], 0, 'Elemen visual konsisten mengikat presentasi.'],
    ['Warna aksen sebaiknya digunakan untuk...', ['Menonjolkan bagian penting', 'Mewarnai setiap huruf berbeda', 'Mengganti isi teks'], 0, 'Aksen mengarahkan perhatian ke hal penting.'],
    ['Sebelum memilih tema, pikirkan...', ['Topik dan audiens presentasi', 'Nama komputer', 'Kecepatan mengetik'], 0, 'Tema harus mendukung tujuan dan audiens.'],
    ['Apa yang perlu dilakukan setelah menerapkan tema?', ['Periksa keterbacaan setiap slide', 'Hapus semua judul', 'Matikan presentasi tanpa simpan'], 0, 'Pastikan tema tidak mengurangi keterbacaan.'],
  ],
}

function createQuizQuestions(moduleId: string, seeds: readonly QuizSeed[]): QuizQuestion[] {
  return seeds.map(([prompt, options, correctIndex, explanation], index) => ({
    id: `${moduleId}-bank-${index + 1}`,
    prompt,
    options: [...options],
    correctIndex,
    explanation,
  }))
}

export const MODULES: ModuleItem[] = MODULE_DEFINITIONS.map((module) => {
  const bank = quizBanks[module.id]
  return bank ? { ...module, questions: createQuizQuestions(module.id, bank) } : module
})

export interface LevelThreshold {
  level: number
  title: string
  minXp: number
}

export const LEVELS: LevelThreshold[] = [
  { level: 1, title: 'Perintis Kertas', minXp: 0 },
  { level: 2, title: 'Penata Rapi', minXp: 120 },
  { level: 3, title: 'Pengolah Angka', minXp: 280 },
  { level: 4, title: 'Perangkai Visual', minXp: 480 },
  { level: 5, title: 'Jawara LokaKarya', minXp: 720 },
]

export function getLevelFromXp(xp: number): {
  current: LevelThreshold
  next: LevelThreshold | null
  progressPct: number
} {
  let current = LEVELS[0]
  let next: LevelThreshold | null = LEVELS[1]

  for (let i = 0; i < LEVELS.length; i++) {
    if (xp >= LEVELS[i].minXp) {
      current = LEVELS[i]
      next = LEVELS[i + 1] ?? null
    }
  }

  if (!next) {
    return { current, next: null, progressPct: 100 }
  }

  const span = next.minXp - current.minXp
  const earned = xp - current.minXp
  const progressPct = Math.min(100, Math.max(0, Math.round((earned / span) * 100)))
  return { current, next, progressPct }
}
