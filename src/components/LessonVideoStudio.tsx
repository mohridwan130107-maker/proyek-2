import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  ExternalLink,
  Film,
  Link2,
  MonitorPlay,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Upload,
} from 'lucide-react'
import type { ModuleItem, VideoScene } from '../data/curriculum'

interface LessonVideoStudioProps {
  module: ModuleItem
  customVideoUrl: string
  onSaveCustomVideo: (url: string) => void
  onWatchedEnough: () => void
}

function toYouTubeEmbed(url: string): string | null {
  try {
    const trimmed = url.trim()
    if (!trimmed) return null
    const parsed = new URL(trimmed)
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.replace('/', '')
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : null
    }
    if (parsed.hostname.includes('youtube.com')) {
      if (parsed.pathname.startsWith('/embed/')) return trimmed
      const v = parsed.searchParams.get('v')
      if (v) return `https://www.youtube-nocookie.com/embed/${v}`
      if (parsed.pathname.startsWith('/shorts/')) {
        const id = parsed.pathname.split('/')[2]
        return id ? `https://www.youtube-nocookie.com/embed/${id}` : null
      }
    }
    return null
  } catch {
    return null
  }
}

export const LessonVideoStudio: React.FC<LessonVideoStudioProps> = ({
  module,
  customVideoUrl,
  onSaveCustomVideo,
  onWatchedEnough,
}) => {
  const [mode, setMode] = useState<'studio' | 'external'>('studio')
  const [sceneIdx, setSceneIdx] = useState(0)
  const [elapsedInScene, setElapsedInScene] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState<1 | 1.25 | 1.5>(1)
  const [urlInput, setUrlInput] = useState(customVideoUrl)
  const [localVideoSrc, setLocalVideoSrc] = useState<string | null>(null)

  const scenes = module.videoScenes
  const activeScene = scenes[sceneIdx] ?? scenes[0]

  useEffect(() => {
    return () => {
      if (localVideoSrc) URL.revokeObjectURL(localVideoSrc)
    }
  }, [localVideoSrc])

  useEffect(() => {
    if (!isPlaying || mode !== 'studio') return
    const tickMs = 100
    const timer = window.setInterval(() => {
      setElapsedInScene((prev) => {
        const next = prev + (tickMs / 1000) * speed
        if (next >= activeScene.durationSec) {
          if (sceneIdx < scenes.length - 1) {
            setSceneIdx((s) => s + 1)
            return 0
          }
          setIsPlaying(false)
          return activeScene.durationSec
        }
        return next
      })
    }, tickMs)
    return () => window.clearInterval(timer)
  }, [isPlaying, mode, speed, activeScene.durationSec, sceneIdx, scenes.length])

  const totalDuration = useMemo(
    () => scenes.reduce((acc, s) => acc + s.durationSec, 0),
    [scenes]
  )

  const elapsedTotal = useMemo(() => {
    const past = scenes.slice(0, sceneIdx).reduce((acc, s) => acc + s.durationSec, 0)
    return Math.min(totalDuration, past + elapsedInScene)
  }, [scenes, sceneIdx, elapsedInScene, totalDuration])

  const progressPct = totalDuration > 0 ? Math.round((elapsedTotal / totalDuration) * 100) : 0
  const completionReported = useRef(false)
  const sceneProgressPct = Math.min(
    100,
    Math.round((elapsedInScene / activeScene.durationSec) * 100)
  )

  const ytEmbed = useMemo(() => toYouTubeEmbed(customVideoUrl), [customVideoUrl])

  useEffect(() => {
    if (progressPct >= 80 && !completionReported.current) {
      completionReported.current = true
      onWatchedEnough()
    }
  }, [onWatchedEnough, progressPct])

  const handleRestart = () => {
    setSceneIdx(0)
    setElapsedInScene(0)
    setIsPlaying(true)
  }

  const handleLocalFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (localVideoSrc) URL.revokeObjectURL(localVideoSrc)
    const objUrl = URL.createObjectURL(file)
    setLocalVideoSrc(objUrl)
  }

  return (
    <div className="space-y-4">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl bg-[#F3EDE0] p-1 border border-[#E5DEC9]">
          <button
            type="button"
            onClick={() => setMode('studio')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
              mode === 'studio'
                ? 'bg-white text-[#1F2421] shadow-sm'
                : 'text-[#5E6661] hover:text-[#1F2421]'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            Video Simulasi Studio
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false)
              setMode('external')
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
              mode === 'external'
                ? 'bg-white text-[#1F2421] shadow-sm'
                : 'text-[#5E6661] hover:text-[#1F2421]'
            }`}
          >
            <MonitorPlay className="w-3.5 h-3.5 text-rose-600" />
            YouTube / Video Sendiri
          </button>
        </div>

        <a
          href={`https://www.youtube.com/results?search_query=${encodeURIComponent(module.youtubeQuery)}`}
          target="_blank"
          rel="noreferrer"
          className="text-xs font-semibold text-[#5E6661] hover:text-[#1F2421] inline-flex items-center gap-1 underline decoration-dotted underline-offset-4"
        >
          Cari video materi ini di YouTube
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {mode === 'studio' ? (
        <div className="rounded-2xl overflow-hidden border-2 border-[#2C312E] bg-[#1F2421] text-white shadow-md">
          {/* Top Video Bar */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#2A302C] border-b border-white/10 text-xs">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 font-bold">
                <Sparkles className="w-3 h-3" />
                {activeScene.highlightBadge}
              </span>
              <span className="font-semibold text-white/90 truncate">{activeScene.title}</span>
            </div>
            <span className="font-mono-code text-white/60">
              Bab {sceneIdx + 1}/{scenes.length}
            </span>
          </div>

          {/* Animated Visual Stage */}
          <div className="relative p-5 min-h-[240px] flex flex-col items-center justify-center bg-gradient-to-b from-[#252B28] to-[#1B201D]">
            <SceneStage scene={activeScene} progress={sceneProgressPct} isPlaying={isPlaying} />

            {/* Subtitle Caption Bar */}
            <div className="mt-4 w-full max-w-xl rounded-xl bg-black/55 backdrop-blur-sm border border-white/10 px-4 py-2.5 text-center">
              <p className="text-xs sm:text-sm leading-relaxed text-[#FBF8F1]">
                {activeScene.caption}
              </p>
            </div>
          </div>

          {/* Video Controls */}
          <div className="px-4 py-3 bg-[#171B19] border-t border-white/10 space-y-2.5">
            {/* Timeline */}
            <div className="flex items-center gap-2">
              {scenes.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  title={s.title}
                  disabled={idx > sceneIdx}
                  onClick={() => {
                    setSceneIdx(idx)
                    setElapsedInScene(0)
                  }}
                  className="flex-1 h-2 rounded-full bg-white/15 overflow-hidden cursor-pointer group disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <div
                    className={`h-full transition-all duration-150 ${
                      idx < sceneIdx
                        ? 'bg-amber-400 w-full'
                        : idx === sceneIdx
                          ? 'bg-amber-400'
                          : 'w-0'
                    }`}
                    style={idx === sceneIdx ? { width: `${sceneProgressPct}%` } : undefined}
                  />
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (progressPct >= 100) {
                      handleRestart()
                    } else {
                      setIsPlaying((p) => !p)
                    }
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#1F2421] font-extrabold text-xs inline-flex items-center gap-1.5 cursor-pointer transition"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {isPlaying ? 'Jeda' : progressPct >= 100 ? 'Putar Ulang' : 'Putar Simulasi'}
                </button>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 cursor-pointer"
                  title="Ulang dari awal"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs font-mono-code text-white/70 ml-1">
                  {Math.floor(elapsedTotal)}d / {totalDuration}d
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-white/50">Kecepatan:</span>
                {([1, 1.25, 1.5] as const).map((sp) => (
                  <button
                    key={sp}
                    type="button"
                    onClick={() => setSpeed(sp)}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold cursor-pointer ${
                      speed === sp
                        ? 'bg-white text-[#1F2421]'
                        : 'bg-white/10 text-white/75 hover:bg-white/20'
                    }`}
                  >
                    {sp}x
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border-2 border-[#E7dfd0] bg-white p-4 space-y-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#1F2421] flex items-center gap-1.5">
                <Link2 className="w-3.5 h-3.5 text-rose-600" />
                Tempel Link Video YouTube
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="flex-1 rounded-xl border-2 border-[#E5DEC9] px-3 py-1.5 text-xs focus:outline-none focus:border-amber-500"
                />
                <button
                  type="button"
                  onClick={() => onSaveCustomVideo(urlInput)}
                  className="px-3 py-1.5 rounded-xl bg-[#1F2421] text-white text-xs font-bold cursor-pointer hover:bg-black"
                >
                  Muat
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#1F2421] flex items-center gap-1.5">
                <Upload className="w-3.5 h-3.5 text-blue-600" />
                Atau Putar File Video Lokal (.mp4 / .webm)
              </label>
              <label className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#D6CDB8] bg-[#FBF8F1] px-3 py-1.5 text-xs font-semibold text-[#5E6661] hover:border-amber-500 cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>Pilih video dari perangkatmu</span>
                <input type="file" accept="video/*" onChange={handleLocalFile} className="hidden" />
              </label>
            </div>
          </div>

          {localVideoSrc ? (
            <video
              src={localVideoSrc}
              controls
              className="w-full aspect-video rounded-xl bg-black border border-[#E5DEC9]"
            />
          ) : ytEmbed ? (
            <iframe
              src={ytEmbed}
              title={`Video ${module.title}`}
              className="w-full aspect-video rounded-xl border border-[#E5DEC9]"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="rounded-xl bg-[#FBF8F1] border border-[#E5DEC9] p-6 text-center space-y-2">
              <MonitorPlay className="w-8 h-8 text-rose-500 mx-auto" />
              <p className="text-sm font-bold text-[#1F2421]">
                Belum ada video eksternal dimuat untuk modul ini
              </p>
              <p className="text-xs text-[#5E6661] max-w-md mx-auto">
                Kamu bisa mencari tutorial YouTube lewat tombol di kanan atas, tempel link-nya di
                sini untuk belajar satu layar, atau pakai <b>Video Simulasi Studio</b> bawaan.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

const SceneStage: React.FC<{
  scene: VideoScene
  progress: number
  isPlaying: boolean
}> = ({ scene, progress, isPlaying }) => {
  const stepActive = progress > 35 || isPlaying

  if (scene.visualType.startsWith('excel')) {
    return (
      <div className="w-full max-w-md rounded-xl bg-white text-[#1F2421] p-3.5 shadow-lg border border-emerald-200 animate-pop-in">
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-200 text-[11px] font-mono-code">
          <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
            fx
          </span>
          <span className="flex-1 ml-2 bg-slate-100 px-2 py-0.5 rounded text-emerald-700 font-semibold">
            {scene.visualType === 'excel-sum'
              ? '=SUM(B2:B4)'
              : scene.visualType === 'excel-if'
                ? '=IF(B2>=75,"Lulus","Ulang")'
                : scene.visualType === 'excel-lookup'
                  ? '=VLOOKUP(A2,$E$2:$F$10,2,0)'
                  : 'PivotTable -> Rows: Cabang | Values: Total'}
          </span>
        </div>
        <div className="grid grid-cols-3 text-xs border border-slate-200 rounded-lg overflow-hidden">
          <div className="bg-slate-100 font-bold p-1.5 border-b border-r border-slate-200">Item</div>
          <div className="bg-slate-100 font-bold p-1.5 border-b border-r border-slate-200">Nilai</div>
          <div className="bg-slate-100 font-bold p-1.5 border-b border-slate-200">Hasil</div>

          <div className="p-1.5 border-b border-r border-slate-200">Data A</div>
          <div className="p-1.5 border-b border-r border-slate-200 font-mono-code">82</div>
          <div
            className={`p-1.5 border-b border-slate-200 font-bold transition-all duration-500 ${
              stepActive ? 'bg-emerald-100 text-emerald-800' : 'text-slate-400'
            }`}
          >
            {scene.visualType === 'excel-if' ? 'Lulus ✓' : 'Rp 200rb'}
          </div>

          <div className="p-1.5 border-r border-slate-200">Data B</div>
          <div className="p-1.5 border-r border-slate-200 font-mono-code">68</div>
          <div
            className={`p-1.5 font-bold transition-all duration-700 ${
              stepActive ? 'bg-amber-100 text-amber-800' : 'text-slate-400'
            }`}
          >
            {scene.visualType === 'excel-if' ? 'Ulang' : 'Otomatis'}
          </div>
        </div>
      </div>
    )
  }

  if (scene.visualType.startsWith('word')) {
    const formatted = scene.visualType !== 'word-typography' || progress > 45
    return (
      <div className="w-full max-w-md rounded-xl bg-[#FFFDF9] text-[#1F2421] p-4 shadow-lg border border-blue-200 animate-pop-in">
        <div className="flex items-center gap-1.5 mb-3 pb-2 border-b border-slate-200 text-[10px]">
          <span
            className={`px-2 py-0.5 rounded font-bold transition ${
              formatted ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'
            }`}
          >
            Heading 1
          </span>
          <span className="px-2 py-0.5 rounded bg-slate-100 font-semibold">Spasi 1.15</span>
          <span className="px-2 py-0.5 rounded bg-slate-100 font-semibold">Margin 2.5cm</span>
        </div>
        <div className={`space-y-1.5 transition-all duration-500 ${formatted ? 'text-left' : 'text-center'}`}>
          <div className={`font-bold transition-all ${formatted ? 'text-base text-blue-800' : 'text-xs text-slate-600'}`}>
            Laporan Kegiatan Bulanan
          </div>
          <div className="h-2 w-4/5 bg-slate-200 rounded" />
          <div className="h-2 w-3/4 bg-slate-200 rounded" />
          {scene.visualType === 'word-mailmerge' && (
            <div className="mt-2 inline-block px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-mono-code text-[11px] font-bold">
              Kepada: «Nama_Penerima»
            </div>
          )}
        </div>
      </div>
    )
  }

  // PowerPoint & Canva visual stage
  const isClean = progress > 30 || scene.visualType !== 'ppt-message'
  return (
    <div className="w-full max-w-md aspect-[16/9] rounded-xl bg-white text-[#1F2421] p-4 shadow-lg border border-orange-200 flex flex-col justify-between animate-pop-in relative overflow-hidden">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-orange-100 text-orange-700">
          {scene.visualType.startsWith('canva') ? 'Canva 60-30-10' : 'Slide Studio'}
        </span>
        <div className="flex gap-1">
          <span className="w-3 h-3 rounded-full bg-[#FBF8F1] border border-slate-300" title="60%" />
          <span className="w-3 h-3 rounded-full bg-orange-500" title="30%" />
          <span className="w-3 h-3 rounded-full bg-purple-600" title="10%" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5 my-auto items-center">
        <div
          className={`col-span-2 transition-all duration-700 ${
            isClean ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-70'
          }`}
        >
          <div className="font-display font-bold text-lg leading-tight text-[#1F2421]">
            1 Ide Utama, Mudah Diingat
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            Whitespace lega membuat pesan utama menonjol seketika.
          </p>
        </div>
        <div
          className={`h-16 rounded-xl bg-gradient-to-br from-orange-400 to-rose-500 flex items-center justify-center text-white font-extrabold text-sm shadow transition-all duration-700 ${
            scene.visualType === 'ppt-morph' && progress > 40 ? 'scale-105 rotate-2' : ''
          }`}
        >
          +48%
        </div>
      </div>

      <div className="flex gap-2">
        <div className="h-2 flex-1 rounded bg-slate-100" />
        <div className="h-2 w-12 rounded bg-orange-400" />
      </div>
    </div>
  )
}
