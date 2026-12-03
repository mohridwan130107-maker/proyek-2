import React, { useMemo, useState } from 'react'
import { Award, Check, Copy, Keyboard, Lock, Palette, Printer, Table2 } from 'lucide-react'
import { MascotAvatar } from './MascotAvatar'
import type { MascotId } from '../data/mascots'

export type FeatureKey = 'shortcuts' | 'excel-sandbox' | 'palette-studio' | 'certificate'

interface BonusFeaturesProps {
  activeFeature: FeatureKey
  onSelectFeature: (f: FeatureKey) => void
  isFeatureUnlocked: (f: FeatureKey) => boolean
  learnerName: string
  xp: number
  level: number
  completedCount: number
  equippedMascot: MascotId
}

const FEATURE_META: {
  key: FeatureKey
  title: string
  unlockCondition: string
  icon: React.FC<{ className?: string }>
}[] = [
  {
    key: 'shortcuts',
    title: 'Bank Shortcut',
    unlockCondition: 'Terbuka di Level 2 (120 XP) atau selesaikan 2 modul',
    icon: Keyboard,
  },
  {
    key: 'excel-sandbox',
    title: 'Lab Rumus Bebas',
    unlockCondition: 'Terbuka di Level 3 (280 XP) atau kuasai Logika IF Excel',
    icon: Table2,
  },
  {
    key: 'palette-studio',
    title: 'Palet & Font Studio',
    unlockCondition: 'Terbuka di Level 4 (480 XP) atau kuasai Warna Canva',
    icon: Palette,
  },
  {
    key: 'certificate',
    title: 'Sertifikat Jawara',
    unlockCondition: 'Terbuka di Level 5 (720 XP) atau selesaikan 8 modul',
    icon: Award,
  },
]

const ALL_SHORTCUTS = [
  { app: 'Word', keys: 'Ctrl + Enter', desc: 'Pindah ke halaman baru secara rapi (Page Break)' },
  { app: 'Word', keys: 'Ctrl + Shift + C / V', desc: 'Salin & tempel gaya format teks' },
  { app: 'Word', keys: 'F9', desc: 'Perbarui Daftar Isi otomatis' },
  { app: 'Excel', keys: 'Alt + =', desc: 'AutoSum otomatis di bawah kolom angka' },
  { app: 'Excel', keys: 'Ctrl + T', desc: 'Ubah data menjadi Excel Table dinamis' },
  { app: 'Excel', keys: 'F4', desc: 'Kunci alamat sel ($B$2) untuk VLOOKUP/IF' },
  { app: 'PowerPoint', keys: 'Ctrl + D', desc: 'Duplikat objek atau slide dengan cepat' },
  { app: 'PowerPoint', keys: 'Shift + F5', desc: 'Mulai presentasi dari slide yang sedang dibuka' },
  { app: 'Canva', keys: 'T / R / C', desc: 'Tambah Teks, Kotak (Rectangle), atau Lingkaran' },
  { app: 'Canva', keys: 'Ctrl + ] / [', desc: 'Majukan atau mundurkan posisi layer objek' },
]

const PALETTES = [
  {
    name: 'Kertas Hangat & Tinta',
    vibe: 'Presentasi Bisnis & Laporan Modern',
    colors: ['#FBF8F1', '#1F2421', '#EA580C'],
    fonts: 'Fraunces (Judul) + Plus Jakarta Sans (Isi)',
  },
  {
    name: 'Hutan Zamrud',
    vibe: 'Keuangan, Edukasi & Sustainability',
    colors: ['#F2F7F4', '#14532D', '#F59E0B'],
    fonts: 'Merriweather + Inter',
  },
  {
    name: 'Studio Kreatif Berry',
    vibe: 'Poster Canva, Acara Komunitas & Sosmed',
    colors: ['#FFF5F7', '#7E22CE', '#FB7185'],
    fonts: 'Outfit Bold + DM Sans',
  },
]

export const BonusFeatures: React.FC<BonusFeaturesProps> = ({
  activeFeature,
  onSelectFeature,
  isFeatureUnlocked,
  learnerName,
  xp,
  level,
  completedCount,
  equippedMascot,
}) => {
  const [shakingKey, setShakingKey] = useState<FeatureKey | null>(null)
  const [appFilter, setAppFilter] = useState<string>('Semua')
  const [copiedHex, setCopiedHex] = useState<string | null>(null)

  // Free Excel sandbox state
  const [nums, setNums] = useState<[number, number, number]>([150000, 275000, 95000])
  const [sandboxFormula, setSandboxFormula] = useState('=SUM(B2:B4)')

  const sandboxResult = useMemo(() => {
    const clean = sandboxFormula.trim().toUpperCase().replace(/\s+/g, '').replace(/;/g, ',')
    const sum = nums.reduce((a, b) => a + b, 0)
    if (clean === '=SUM(B2:B4)') return `Rp ${sum.toLocaleString('id-ID')}`
    if (clean === '=AVERAGE(B2:B4)') return `Rp ${Math.round(sum / 3).toLocaleString('id-ID')}`
    if (clean === '=MAX(B2:B4)') return `Rp ${Math.max(...nums).toLocaleString('id-ID')}`
    if (clean === '=MIN(B2:B4)') return `Rp ${Math.min(...nums).toLocaleString('id-ID')}`
    if (clean === '=COUNT(B2:B4)') return '3 sel angka'
    if (clean.startsWith('=IF(B2>=')) {
      const m = clean.match(/^=IF\(B2>=(\d+),"([^"]+)","([^"]+)"\)$/)
      if (m) {
        return nums[0] >= Number(m[1]) ? m[2] : m[3]
      }
    }
    return 'Coba: =SUM(B2:B4), =AVERAGE(B2:B4), =MAX(B2:B4), =MIN(B2:B4), =IF(B2>=100000,"Tinggi","Rendah")'
  }, [nums, sandboxFormula])

  const unlocked = isFeatureUnlocked(activeFeature)
  const meta = FEATURE_META.find((f) => f.key === activeFeature)!

  const handleCopy = (txt: string) => {
    navigator.clipboard?.writeText(txt)
    setCopiedHex(txt)
    window.setTimeout(() => setCopiedHex(null), 1400)
  }

  return (
    <div className="space-y-6 animate-pop-in">
      {/* Feature Selector Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {FEATURE_META.map((item) => {
          const isOpen = isFeatureUnlocked(item.key)
          const isSelected = activeFeature === item.key
          const Icon = item.icon
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                onSelectFeature(item.key)
                if (!isOpen) {
                  setShakingKey(item.key)
                  window.setTimeout(() => setShakingKey(null), 500)
                }
              }}
              className={`text-left rounded-2xl p-4 border-2 transition cursor-pointer ${
                isSelected
                  ? 'bg-white border-[#1F2421] shadow-[0_4px_0_#1F2421]'
                  : isOpen
                    ? 'bg-white border-[#E5DEC9] hover:border-[#C7BDA4]'
                    : 'bg-[#F3EDE0]/80 border-[#E5DEC9] opacity-85'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                    isOpen ? 'bg-amber-100 text-amber-800' : 'bg-[#E5DEC9] text-[#5E6661]'
                  } ${shakingKey === item.key ? 'animate-shake-lock' : ''}`}
                >
                  {isOpen ? <Icon className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                </div>
                <span
                  className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                    isOpen
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-[#E5DEC9] text-[#5E6661]'
                  }`}
                >
                  {isOpen ? 'TERBUKA' : 'TERKUNCI'}
                </span>
              </div>
              <div className="font-bold text-sm text-[#1F2421]">{item.title}</div>
              <div className="text-[11px] text-[#5E6661] mt-0.5 leading-snug">
                {item.unlockCondition}
              </div>
            </button>
          )
        })}
      </div>

      {/* Main Feature Panel */}
      {!unlocked ? (
        <div className="card-tactile rounded-3xl p-8 text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-[#F3EDE0] border-2 border-[#E5DEC9] flex items-center justify-center mx-auto animate-shake-lock">
            <Lock className="w-7 h-7 text-[#5E6661]" />
          </div>
          <h3 className="font-display text-2xl font-bold text-[#1F2421]">
            Fitur "{meta.title}" Masih Terkunci
          </h3>
          <p className="text-sm text-[#5E6661] max-w-md mx-auto">
            Untuk menjaga belajarmu terarah, fitur ini baru terbuka setelah kamu menguasai materi
            prasyaratnya: <b className="text-[#1F2421]">{meta.unlockCondition}</b>.
          </p>
        </div>
      ) : (
        <div className="card-tactile rounded-3xl p-5 sm:p-6">
          {activeFeature === 'shortcuts' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-bold">Bank Shortcut Produktif</h3>
                  <p className="text-xs text-[#5E6661]">
                    Hafalkan kombinasi tombol ini agar kerjamu bebas klik kanan berulang.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['Semua', 'Word', 'Excel', 'PowerPoint', 'Canva'].map((app) => (
                    <button
                      key={app}
                      type="button"
                      onClick={() => setAppFilter(app)}
                      className={`px-3 py-1 rounded-full text-xs font-bold border cursor-pointer ${
                        appFilter === app
                          ? 'bg-[#1F2421] text-white border-[#1F2421]'
                          : 'bg-[#FBF8F1] text-[#5E6661] border-[#E5DEC9]'
                      }`}
                    >
                      {app}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {ALL_SHORTCUTS.filter((s) => appFilter === 'Semua' || s.app === appFilter).map(
                  (s) => (
                    <div
                      key={`${s.app}-${s.keys}`}
                      className="rounded-xl border border-[#E5DEC9] bg-[#FBF8F1] p-3.5 flex items-center justify-between gap-3"
                    >
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700">
                          {s.app}
                        </span>
                        <p className="text-xs font-semibold text-[#1F2421] mt-0.5">{s.desc}</p>
                      </div>
                      <kbd className="shrink-0 font-mono-code text-xs font-bold px-2.5 py-1.5 rounded-lg bg-white border-2 border-[#D6CDB8] shadow-[0_2px_0_#D6CDB8]">
                        {s.keys}
                      </kbd>
                    </div>
                  )
                )}
              </div>
            </div>
          )}

          {activeFeature === 'excel-sandbox' && (
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-xl font-bold">Lab Rumus Excel Bebas</h3>
                <p className="text-xs text-[#5E6661]">
                  Ubah angka di kolom B lalu coba rumus <code className="font-mono-code">=SUM(B2:B4)</code>,{' '}
                  <code className="font-mono-code">=AVERAGE(B2:B4)</code>, <code className="font-mono-code">=MAX(B2:B4)</code>, atau{' '}
                  <code className="font-mono-code">=IF(B2&gt;=100000,"Tinggi","Rendah")</code>.
                </p>
              </div>

              <div className="flex items-center gap-2 bg-[#F3EDE0] p-2.5 rounded-xl border border-[#E5DEC9]">
                <span className="font-mono-code text-xs font-extrabold text-emerald-700 bg-emerald-100 px-2 py-1 rounded">
                  fx
                </span>
                <input
                  type="text"
                  value={sandboxFormula}
                  onChange={(e) => setSandboxFormula(e.target.value)}
                  className="flex-1 bg-white rounded-lg border border-[#D6CDB8] px-3 py-1.5 text-sm font-mono-code"
                />
              </div>

              <div className="grid sm:grid-cols-3 gap-3">
                {nums.map((val, idx) => (
                  <label
                    key={idx}
                    className="rounded-xl border border-[#E5DEC9] bg-[#FBF8F1] p-3 text-xs font-bold block"
                  >
                    Sel B{idx + 2}
                    <input
                      type="number"
                      value={val}
                      onChange={(e) => {
                        const copy = [...nums] as [number, number, number]
                        copy[idx] = Number(e.target.value) || 0
                        setNums(copy)
                      }}
                      className="mt-1.5 w-full rounded-lg border border-[#D6CDB8] bg-white px-2.5 py-1.5 font-mono-code text-sm"
                    />
                  </label>
                ))}
              </div>

              <div className="rounded-xl bg-emerald-50 border-2 border-emerald-300 p-4 flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                  Hasil Evaluasi Langsung
                </span>
                <span className="font-mono-code text-base font-extrabold text-emerald-900">
                  {sandboxResult}
                </span>
              </div>
            </div>
          )}

          {activeFeature === 'palette-studio' && (
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-xl font-bold">Palet Warna 60-30-10 & Font Pairing</h3>
                <p className="text-xs text-[#5E6661]">
                  Klik kode warna untuk langsung menyalin Hex ke PowerPoint atau Canva milikmu.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                {PALETTES.map((p) => (
                  <div
                    key={p.name}
                    className="rounded-2xl border-2 border-[#E5DEC9] bg-[#FBF8F1] p-4 space-y-3"
                  >
                    <div>
                      <div className="font-bold text-sm">{p.name}</div>
                      <div className="text-[11px] text-[#5E6661]">{p.vibe}</div>
                    </div>
                    <div className="flex gap-2">
                      {p.colors.map((hex, i) => (
                        <button
                          key={hex}
                          type="button"
                          onClick={() => handleCopy(hex)}
                          className="flex-1 rounded-xl border border-black/15 p-2 text-center cursor-pointer transition hover:scale-[1.03]"
                          style={{ backgroundColor: hex }}
                        >
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-white/90 text-[10px] font-mono-code font-bold text-[#1F2421]">
                            {copiedHex === hex ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-2.5 h-2.5" />}
                            {i === 0 ? '60%' : i === 1 ? '30%' : '10%'}
                          </span>
                        </button>
                      ))}
                    </div>
                    <div className="text-[11px] font-semibold text-[#1F2421] bg-white rounded-lg px-2.5 py-1.5 border border-[#E5DEC9]">
                      Font: {p.fonts}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeFeature === 'certificate' && (
            <div className="space-y-4">
              <div className="rounded-3xl border-4 border-double border-amber-500 bg-[#FFFDF7] p-6 sm:p-8 text-center space-y-4">
                <div className="flex justify-center">
                  <MascotAvatar id={equippedMascot} size={86} mood="cheering" />
                </div>
                <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-amber-700">
                  Sertifikat Penguasaan Mandiri LokaKarya
                </div>
                <h3 className="font-display text-3xl font-bold text-[#1F2421]">{learnerName}</h3>
                <p className="text-sm text-[#5E6661] max-w-lg mx-auto">
                  Telah menyelesaikan <b>{completedCount} modul</b> praktik Word, Excel, PowerPoint,
                  dan Canva dengan total perolehan <b>{xp} XP (Level {level})</b>.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="btn-tactile px-5 py-2.5 rounded-xl bg-[#1F2421] text-white text-xs font-extrabold inline-flex items-center gap-2 cursor-pointer"
                    style={{ boxShadow: '0 4px 0 #000000' }}
                  >
                    <Printer className="w-4 h-4" />
                    Cetak / Simpan sebagai PDF
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
