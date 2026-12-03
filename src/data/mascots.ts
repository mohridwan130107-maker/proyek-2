export type MascotId = 'pena' | 'klipi' | 'selly' | 'kanva' | 'bara'
export type MascotMood = 'idle' | 'happy' | 'cheering' | 'thinking'

export interface MascotInfo {
  id: MascotId
  name: string
  title: string
  requiredLevel: number
  unlockHint: string
  tagline: string
  accentBg: string
  accentBorder: string
  badgeColor: string
}

export const MASCOTS: MascotInfo[] = [
  {
    id: 'pena',
    name: 'Cimol Mungil',
    title: 'Maskot Api Bulat',
    requiredLevel: 1,
    unlockHint: 'Terbuka sejak awal perjalanan',
    tagline: 'Teman baru yang menyemangati setiap langkah belajar.',
    accentBg: 'bg-sky-50',
    accentBorder: 'border-sky-300',
    badgeColor: 'bg-sky-600',
  },
  {
    id: 'klipi',
    name: 'Cimol Penulis',
    title: 'Ahli Dokumen',
    requiredLevel: 2,
    unlockHint: 'Capai Level 2 (120 XP)',
    tagline: 'Teman setia untuk merapikan dokumen dan menulis dengan percaya diri.',
    accentBg: 'bg-emerald-50',
    accentBorder: 'border-emerald-300',
    badgeColor: 'bg-emerald-600',
  },
  {
    id: 'selly',
    name: 'Cimol Penghitung',
    title: 'Ahli Angka',
    requiredLevel: 3,
    unlockHint: 'Capai Level 3 (280 XP)',
    tagline: 'Membantu mengubah rumus Excel dan data menjadi hasil yang mudah dipahami.',
    accentBg: 'bg-amber-50',
    accentBorder: 'border-amber-300',
    badgeColor: 'bg-amber-600',
  },
  {
    id: 'kanva',
    name: 'Cimol Perancang',
    title: 'Ahli Presentasi',
    requiredLevel: 4,
    unlockHint: 'Capai Level 4 (480 XP)',
    tagline: 'Membantu menyusun warna, tata letak, dan desain yang harmonis.',
    accentBg: 'bg-orange-50',
    accentBorder: 'border-orange-300',
    badgeColor: 'bg-orange-600',
  },
  {
    id: 'bara',
    name: 'Cimol Wisudawan',
    title: 'Maskot Proyek Akhir',
    requiredLevel: 5,
    unlockHint: 'Capai Level 5 (720 XP)',
    tagline: 'Simbol penguasaan penuh Office & Desain. Apimu tak pernah padam!',
    accentBg: 'bg-rose-50',
    accentBorder: 'border-rose-300',
    badgeColor: 'bg-rose-600',
  },
]
