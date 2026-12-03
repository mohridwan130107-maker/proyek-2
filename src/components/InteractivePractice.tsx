import React, { useEffect, useMemo, useState } from 'react'
import { CheckCircle2, Play, RotateCcw, Sparkles, XCircle } from 'lucide-react'
import type { ModuleItem, QuizQuestion } from '../data/curriculum'

interface InteractivePracticeProps {
  module: ModuleItem
  onMastered: () => void
  onPracticeCompleted: () => void
  onQuizPassed: () => void
  alreadyCompleted: boolean
}

function normalizeFormula(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, '').replace(/;/g, ',')
}

function pickQuizQuestions(questions: QuizQuestion[], limit = 10): QuizQuestion[] {
  const shuffled = [...questions]
  for (let index = shuffled.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    const currentQuestion = shuffled[index]
    shuffled[index] = shuffled[swapIndex]
    shuffled[swapIndex] = currentQuestion
  }
  return shuffled.slice(0, limit)
}

export const InteractivePractice: React.FC<InteractivePracticeProps> = ({
  module,
  onMastered,
  onPracticeCompleted,
  onQuizPassed,
  alreadyCompleted,
}) => {
  const [quizQuestions] = useState(() => pickQuizQuestions(module.questions))

  // Mini-lab state
  const [excelInput, setExcelInput] = useState('')
  const [wordChecks, setWordChecks] = useState({
    heading: false,
    bold: false,
    alignLeft: false,
    bullets: false,
  })
  const [designChecks, setDesignChecks] = useState({
    hierarchy: false,
    contrast: false,
    grid: false,
  })
  const [checklistChecks, setChecklistChecks] = useState<Record<string, boolean>>({})

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({})
  const [submitted, setSubmitted] = useState(false)

  const labPassed = useMemo(() => {
    if (module.labConfig.kind === 'excel') {
      const target = normalizeFormula(module.labConfig.expectedFormula ?? '')
      const actual = normalizeFormula(excelInput)
      return actual.length > 0 && actual === target
    }
    if (module.labConfig.kind === 'word') {
      return wordChecks.heading && wordChecks.bold && wordChecks.alignLeft && wordChecks.bullets
    }
    if (module.labConfig.kind === 'checklist') {
      const items = module.labConfig.checklistItems ?? []
      return items.length > 0 && items.every((item) => checklistChecks[item.id])
    }
    return designChecks.hierarchy && designChecks.contrast && designChecks.grid
  }, [module.labConfig, excelInput, wordChecks, designChecks, checklistChecks])

  const excelPreviewResult = useMemo(() => {
    if (module.labConfig.kind !== 'excel') return '—'
    const f = normalizeFormula(excelInput)
    const nums = (module.labConfig.sampleRows ?? []).map((r) => r.b)
    if (f === '=SUM(B2:B4)') {
      const sum = nums.reduce((a, b) => a + b, 0)
      return `Rp ${sum.toLocaleString('id-ID')}`
    }
    if (f === '=AVERAGE(B2:B4)') {
      const avg = Math.round(nums.reduce((a, b) => a + b, 0) / Math.max(1, nums.length))
      return `Rp ${avg.toLocaleString('id-ID')}`
    }
    if (f === '=MAX(B2:B4)') {
      return `Rp ${Math.max(...nums).toLocaleString('id-ID')}`
    }
    if (f === '=MIN(B2:B4)') {
      return `Rp ${Math.min(...nums).toLocaleString('id-ID')}`
    }
    if (f === '=IF(B2>=75,"LULUS","ULANG")') {
      return (nums[0] ?? 0) >= 75 ? 'Lulus' : 'Ulang'
    }
    if (f.startsWith('=')) return 'Rumus belum tepat...'
    return 'Ketik rumus diawali ='
  }, [excelInput, module.labConfig])

  const allQuestionsAnswered = quizQuestions.every(
    (q) => selectedAnswers[q.id] !== undefined
  )
  const correctCount = quizQuestions.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length
  const quizPassed = quizQuestions.length > 0 && correctCount / quizQuestions.length >= 0.8

  const canClaimMastery = labPassed && submitted && quizPassed

  useEffect(() => {
    if (labPassed) onPracticeCompleted()
  }, [labPassed, onPracticeCompleted])

  useEffect(() => {
    if (submitted && quizPassed) onQuizPassed()
  }, [onQuizPassed, quizPassed, submitted])

  const handleCheckAll = () => {
    if (!submitted) {
      setSubmitted(true)
      return
    }
    if (canClaimMastery) {
      onMastered()
    }
  }

  const handleRetryQuiz = () => {
    setSelectedAnswers({})
    setSubmitted(false)
  }

  const handleReset = () => {
    setExcelInput('')
    setWordChecks({ heading: false, bold: false, alignLeft: false, bullets: false })
    setDesignChecks({ hierarchy: false, contrast: false, grid: false })
    setChecklistChecks({})
    setSelectedAnswers({})
    setSubmitted(false)
  }

  return (
    <div className="space-y-6">
      {/* Step 1: Hands-On Mini Lab */}
      <div className="rounded-2xl border-2 border-[#E5DEC9] bg-[#FBF8F1] p-4 sm:p-5 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
              <Sparkles className="w-3 h-3" />
              Langkah 1 · Praktik Langsung
            </span>
            <p className="text-sm font-bold text-[#1F2421] mt-2">
              {module.labConfig.instruction}
            </p>
            <p className="text-xs text-[#5E6661] mt-1">Petunjuk: {module.labConfig.hint}</p>
          </div>
          {labPassed && (
            <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold border border-emerald-300">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Praktik Tuntas
            </span>
          )}
        </div>

        {/* EXCEL INTERACTIVE LAB */}
        {module.labConfig.kind === 'excel' && (
          <div className="rounded-xl bg-white border-2 border-[#E5DEC9] overflow-hidden">
            <div className="flex items-center gap-2 px-3 py-2 bg-[#F3EDE0] border-b border-[#E5DEC9]">
              <span className="font-mono-code text-xs font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                fx
              </span>
              <input
                type="text"
                value={excelInput}
                onChange={(e) => setExcelInput(e.target.value)}
                placeholder={module.labConfig.expectedFormula}
                className="flex-1 bg-white rounded-lg border border-[#D6CDB8] px-3 py-1.5 text-xs font-mono-code focus:outline-none focus:border-emerald-600"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 font-mono-code">
                    <th className="p-2 border-b border-r border-slate-200 w-10 text-center"></th>
                    <th className="p-2 border-b border-r border-slate-200">A (Keterangan)</th>
                    <th className="p-2 border-b border-r border-slate-200">B (Nilai)</th>
                    <th className="p-2 border-b border-slate-200">C (Kategori)</th>
                  </tr>
                </thead>
                <tbody>
                  {(module.labConfig.sampleRows ?? []).map((row, i) => (
                    <tr key={row.label} className="border-b border-slate-100">
                      <td className="p-2 border-r border-slate-200 bg-slate-50 text-center font-mono-code text-slate-400">
                        {i + 2}
                      </td>
                      <td className="p-2 border-r border-slate-200 font-medium">{row.label}</td>
                      <td className="p-2 border-r border-slate-200 font-mono-code">
                        {row.b.toLocaleString('id-ID')}
                      </td>
                      <td className="p-2 text-slate-500">{row.a}</td>
                    </tr>
                  ))}
                  <tr className="bg-emerald-50/70">
                    <td className="p-2 border-r border-slate-200 font-mono-code text-center text-emerald-700 font-bold">
                      5
                    </td>
                    <td className="p-2 border-r border-slate-200 font-bold text-emerald-900">
                      Hasil Rumus
                    </td>
                    <td
                      colSpan={2}
                      className="p-2 font-mono-code font-bold text-emerald-800"
                    >
                      {excelPreviewResult}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* WORD INTERACTIVE LAB */}
        {module.labConfig.kind === 'checklist' && (
          <div className="rounded-xl border-2 border-[#E5DEC9] bg-white p-4">
            <div className="mb-3 rounded-xl bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900">
              Praktik dilakukan di aplikasi Word, Excel, PowerPoint, atau Canva pada perangkatmu.
            </div>
            <div className="space-y-2">
              {(module.labConfig.checklistItems ?? []).map((item) => {
                const checked = Boolean(checklistChecks[item.id])
                return (
                  <label
                    key={item.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 px-3.5 py-3 text-sm font-semibold transition ${
                      checked
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                        : 'border-[#E5DEC9] bg-[#FBF8F1] text-[#1F2421]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(event) =>
                        setChecklistChecks((previous) => ({
                          ...previous,
                          [item.id]: event.target.checked,
                        }))
                      }
                      className="mt-0.5 h-4 w-4 accent-emerald-600"
                    />
                    <span>{item.label}</span>
                  </label>
                )
              })}
            </div>
          </div>
        )}

        {/* WORD INTERACTIVE LAB */}
        {module.labConfig.kind === 'word' && (
          <div className="rounded-xl bg-white border-2 border-[#E5DEC9] p-4 space-y-3">
            <div className="flex flex-wrap gap-2 pb-3 border-b border-[#E5DEC9]">
              {(
                [
                  { key: 'heading', label: 'Heading 1' },
                  { key: 'bold', label: 'Tebalkan Kata Kunci (B)' },
                  { key: 'alignLeft', label: 'Rata Kiri (Ctrl+L)' },
                  { key: 'bullets', label: 'Daftar Poin' },
                ] as const
              ).map((btn) => {
                const active = wordChecks[btn.key]
                return (
                  <button
                    key={btn.key}
                    type="button"
                    onClick={() =>
                      setWordChecks((prev) => ({ ...prev, [btn.key]: !prev[btn.key] }))
                    }
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border-2 transition cursor-pointer ${
                      active
                        ? 'bg-blue-600 text-white border-blue-700'
                        : 'bg-[#FBF8F1] text-[#1F2421] border-[#E5DEC9] hover:border-blue-400'
                    }`}
                  >
                    {active ? '✓ ' : '+ '}
                    {btn.label}
                  </button>
                )
              })}
            </div>

            <div
              className={`p-4 rounded-xl border border-slate-200 bg-[#FFFEFA] space-y-2 transition-all ${
                wordChecks.alignLeft ? 'text-left' : 'text-center'
              }`}
            >
              <div
                className={`transition-all ${
                  wordChecks.heading
                    ? 'text-lg font-extrabold text-blue-800'
                    : 'text-xs font-normal text-slate-600'
                }`}
              >
                RENCANA KERJA MINGGUAN TIM
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Dokumen ini merangkum{' '}
                <span className={wordChecks.bold ? 'font-extrabold text-[#1F2421]' : ''}>
                  target prioritas utama
                </span>{' '}
                untuk diselesaikan sebelum hari Jumat.
              </p>
              <ul
                className={`text-xs text-slate-700 space-y-1 ${
                  wordChecks.bullets ? 'list-disc pl-5' : 'list-none pl-0'
                }`}
              >
                <li>Finalisasi laporan anggaran</li>
                <li>Siapkan bahan presentasi klien</li>
              </ul>
            </div>
          </div>
        )}

        {/* POWERPOINT / CANVA INTERACTIVE LAB */}
        {module.labConfig.kind === 'design' && (
          <div className="rounded-xl bg-white border-2 border-[#E5DEC9] p-4 grid md:grid-cols-2 gap-4 items-center">
            <div
              className={`aspect-[16/10] rounded-xl p-4 flex flex-col justify-between border-2 transition-all duration-300 ${
                designChecks.contrast
                  ? 'bg-[#1E242B] text-white border-amber-400'
                  : 'bg-pink-200 text-yellow-200 border-pink-300'
              }`}
            >
              <div className="flex items-center justify-between text-[10px]">
                <span className="px-2 py-0.5 rounded-full bg-amber-400 text-[#1F2421] font-extrabold">
                  RINGKASAN Q3
                </span>
                <span>{designChecks.grid ? 'Grid Sejajar ✓' : 'Berantakan'}</span>
              </div>
              <div
                className={`transition-all ${
                  designChecks.grid ? 'text-left' : 'text-right rotate-2'
                }`}
              >
                <div
                  className={`font-display font-bold transition-all ${
                    designChecks.hierarchy ? 'text-xl leading-tight' : 'text-xs'
                  }`}
                >
                  Pertumbuhan Pelanggan +42%
                </div>
                <p className="text-[11px] opacity-80 mt-1">
                  Fokus pada 1 pesan kuat per layar.
                </p>
              </div>
              <div className="flex gap-2">
                <div className="h-2 w-16 rounded-full bg-amber-400" />
                <div className="h-2 flex-1 rounded-full bg-white/20" />
              </div>
            </div>

            <div className="space-y-2">
              {(
                [
                  { key: 'hierarchy', label: 'Perbesar Judul & Hirarki Pesan' },
                  { key: 'contrast', label: 'Terapkan Kontras Warna 60-30-10' },
                  { key: 'grid', label: 'Sejajarkan Tata Letak Grid' },
                ] as const
              ).map((item) => {
                const on = designChecks[item.key]
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() =>
                      setDesignChecks((prev) => ({ ...prev, [item.key]: !prev[item.key] }))
                    }
                    className={`w-full px-3.5 py-2.5 rounded-xl text-left text-xs font-bold border-2 flex items-center justify-between cursor-pointer transition ${
                      on
                        ? 'bg-orange-50 border-orange-500 text-orange-900'
                        : 'bg-[#FBF8F1] border-[#E5DEC9] text-[#1F2421] hover:border-orange-300'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span>{on ? 'Aktif ✓' : 'Aktifkan'}</span>
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* Step 2: Mastery Quiz */}
      <div className="rounded-2xl border-2 border-[#E5DEC9] bg-white p-4 sm:p-5 space-y-4">
        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-300">
          Langkah 2 · Kuis (Nilai minimal 80% untuk lulus)
        </span>

        {!labPassed ? (
          <div className="rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-3 text-xs font-semibold text-blue-900">
            Selesaikan seluruh checklist praktik terlebih dahulu. Kuis akan terbuka setelah praktik tuntas.
          </div>
        ) : quizQuestions.map((q, qIdx) => {
          const picked = selectedAnswers[q.id]
          const isCorrect = picked === q.correctIndex
          return (
            <div key={q.id} className="space-y-2.5 pt-1">
              <p className="text-sm font-bold text-[#1F2421]">
                {qIdx + 1}. {q.prompt}
              </p>
              <div className="space-y-2">
                {q.options.map((opt, optIdx) => {
                  const chosen = picked === optIdx
                  let style = 'bg-[#FBF8F1] border-[#E5DEC9] text-[#1F2421] hover:border-amber-400'
                  if (chosen && !submitted) {
                    style = 'bg-amber-50 border-amber-500 text-[#1F2421]'
                  } else if (submitted && optIdx === q.correctIndex) {
                    style = 'bg-emerald-50 border-emerald-500 text-emerald-900'
                  } else if (submitted && chosen && optIdx !== q.correctIndex) {
                    style = 'bg-rose-50 border-rose-400 text-rose-900'
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={!labPassed}
                      onClick={() => {
                        setSubmitted(false)
                        setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${style}`}
                    >
                      {opt}
                    </button>
                  )
                })}
              </div>

              {submitted && (
                <div
                  className={`text-xs rounded-xl px-3 py-2 flex items-start gap-2 ${
                    isCorrect
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-rose-50 text-rose-800 border border-rose-200'
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  )}
                  <span>{q.explanation}</span>
                </div>
              )}
            </div>
          )
        })}

        {submitted && !quizPassed && (
          <div className="rounded-xl bg-amber-50 border border-amber-300 px-3.5 py-2.5 text-xs font-semibold text-amber-900">
            Nilai kuis belum mencapai 80%. Cek penjelasan, lalu coba lagi.
          </div>
        )}

        {submitted && (
          <div className={`rounded-xl px-3.5 py-2.5 text-xs font-extrabold ${
            quizPassed
              ? 'bg-emerald-50 border border-emerald-300 text-emerald-900'
              : 'bg-rose-50 border border-rose-300 text-rose-900'
          }`}>
            Nilai: {correctCount}/{quizQuestions.length} ({Math.round((correctCount / quizQuestions.length) * 100)}%)
            {quizPassed ? ' · Lulus' : ' · Belum lulus'}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-bold text-[#5E6661] hover:text-[#1F2421] inline-flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Ulangi Latihan
          </button>

          {submitted && !quizPassed && (
            <button
              type="button"
              onClick={handleRetryQuiz}
              className="text-xs font-bold text-blue-700 hover:text-blue-900 inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Coba Kuis Lagi
            </button>
          )}

          <button
            type="button"
            disabled={
              !labPassed ||
              !allQuestionsAnswered ||
              (submitted && !quizPassed)
            }
            onClick={handleCheckAll}
            className={`btn-tactile px-5 py-2.5 rounded-xl font-extrabold text-sm inline-flex items-center gap-2 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
              canClaimMastery
                ? 'bg-emerald-600 text-white'
                : 'bg-[#1F2421] text-white'
            }`}
            style={{
              boxShadow: canClaimMastery
                ? '0 4px 0 #166534'
                : '0 4px 0 #000000',
            }}
          >
            <Play className="w-4 h-4" />
            {!submitted
              ? 'Periksa Nilai Kuis'
              : quizPassed
                ? alreadyCompleted
                  ? 'Klaim XP Ulang (+20 XP)'
                  : `Klaim Penguasaan (+${module.xpReward} XP)`
                : 'Nilai Belum Mencapai 80%'}
          </button>
        </div>
      </div>
    </div>
  )
}
