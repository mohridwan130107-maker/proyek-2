import { Suspense, lazy, useCallback, useMemo, useState } from 'react'
import confetti from 'canvas-confetti'
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Compass,
  Flame,
  Layers,
  Lightbulb,
  Lock,
  LogOut,
  PlayCircle,
  RotateCcw,
  Sparkles,
  Trophy,
  Video,
} from 'lucide-react'
import type { FeatureKey } from './components/BonusFeatures'
import { MascotAvatar } from './components/MascotAvatar'
import { MODULES, TRACKS } from './data/curriculum'
import type { ModuleItem, TrackId } from './data/curriculum'
import { MASCOTS } from './data/mascots'
import { EMPTY_LESSON_MILESTONES, useProgress } from './hooks/useProgress'

type MainTab = 'home' | 'path' | 'features' | 'mascots'
type LessonTab = 'video' | 'notes' | 'practice'

const BonusFeatures = lazy(() =>
  import('./components/BonusFeatures').then((module) => ({ default: module.BonusFeatures }))
)
const InteractivePractice = lazy(() =>
  import('./components/InteractivePractice').then((module) => ({ default: module.InteractivePractice }))
)
const LessonVideoStudio = lazy(() =>
  import('./components/LessonVideoStudio').then((module) => ({ default: module.LessonVideoStudio }))
)
const MascotGallery = lazy(() =>
  import('./components/MascotGalleryModal').then((module) => ({ default: module.MascotGallery }))
)

interface AppProps {
  userId: string
  onSignOut: () => Promise<unknown>
}

export function App({ userId, onSignOut }: AppProps) {
  const {
    state,
    syncError,
    levelInfo,
    isModuleUnlocked,
    isFeatureUnlocked,
    completeModule,
    updateLessonProgress,
    equipMascot,
    setLearnerName,
    setCustomVideoUrl,
    resetProgress,
  } = useProgress(userId)

  const [mainTab, setMainTab] = useState<MainTab>('home')
  const [selectedTrack, setSelectedTrack] = useState<TrackId>('word')
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null)
  const [lessonTab, setLessonTab] = useState<LessonTab>('notes')
  const [activeFeature, setActiveFeature] = useState<FeatureKey>('shortcuts')
  const [lockedToast, setLockedToast] = useState<string | null>(null)
  const [shakingModuleId, setShakingModuleId] = useState<string | null>(null)
  const [editingName, setEditingName] = useState(false)
  const [nameDraft, setNameDraft] = useState(state.learnerName)
  const [celebration, setCelebration] = useState<{
    moduleTitle: string
    xpAdded: number
    leveledUp: boolean
    newLevel: number
    unlockedModuleTitle?: string
    unlockedMascotId?: (typeof MASCOTS)[number]['id']
  } | null>(null)

  const trackMeta = useMemo(
    () => TRACKS.find((t) => t.id === selectedTrack) ?? TRACKS[0],
    [selectedTrack]
  )

  const trackModules = useMemo(
    () =>
      MODULES.filter((m) => m.track === selectedTrack).sort((a, b) => a.order - b.order),
    [selectedTrack]
  )

  const activeModule = useMemo(
    () => MODULES.find((m) => m.id === activeModuleId) ?? null,
    [activeModuleId]
  )

  const activeModuleCompleted = activeModule
    ? state.completedModules.includes(activeModule.id)
    : false
  const activeLessonProgress = activeModule
    ? activeModuleCompleted
      ? {
          readingCompleted: true,
          videoCompleted: true,
          practiceCompleted: true,
          quizPassed: true,
        }
      : state.lessonProgress[activeModule.id] ?? EMPTY_LESSON_MILESTONES
    : EMPTY_LESSON_MILESTONES

  const equippedMascotInfo = useMemo(
    () => MASCOTS.find((m) => m.id === state.equippedMascot) ?? MASCOTS[0],
    [state.equippedMascot]
  )

  const flameLitToday = state.todayXp > 0
  const dailyPct = Math.min(100, Math.round((state.todayXp / state.dailyGoalXp) * 100))

  const handleOpenModule = (mod: ModuleItem) => {
    if (!isModuleUnlocked(mod.id)) {
      const reqMod = MODULES.find((m) => m.id === mod.requires)
      setShakingModuleId(mod.id)
      setLockedToast(
        `Terkunci! Kuasai dulu modul "${reqMod?.shortTitle ?? 'sebelumnya'}" untuk membuka "${mod.shortTitle}".`
      )
      window.setTimeout(() => setShakingModuleId(null), 500)
      window.setTimeout(() => setLockedToast(null), 3500)
      return
    }
    setLockedToast(null)
    setActiveModuleId(mod.id)
    if (state.completedModules.includes(mod.id)) {
      setLessonTab('practice')
      return
    }
    const progress = state.lessonProgress[mod.id] ?? EMPTY_LESSON_MILESTONES
    setLessonTab(
      !progress.readingCompleted
        ? 'notes'
        : !progress.videoCompleted
          ? 'video'
          : 'practice'
    )
  }

  const markVideoWatched = useCallback(() => {
    if (activeModule) {
      updateLessonProgress(activeModule.id, { videoCompleted: true })
    }
  }, [activeModule, updateLessonProgress])

  const markPracticeCompleted = useCallback(() => {
    if (activeModule) {
      updateLessonProgress(activeModule.id, { practiceCompleted: true })
    }
  }, [activeModule, updateLessonProgress])

  const markQuizPassed = useCallback(() => {
    if (activeModule) {
      updateLessonProgress(activeModule.id, { quizPassed: true })
    }
  }, [activeModule, updateLessonProgress])

  const handleMasteredModule = (mod: ModuleItem) => {
    const res = completeModule(mod.id)
    confetti({
      particleCount: 75,
      spread: 68,
      origin: { y: 0.65 },
      colors: ['#F59E0B', '#15803D', '#2563EB', '#EA580C'],
    })

    const nextInTrack = MODULES.find((m) => m.requires === mod.id)
    const newlyUnlockedMascot = res.leveledUp
      ? MASCOTS.find((m) => m.requiredLevel === res.newLevel)
      : undefined

    setCelebration({
      moduleTitle: mod.shortTitle,
      xpAdded: res.xpAdded,
      leveledUp: res.leveledUp,
      newLevel: res.newLevel,
      unlockedModuleTitle: nextInTrack?.shortTitle,
      unlockedMascotId: newlyUnlockedMascot?.id,
    })
  }

  return (
    <div className="min-h-screen flex flex-col text-[#1F2421]">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 bg-[#FBF8F1]/92 backdrop-blur-md border-b-2 border-[#E7DFD0]">
        <div className="max-w-6xl mx-auto w-full px-4 py-3 grid grid-cols-1 items-center gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-3 md:flex md:justify-between">
          {/* Brand */}
          <button
            type="button"
            onClick={() => {
              setActiveModuleId(null)
              setMainTab('path')
            }}
            className="order-1 flex min-w-0 items-center gap-2.5 text-left cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-2xl bg-[#1F2421] text-amber-300 flex items-center justify-center shadow-[0_3px_0_#000000] group-hover:rotate-[-4deg] transition">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display text-lg font-bold leading-none">LokaKarya</div>
              <div className="text-[11px] font-semibold text-[#5E6661] mt-0.5">
                Belajar Mandiri Office & Desain
              </div>
            </div>
          </button>

          {/* Main Tabs */}
          <nav aria-label="Navigasi utama" className="scrollbar-none order-3 col-span-1 flex w-full min-w-0 max-w-full flex-nowrap items-center justify-start gap-1.5 overflow-x-auto rounded-2xl border border-[#DFD6C2] bg-[#EFE8D8] p-1 sm:col-span-2 md:order-2 md:col-span-1 md:w-auto md:overflow-visible">
            {(
              [
                { id: 'home', label: 'Depan', shortLabel: 'Depan', icon: Sparkles },
                { id: 'path', label: 'Peta Belajar', shortLabel: 'Peta', icon: Compass },
                { id: 'features', label: 'Fitur Bertahap', shortLabel: 'Fitur', icon: Layers },
                { id: 'mascots', label: 'Maskot', shortLabel: 'Maskot', icon: Trophy },
              ] as const
            ).map((t) => {
              const Icon = t.icon
              const active = mainTab === t.id && !activeModule
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setActiveModuleId(null)
                    setMainTab(t.id)
                  }}
                  className={`shrink-0 px-2.5 py-1.5 text-[11px] sm:px-3.5 sm:text-xs rounded-xl font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition ${
                    active
                      ? 'bg-white text-[#1F2421] shadow-sm'
                      : 'text-[#5E6661] hover:text-[#1F2421]'
                  }`}
                >
                  <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  <span className="sm:hidden">{t.shortLabel}</span>
                  <span className="hidden sm:inline">{t.label}</span>
                </button>
              )
            })}
          </nav>

          {/* Status Pills: Flame Streak & Equipped Mascot + Level */}
          <div className="order-2 flex w-full items-center justify-between gap-1.5 sm:w-auto sm:justify-end sm:gap-2.5 md:order-3">
            {/* Streak Flame */}
            <div
              title={`Target harian: ${state.todayXp}/${state.dailyGoalXp} XP`}
              className={`rounded-2xl px-3 py-1.5 border-2 flex items-center gap-2 transition ${
                flameLitToday
                  ? 'bg-orange-50 border-orange-300 text-orange-800'
                  : 'bg-white border-[#E5DEC9] text-[#5E6661]'
              }`}
            >
              <Flame
                className={`w-5 h-5 ${
                  flameLitToday ? 'text-orange-500 fill-orange-400 animate-flame' : 'text-slate-400'
                }`}
              />
              <div className="leading-tight">
                <div className="text-xs font-extrabold">{state.streak} Hari Api</div>
                <div className="hidden text-[10px] font-semibold opacity-80 sm:block">
                  Hari ini {state.todayXp}/{state.dailyGoalXp} XP
                </div>
              </div>
            </div>

            {/* Level + Mascot Quick Badge */}
            <button
              type="button"
              onClick={() => {
                setActiveModuleId(null)
                setMainTab('mascots')
              }}
              className="rounded-2xl pl-1.5 pr-3 py-1 bg-white border-2 border-[#E5DEC9] hover:border-[#1F2421] flex items-center gap-2 cursor-pointer transition"
            >
              <MascotAvatar id={state.equippedMascot} size={34} />
              <div className="text-left leading-tight">
                <div className="text-xs font-extrabold">
                  Lv.{levelInfo.current.level} · {state.xp} XP
                </div>
                <div className="w-20 h-1.5 rounded-full bg-[#EFE8D8] overflow-hidden mt-1">
                  <div
                    className="h-full bg-amber-500 transition-all duration-500"
                    style={{ width: `${levelInfo.progressPct}%` }}
                  />
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => void onSignOut()}
              title="Keluar dari akun"
              className="grid h-10 w-10 place-items-center rounded-2xl border-2 border-[#E5DEC9] bg-white text-[#5E6661] transition hover:border-rose-300 hover:text-rose-700"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 sm:py-8">
        {syncError && (
          <div
            role="alert"
            className="mb-5 rounded-2xl border-2 border-amber-400 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-950"
          >
            {syncError} Jika baru memperbarui aplikasi, jalankan instruksi migrasi di README pada Supabase SQL Editor.
          </div>
        )}
        {/* ================= LESSON STUDIO VIEW ================= */}
        <Suspense
          fallback={
            <div className="card-tactile rounded-3xl p-8 text-center text-sm font-bold text-[#5E6661]">
              Memuat materi...
            </div>
          }
        >
        {activeModule ? (
          <div className="space-y-5 animate-pop-in">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setActiveModuleId(null)}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3.5 py-2 rounded-xl bg-white border-2 border-[#E5DEC9] hover:border-[#1F2421] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Kembali ke Peta Belajar
              </button>

              <div className="flex items-center gap-2 text-xs font-bold text-[#5E6661]">
                <span>{trackMeta.name}</span>
                <span>·</span>
                <span className="text-[#1F2421]">
                  Modul {activeModule.order}: {activeModule.shortTitle}
                </span>
              </div>
            </div>

            {/* Lesson Header Card */}
            <div className="card-tactile rounded-3xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${trackMeta.bgSoft} ${trackMeta.textAccent} border ${trackMeta.borderSoft}`}
                  >
                    {trackMeta.name} · {activeModule.durationLabel}
                  </span>
                  <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                    +{activeModule.xpReward} XP Penguasaan
                  </span>
                  {state.completedModules.includes(activeModule.id) && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                      <CheckCircle2 className="w-3 h-3" />
                      Sudah Dikuasai
                    </span>
                  )}
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1F2421]">
                  {activeModule.title}
                </h1>
                {activeModule.unlocksFeature && (
                  <p className="text-xs font-semibold text-[#5E6661]">
                    🎁 Hadiah penguasaan: <b className="text-[#1F2421]">{activeModule.unlocksFeature}</b>
                  </p>
                )}
              </div>

              {/* Mascot Companion Encouragement */}
              <div className="shrink-0 flex items-center gap-3 rounded-2xl bg-[#FBF8F1] border-2 border-[#E5DEC9] px-3.5 py-2.5 max-w-xs">
                <MascotAvatar id={state.equippedMascot} size={52} mood="happy" />
                <p className="text-xs font-semibold text-[#1F2421] leading-snug">
                  "{equippedMascotInfo.name}: Baca materinya, tonton simulasi minimal 80%, lalu
                  tuntaskan praktik dan kuis untuk membuka modul berikutnya!"
                </p>
              </div>
            </div>

            {/* Lesson Mode Tabs */}
            <div className="flex flex-wrap gap-2">
              {(
                [
                  {
                    id: 'notes',
                    label: '1. Bacaan & Ringkasan',
                    icon: BookOpen,
                    completed: activeLessonProgress.readingCompleted,
                    locked: false,
                  },
                  {
                    id: 'video',
                    label: '2. Video Simulasi',
                    icon: Video,
                    completed: activeLessonProgress.videoCompleted,
                    locked: !activeLessonProgress.readingCompleted,
                  },
                  {
                    id: 'practice',
                    label: '3. Praktik & Kuis',
                    icon: PlayCircle,
                    completed:
                      activeLessonProgress.practiceCompleted &&
                      activeLessonProgress.quizPassed,
                    locked:
                      !activeLessonProgress.readingCompleted ||
                      !activeLessonProgress.videoCompleted,
                  },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon
                const active = lessonTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setLessonTab(tab.id)}
                    disabled={tab.locked}
                    className={`btn-tactile px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 border-2 cursor-pointer ${
                      active
                        ? 'bg-[#1F2421] text-white border-[#1F2421]'
                        : tab.locked
                          ? 'bg-[#F3EDE0] text-[#9A9486] border-[#E5DEC9] cursor-not-allowed'
                          : 'bg-white text-[#1F2421] border-[#E5DEC9] hover:border-[#C7BDA4]'
                    }`}
                    style={active ? { boxShadow: '0 4px 0 #000000' } : undefined}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                    {tab.completed && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                  </button>
                )
              })}
            </div>

            {/* Lesson Tab Body */}
            <div className="card-tactile rounded-3xl p-5 sm:p-6">
              {lessonTab === 'video' && (
                <div className="space-y-4">
                  <div className={`rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
                    activeLessonProgress.videoCompleted
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      : 'border-blue-200 bg-blue-50 text-blue-900'
                  }`}>
                    {activeLessonProgress.videoCompleted
                      ? 'Video tuntas: simulasi sudah ditonton minimal 80%.'
                      : 'Tonton Video Simulasi hingga minimal 80% untuk membuka praktik. Video YouTube eksternal bersifat tambahan dan tidak dihitung.'}
                  </div>
                  <LessonVideoStudio
                    key={activeModule.id}
                    module={activeModule}
                    customVideoUrl={state.customVideos[activeModule.id] ?? ''}
                    onSaveCustomVideo={(url) => setCustomVideoUrl(activeModule.id, url)}
                    onWatchedEnough={markVideoWatched}
                  />
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => setLessonTab('notes')}
                      className="btn-tactile px-4 py-2 rounded-xl bg-white border-2 border-[#E5DEC9] text-[#1F2421] font-extrabold text-xs cursor-pointer"
                    >
                      ← Kembali ke Bacaan
                    </button>
                    <button
                      type="button"
                      disabled={!activeLessonProgress.videoCompleted}
                      onClick={() => setLessonTab('practice')}
                      className="btn-tactile ml-2 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1F2421] font-extrabold text-xs cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{ boxShadow: '0 4px 0 #D97706' }}
                    >
                      Lanjut ke Praktik →
                    </button>
                  </div>
                </div>
              )}

              {lessonTab === 'notes' && (
                <div className="space-y-5">
                  <p className="text-sm text-[#5E6661]">
                    Baca ringkasan, tips, dan shortcut berikut sebelum melanjutkan ke video.
                  </p>
                  <div className="rounded-2xl bg-[#FBF8F1] border-2 border-[#E5DEC9] p-5 space-y-2">
                    <h3 className="font-display text-xl font-bold">Bacaan · Inti Materi</h3>
                    <p className="text-sm text-[#1F2421] leading-relaxed">{activeModule.summary}</p>
                  </div>

                  <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-4 flex items-start gap-3">
                    <Lightbulb className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
                        Tips Otodidak Lapangan
                      </div>
                      <p className="text-sm font-semibold text-amber-950 mt-0.5">
                        {activeModule.proTip}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#5E6661] mb-2.5">
                      Shortcut Wajib Dihafal
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {activeModule.shortcuts.map((sc) => (
                        <div
                          key={sc.keys}
                          className="rounded-xl border border-[#E5DEC9] bg-white p-3 flex items-center justify-between gap-2"
                        >
                          <span className="text-xs font-semibold text-[#1F2421]">{sc.action}</span>
                          <kbd className="font-mono-code text-xs font-bold px-2.5 py-1 rounded-lg bg-[#FBF8F1] border-2 border-[#D6CDB8] shadow-[0_2px_0_#D6CDB8]">
                            {sc.keys}
                          </kbd>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        updateLessonProgress(activeModule.id, { readingCompleted: true })
                        setLessonTab('video')
                      }}
                      className="btn-tactile px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1F2421] font-extrabold text-xs cursor-pointer"
                      style={{ boxShadow: '0 4px 0 #D97706' }}
                    >
                      {activeLessonProgress.readingCompleted
                        ? 'Lanjut ke Video →'
                        : 'Tandai Bacaan Selesai & Lanjut ke Video →'}
                    </button>
                  </div>
                </div>
              )}

              {lessonTab === 'practice' && (
                <InteractivePractice
                  key={activeModule.id}
                  module={activeModule}
                  alreadyCompleted={state.completedModules.includes(activeModule.id)}
                  onMastered={() => handleMasteredModule(activeModule)}
                  onPracticeCompleted={markPracticeCompleted}
                  onQuizPassed={markQuizPassed}
                />
              )}
            </div>
          </div>
        ) : mainTab === 'features' ? (
          <BonusFeatures
            activeFeature={activeFeature}
            onSelectFeature={setActiveFeature}
            isFeatureUnlocked={isFeatureUnlocked}
            learnerName={state.learnerName}
            xp={state.xp}
            level={levelInfo.current.level}
            completedCount={state.completedModules.length}
            equippedMascot={state.equippedMascot}
          />
        ) : mainTab === 'mascots' ? (
          <MascotGallery
            currentLevel={levelInfo.current.level}
            currentXp={state.xp}
            equippedMascot={state.equippedMascot}
            onEquip={equipMascot}
          />
        ) : mainTab === 'home' ? (
          /* ================= HOME / MASCOT VIEW ================= */
          <div className="space-y-6 animate-pop-in">
            <section className="relative overflow-hidden rounded-[32px] border-2 border-[#E5DEC9] bg-[#FFFDF8] px-5 py-8 sm:px-8 sm:py-10 shadow-[0_5px_0_#E5DEC9]">
              <div className="grid md:grid-cols-[1fr_220px] items-center gap-6">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-extrabold text-orange-800">
                    <Flame className="h-4 w-4 fill-orange-400 text-orange-500" />
                    {flameLitToday ? 'Api belajarmu menyala!' : 'Saatnya mulai belajar hari ini'}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#5E6661]">Selamat datang, {state.learnerName}</p>
                    <h1 className="mt-1 max-w-xl font-display text-3xl font-bold leading-tight sm:text-5xl">
                      Ayo belajar dari nol, langkah demi langkah.
                    </h1>
                  </div>
                  <p className="max-w-xl text-sm leading-relaxed text-[#5E6661] sm:text-base">
                    Pilih Word, Excel, atau PowerPoint & Canva. Setiap level terbuka setelah praktik dan kuismu lulus.
                  </p>
                  <button
                    type="button"
                    onClick={() => setMainTab('path')}
                    className="btn-tactile inline-flex items-center gap-2 rounded-2xl bg-[#1F2421] px-5 py-3 text-sm font-extrabold text-white cursor-pointer"
                    style={{ boxShadow: '0 5px 0 #000000' }}
                  >
                    <PlayCircle className="h-5 w-5" />
                    {state.completedModules.length > 0 ? 'Lanjutkan belajar' : 'Mulai belajar'}
                  </button>
                </div>
                <div className="flex items-center justify-center">
                  <div className="rounded-full bg-orange-100 p-5">
                    <MascotAvatar id={state.equippedMascot} size={180} mood={flameLitToday ? 'cheering' : 'happy'} />
                  </div>
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-orange-700">Jalur belajarmu</p>
                  <h2 className="font-display text-2xl font-bold">Pilih keahlian baru</h2>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-[#5E6661]">{state.xp} XP</p>
                  <p className="text-xs font-bold text-[#5E6661]">Lv.{levelInfo.current.level} · {levelInfo.current.title}</p>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {TRACKS.map((track) => {
                  const modules = MODULES.filter((m) => m.track === track.id)
                  const completed = modules.filter((m) => state.completedModules.includes(m.id)).length
                  const pct = modules.length ? Math.round((completed / modules.length) * 100) : 0
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => {
                        setSelectedTrack(track.id)
                        setMainTab('path')
                      }}
                      className={`rounded-[24px] border-2 p-5 text-left cursor-pointer transition hover:-translate-y-1 ${track.bgSoft} ${track.borderSoft}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className={`text-xs font-extrabold uppercase tracking-wider ${track.textAccent}`}>Jalur belajar</p>
                          <h3 className="mt-1 font-display text-xl font-bold">{track.name}</h3>
                        </div>
                        <span className="rounded-full bg-white px-2.5 py-1 text-xs font-extrabold">{pct}%</span>
                      </div>
                      <p className="mt-3 min-h-10 text-xs leading-relaxed text-[#5E6661]">{track.tagline}</p>
                      <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white">
                        <div className="h-full rounded-full bg-amber-500 transition-all" style={{ width: `${pct}%` }} />
                      </div>
                      <div className="mt-3 flex items-center justify-between text-xs font-bold">
                        <span>{completed}/{modules.length} materi</span>
                        <span>Buka jalur →</span>
                      </div>
                    </button>
                  )
                })}
              </div>
            </section>
          </div>
        ) : (
          /* ================= MAIN SKILL PATH VIEW ================= */
          <div className="grid lg:grid-cols-12 gap-6 items-start animate-pop-in">
            {/* Left Column: Track Selector & Daily Flame Card */}
            <aside className="lg:col-span-4 space-y-4">
              {/* Learner Card with Mascot */}
              <div className="card-tactile rounded-3xl p-5 space-y-4">
                <div className="flex items-center gap-3.5">
                  <MascotAvatar id={state.equippedMascot} size={74} mood={flameLitToday ? 'cheering' : 'idle'} />
                  <div className="min-w-0 flex-1">
                    {editingName ? (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault()
                          setLearnerName(nameDraft)
                          setEditingName(false)
                        }}
                        className="flex gap-1.5"
                      >
                        <input
                          value={nameDraft}
                          onChange={(e) => setNameDraft(e.target.value)}
                          className="w-full rounded-lg border-2 border-[#1F2421] px-2 py-1 text-xs font-bold"
                          autoFocus
                        />
                        <button
                          type="submit"
                          className="px-2.5 py-1 rounded-lg bg-[#1F2421] text-white text-xs font-bold cursor-pointer"
                        >
                          OK
                        </button>
                      </form>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setNameDraft(state.learnerName)
                          setEditingName(true)
                        }}
                        className="text-left group cursor-pointer"
                        title="Klik untuk ubah nama"
                      >
                        <div className="font-display text-xl font-bold truncate group-hover:underline">
                          {state.learnerName}
                        </div>
                        <div className="text-xs font-bold text-[#5E6661]">
                          Lv.{levelInfo.current.level} · {levelInfo.current.title}
                        </div>
                      </button>
                    )}

                    <div className="mt-2 space-y-1">
                      <div className="flex justify-between text-[11px] font-bold text-[#5E6661]">
                        <span>{state.xp} XP</span>
                        <span>
                          {levelInfo.next
                            ? `Menuju Lv.${levelInfo.next.level} (${levelInfo.next.minXp} XP)`
                            : 'Level Maksimal!'}
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-[#EFE8D8] overflow-hidden border border-[#E5DEC9]">
                        <div
                          className="h-full bg-amber-500 transition-all duration-500"
                          style={{ width: `${levelInfo.progressPct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Daily Flame Progress Box */}
                <div className="rounded-2xl bg-[#FBF8F1] border border-[#E5DEC9] p-3.5 space-y-2">
                  <div className="flex items-center justify-between text-xs font-extrabold">
                    <span className="inline-flex items-center gap-1.5">
                      <Flame
                        className={`w-4 h-4 ${
                          flameLitToday ? 'text-orange-500 fill-orange-400' : 'text-slate-400'
                        }`}
                      />
                      {flameLitToday ? 'Api Belajar Menyala!' : 'Nyalakan Apimu Hari Ini'}
                    </span>
                    <span className="text-orange-700">{dailyPct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#E5DEC9] overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-500"
                      style={{ width: `${dailyPct}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-[#5E6661]">
                    Selesaikan 1 modul hari ini untuk menjaga nyala api belajarmu terus bertambah.
                  </p>
                </div>
              </div>

              {/* Track Picker */}
              <div className="card-tactile rounded-3xl p-4 space-y-2.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#5E6661] px-1">
                  Pilih Jalur Keahlian
                </div>
                {TRACKS.map((track) => {
                  const total = MODULES.filter((m) => m.track === track.id).length
                  const done = MODULES.filter(
                    (m) => m.track === track.id && state.completedModules.includes(m.id)
                  ).length
                  const active = selectedTrack === track.id

                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => {
                        setSelectedTrack(track.id)
                        setLockedToast(null)
                      }}
                      className={`w-full text-left rounded-2xl p-3.5 border-2 transition cursor-pointer flex items-center justify-between gap-3 ${
                        active
                          ? `${track.bgSoft} ${track.borderSoft} shadow-[0_3px_0_rgba(0,0,0,0.12)]`
                          : 'bg-[#FBF8F1] border-[#E5DEC9] hover:bg-white'
                      }`}
                    >
                      <div>
                        <div className="font-bold text-sm text-[#1F2421]">{track.name}</div>
                        <div className="text-[11px] text-[#5E6661]">{track.subtitle}</div>
                      </div>
                      <span
                        className={`shrink-0 text-xs font-extrabold px-2.5 py-1 rounded-full ${
                          done === total
                            ? 'bg-emerald-600 text-white'
                            : 'bg-white border border-[#E5DEC9] text-[#1F2421]'
                        }`}
                      >
                        {done}/{total}
                      </span>
                    </button>
                  )
                })}

                <div className="pt-2 border-t border-[#EFE8D8] flex items-center justify-between px-1">
                  <span className="text-[11px] text-[#5E6661]">
                    Total selesai: <b>{state.completedModules.length}/{MODULES.length}</b> modul
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm('Reset semua XP, api streak, dan progres modul?')) {
                        resetProgress()
                      }
                    }}
                    className="text-[11px] font-bold text-[#5E6661] hover:text-rose-600 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset
                  </button>
                </div>
              </div>
            </aside>

            {/* Right Column: Winding Skill Path */}
            <section className="lg:col-span-8 space-y-5">
              {/* Track Banner */}
              <div
                className={`rounded-3xl border-2 p-5 sm:p-6 ${trackMeta.bgSoft} ${trackMeta.borderSoft} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
              >
                <div className="space-y-1">
                  <span className={`text-xs font-extrabold uppercase tracking-wider ${trackMeta.textAccent}`}>
                    Jalur Belajar Otodidak
                  </span>
                  <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1F2421]">
                    {trackMeta.name}
                  </h1>
                  <p className="text-xs sm:text-sm text-[#3F4742] max-w-lg">{trackMeta.tagline}</p>
                </div>
                <div className="shrink-0 rounded-2xl bg-white/85 border border-black/10 px-4 py-2.5 text-center">
                  <div className="text-[11px] font-bold text-[#5E6661]">Aturan Belajar</div>
                  <div className="text-xs font-extrabold text-[#1F2421]">
                    🔒 Tuntas 1 Modul = Buka Berikutnya
                  </div>
                </div>
              </div>

              {lockedToast && (
                <div className="rounded-2xl bg-[#1F2421] text-amber-200 px-4 py-3 text-xs sm:text-sm font-bold flex items-center gap-2.5 shadow-md animate-pop-in">
                  <Lock className="w-4 h-4 shrink-0 text-amber-400" />
                  <span>{lockedToast}</span>
                </div>
              )}

              {/* Winding Skill Path Nodes */}
              <div className="card-tactile rounded-3xl p-6 sm:p-8 relative overflow-hidden">
                <div className="space-y-6 max-w-xl mx-auto">
                  {trackModules.map((mod, idx) => {
                    const unlocked = isModuleUnlocked(mod.id)
                    const done = state.completedModules.includes(mod.id)
                    const isNextUp = unlocked && !done
                    const progress = state.lessonProgress[mod.id] ?? EMPTY_LESSON_MILESTONES
                    const inProgress =
                      progress.readingCompleted ||
                      progress.videoCompleted ||
                      progress.practiceCompleted ||
                      progress.quizPassed
                    const status = done
                      ? 'Lulus'
                      : !unlocked
                        ? 'Terkunci'
                        : inProgress
                          ? 'Berjalan'
                          : 'Terbuka'
                    const offsetClass =
                      idx % 3 === 1
                        ? 'sm:translate-x-8'
                        : idx % 3 === 2
                          ? 'sm:-translate-x-8'
                          : ''

                    return (
                      <div key={mod.id} className="relative">
                        {idx > 0 && (
                          <div className="h-6 w-0.5 border-l-2 border-dashed border-[#D6CDB8] mx-auto -mt-6 mb-0" />
                        )}

                        <div
                          onClick={() => handleOpenModule(mod)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') handleOpenModule(mod)
                          }}
                          className={`relative rounded-3xl border-2 p-4 sm:p-5 transition cursor-pointer flex items-center justify-between gap-4 ${offsetClass} ${
                            shakingModuleId === mod.id ? 'animate-shake-lock' : ''
                          } ${
                            done
                              ? 'bg-emerald-50/70 border-emerald-400 shadow-[0_4px_0_#34D399]'
                              : isNextUp
                                ? 'bg-white border-[#1F2421] shadow-[0_5px_0_#1F2421]'
                                : 'bg-[#F3EDE0]/80 border-[#D6CDB8] opacity-85 hover:opacity-100'
                          }`}
                        >
                          <div className="flex items-center gap-4 min-w-0">
                            {/* Node Circle */}
                            <div className="relative shrink-0">
                              {isNextUp && (
                                <span className="absolute inset-0 rounded-2xl bg-amber-400 animate-pulse-ring" />
                              )}
                              <div
                                className={`relative w-14 h-14 rounded-2xl flex items-center justify-center font-display text-xl font-bold border-2 ${
                                  done
                                    ? 'bg-emerald-600 text-white border-emerald-700'
                                    : isNextUp
                                      ? 'bg-amber-400 text-[#1F2421] border-[#1F2421]'
                                      : 'bg-[#E5DEC9] text-[#5E6661] border-[#C7BDA4]'
                                }`}
                              >
                                {done ? (
                                  <CheckCircle2 className="w-7 h-7" />
                                ) : unlocked ? (
                                  mod.order
                                ) : (
                                  <Lock className="w-6 h-6" />
                                )}
                              </div>
                            </div>

                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#5E6661]">
                                  Tahap {mod.order} · {mod.durationLabel}
                                </span>
                                <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-white border border-[#E5DEC9] text-amber-800">
                                  +{mod.xpReward} XP
                                </span>
                              </div>
                              <h3 className="font-display text-lg font-bold text-[#1F2421] leading-snug">
                                {mod.title}
                              </h3>
                              <p className="text-xs text-[#5E6661] line-clamp-1 mt-0.5">
                                {unlocked
                                  ? `Status: ${status} · Bacaan, Video, Praktik & Kuis`
                                  : `Terkunci · Kuasai Tahap ${mod.order - 1} dulu`}
                              </p>
                            </div>
                          </div>

                          <div className="shrink-0">
                            <span
                              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold ${
                                done
                                  ? 'bg-white text-emerald-800 border border-emerald-300'
                                  : isNextUp
                                    ? trackMeta.btnBg
                                    : 'bg-[#E5DEC9] text-[#5E6661]'
                              }`}
                            >
                              {done ? 'Ulangi' : !unlocked ? 'Terkunci' : inProgress ? 'Lanjutkan' : 'Pelajari'}
                            </span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </section>
          </div>
        )}
        </Suspense>
      </main>

      {/* Mastery Celebration Modal */}
      {celebration && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="card-tactile rounded-3xl max-w-md w-full p-6 text-center space-y-4 animate-pop-in bg-[#FFFDF8]">
            <div className="flex justify-center">
              <MascotAvatar
                id={celebration.unlockedMascotId ?? state.equippedMascot}
                size={112}
                mood="cheering"
              />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-extrabold border border-orange-300">
              <Flame className="w-4 h-4 fill-orange-500 text-orange-600" />
              Api Belajar Menyala · +{celebration.xpAdded} XP
            </div>

            <h2 className="font-display text-2xl font-bold text-[#1F2421]">
              Mantap! "{celebration.moduleTitle}" Dikuasai
            </h2>

            {celebration.unlockedModuleTitle && (
              <p className="text-xs sm:text-sm text-[#5E6661]">
                🔓 Modul berikutnya kini terbuka: <b className="text-[#1F2421]">{celebration.unlockedModuleTitle}</b>
              </p>
            )}

            {celebration.leveledUp && (
              <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-3.5 text-xs font-bold text-amber-950 space-y-1">
                <div>🎉 Naik ke Level {celebration.newLevel}!</div>
                {celebration.unlockedMascotId && (
                  <div>
                    Maskot baru terbuka:{' '}
                    <b>{MASCOTS.find((m) => m.id === celebration.unlockedMascotId)?.name}</b>!
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap gap-2 justify-center pt-2">
              {celebration.unlockedMascotId && (
                <button
                  type="button"
                  onClick={() => {
                    equipMascot(celebration.unlockedMascotId!)
                    setCelebration(null)
                    setActiveModuleId(null)
                    setMainTab('mascots')
                  }}
                  className="btn-tactile px-4 py-2.5 rounded-xl bg-amber-400 text-[#1F2421] text-xs font-extrabold cursor-pointer"
                  style={{ boxShadow: '0 4px 0 #D97706' }}
                >
                  Pakai Maskot Baru
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setCelebration(null)
                  setActiveModuleId(null)
                }}
                className="btn-tactile px-5 py-2.5 rounded-xl bg-[#1F2421] text-white text-xs font-extrabold cursor-pointer"
                style={{ boxShadow: '0 4px 0 #000000' }}
              >
                Lanjut ke Peta Belajar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
