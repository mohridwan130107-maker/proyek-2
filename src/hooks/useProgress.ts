import { useCallback, useEffect, useState } from 'react'
import type { MascotId } from '../data/mascots'
import { getLevelFromXp, MODULES } from '../data/curriculum'
import { supabase } from '../lib/supabase'

export interface ProgressState {
  learnerName: string
  xp: number
  streak: number
  lastActiveDate: string | null
  todayXp: number
  dailyGoalXp: number
  completedModules: string[]
  lessonProgress: Record<string, LessonMilestones>
  equippedMascot: MascotId
  activeDays: string[] // YYYY-MM-DD
  customVideos: Record<string, string>
}

export interface LessonMilestones {
  readingCompleted: boolean
  videoCompleted: boolean
  practiceCompleted: boolean
  quizPassed: boolean
}

export const EMPTY_LESSON_MILESTONES: LessonMilestones = {
  readingCompleted: false,
  videoCompleted: false,
  practiceCompleted: false,
  quizPassed: false,
}

const STORAGE_KEY = 'lokakarya_progress_v1'

function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function getYesterdayKey(): string {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return getLocalDateKey(d)
}

const DEFAULT_STATE: ProgressState = {
  learnerName: 'Pembelajar Mandiri',
  xp: 0,
  streak: 0,
  lastActiveDate: null,
  todayXp: 0,
  dailyGoalXp: 70,
  completedModules: [],
  lessonProgress: {},
  equippedMascot: 'pena',
  activeDays: [],
  customVideos: {},
}

function mergeLessonProgress(
  local: Record<string, LessonMilestones>,
  remote: Record<string, LessonMilestones> | null | undefined
): Record<string, LessonMilestones> {
  const merged = { ...local }
  for (const [moduleId, remoteMilestones] of Object.entries(remote ?? {})) {
    const localMilestones = merged[moduleId] ?? EMPTY_LESSON_MILESTONES
    merged[moduleId] = {
      readingCompleted: localMilestones.readingCompleted || remoteMilestones.readingCompleted,
      videoCompleted: localMilestones.videoCompleted || remoteMilestones.videoCompleted,
      practiceCompleted: localMilestones.practiceCompleted || remoteMilestones.practiceCompleted,
      quizPassed: localMilestones.quizPassed || remoteMilestones.quizPassed,
    }
  }
  return merged
}

export function useProgress(userId?: string) {
  const storageKey = userId ? `${STORAGE_KEY}_${userId}` : STORAGE_KEY
  const [remoteLoaded, setRemoteLoaded] = useState(!userId)
  const [syncError, setSyncError] = useState<string | null>(null)

  const [state, setState] = useState<ProgressState>(() => {
    try {
      const raw = localStorage.getItem(storageKey)
      if (!raw) return DEFAULT_STATE
      const parsed = JSON.parse(raw) as Partial<ProgressState>
      const today = getLocalDateKey()
      const yesterday = getYesterdayKey()

      // Reset todayXp if a new day started, and break streak if missed yesterday
      const isSameDay = parsed.lastActiveDate === today
      const streakStillValid =
        parsed.lastActiveDate === today || parsed.lastActiveDate === yesterday

      return {
        ...DEFAULT_STATE,
        ...parsed,
        todayXp: isSameDay ? (parsed.todayXp ?? 0) : 0,
        streak: streakStillValid ? (parsed.streak ?? 0) : 0,
      }
    } catch {
      return DEFAULT_STATE
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state))
    } catch {
      // Ignore storage quota errors
    }
  }, [state, storageKey])

  useEffect(() => {
    if (!userId) return

    let cancelled = false

    const loadRemote = async () => {
      const [{ data: profile, error: profileError }, { data: progress, error: progressError }] = await Promise.all([
        supabase
          .from('profiles')
          .select('learner_name,equipped_mascot')
          .eq('id', userId)
          .maybeSingle(),
        supabase
          .from('progress')
          .select('xp,streak,last_active_date,today_xp,daily_goal_xp,completed_modules,lesson_progress,active_days,custom_videos')
          .eq('user_id', userId)
          .maybeSingle(),
      ])

      if (cancelled) return

      if (profileError || progressError) {
        setSyncError(
          'Progres cloud gagal dimuat. Periksa koneksi Supabase dan pastikan skema progres pelajaran sudah diperbarui.'
        )
      } else {
        setSyncError(null)
      }

      if (profile || progress) {
        setState((previous) => {
          const today = getLocalDateKey()
          const yesterday = getYesterdayKey()
          const lastActiveDate = progress?.last_active_date ?? null
          const isSameDay = lastActiveDate === today
          const streakStillValid = lastActiveDate === today || lastActiveDate === yesterday

          return {
            ...previous,
            learnerName: profile?.learner_name ?? previous.learnerName,
            equippedMascot: (profile?.equipped_mascot as MascotId | undefined) ?? previous.equippedMascot,
            xp: progress?.xp ?? previous.xp,
            streak: streakStillValid ? (progress?.streak ?? 0) : 0,
            lastActiveDate,
            todayXp: isSameDay ? (progress?.today_xp ?? 0) : 0,
            dailyGoalXp: progress?.daily_goal_xp ?? previous.dailyGoalXp,
            completedModules: progress?.completed_modules ?? previous.completedModules,
            lessonProgress: mergeLessonProgress(
              previous.lessonProgress,
              progress?.lesson_progress as Record<string, LessonMilestones> | null
            ),
            activeDays: progress?.active_days ?? previous.activeDays,
            customVideos: (progress?.custom_videos as Record<string, string> | null) ?? previous.customVideos,
          }
        })
      }

      setRemoteLoaded(true)
    }

    void loadRemote()
    return () => {
      cancelled = true
    }
  }, [userId])

  useEffect(() => {
    if (!userId || !remoteLoaded) return

    const syncRemote = async () => {
      const results = await Promise.all([
        supabase
          .from('profiles')
          .update({
            learner_name: state.learnerName,
            equipped_mascot: state.equippedMascot,
          })
          .eq('id', userId),
        supabase
          .from('progress')
          .upsert({
            user_id: userId,
            xp: state.xp,
            streak: state.streak,
            last_active_date: state.lastActiveDate,
            today_xp: state.todayXp,
            daily_goal_xp: state.dailyGoalXp,
            completed_modules: state.completedModules,
            lesson_progress: state.lessonProgress,
            active_days: state.activeDays,
            custom_videos: state.customVideos,
          }, { onConflict: 'user_id' }),
      ])
      if (results.some((result) => result.error)) {
        setSyncError(
          'Progres tersimpan di perangkat ini, tetapi gagal disinkronkan ke cloud. Periksa konfigurasi Supabase.'
        )
      } else {
        setSyncError(null)
      }
    }

    void syncRemote()
  }, [remoteLoaded, state, userId])

  const levelInfo = getLevelFromXp(state.xp)

  const isModuleUnlocked = useCallback(
    (moduleId: string): boolean => {
      const mod = MODULES.find((m) => m.id === moduleId)
      if (!mod) return false
      if (!mod.requires) return true
      return state.completedModules.includes(mod.requires)
    },
    [state.completedModules]
  )

  const isFeatureUnlocked = useCallback(
    (feature: 'shortcuts' | 'excel-sandbox' | 'palette-studio' | 'certificate'): boolean => {
      const lvl = levelInfo.current.level
      switch (feature) {
        case 'shortcuts':
          return lvl >= 2 || state.completedModules.length >= 2
        case 'excel-sandbox':
          return lvl >= 3 || state.completedModules.includes('excel-2')
        case 'palette-studio':
          return lvl >= 4 || state.completedModules.includes('canva-1')
        case 'certificate':
          return lvl >= 5 || state.completedModules.length >= 8
      }
    },
    [levelInfo, state.completedModules]
  )

  const completeModule = useCallback((moduleId: string, bonusXp = 0) => {
    const mod = MODULES.find((m) => m.id === moduleId)
    if (!mod) return { leveledUp: false, newLevel: 1, xpAdded: 0 }

    let result = { leveledUp: false, newLevel: 1, xpAdded: 0 }

    setState((prev) => {
      const alreadyDone = prev.completedModules.includes(moduleId)
      const xpEarned = alreadyDone ? 20 : mod.xpReward + bonusXp
      const oldLevel = getLevelFromXp(prev.xp).current.level
      const nextXp = prev.xp + xpEarned
      const newLevel = getLevelFromXp(nextXp).current.level

      const today = getLocalDateKey()
      const yesterday = getYesterdayKey()
      let nextStreak = prev.streak
      if (prev.lastActiveDate !== today) {
        nextStreak = prev.lastActiveDate === yesterday ? prev.streak + 1 : 1
      } else if (nextStreak === 0) {
        nextStreak = 1
      }

      const activeDays = prev.activeDays.includes(today)
        ? prev.activeDays
        : [...prev.activeDays.slice(-13), today]

      result = {
        leveledUp: newLevel > oldLevel,
        newLevel,
        xpAdded: xpEarned,
      }

      return {
        ...prev,
        xp: nextXp,
        streak: nextStreak,
        lastActiveDate: today,
        todayXp: prev.todayXp + xpEarned,
        completedModules: alreadyDone
          ? prev.completedModules
          : [...prev.completedModules, moduleId],
        activeDays,
      }
    })

    return result
  }, [])

  const updateLessonProgress = useCallback(
    (moduleId: string, updates: Partial<LessonMilestones>) => {
      setState((previous) => {
        const current = previous.lessonProgress[moduleId] ?? EMPTY_LESSON_MILESTONES
        const next = { ...current, ...updates }
        if (
          current.readingCompleted === next.readingCompleted &&
          current.videoCompleted === next.videoCompleted &&
          current.practiceCompleted === next.practiceCompleted &&
          current.quizPassed === next.quizPassed
        ) {
          return previous
        }
        return {
          ...previous,
          lessonProgress: {
            ...previous.lessonProgress,
            [moduleId]: next,
          },
        }
      })
    },
    []
  )

  const equipMascot = useCallback((mascotId: MascotId) => {
    setState((prev) => ({ ...prev, equippedMascot: mascotId }))
  }, [])

  const setLearnerName = useCallback((name: string) => {
    setState((prev) => ({ ...prev, learnerName: name.trim() || 'Pembelajar Mandiri' }))
  }, [])

  const setCustomVideoUrl = useCallback((moduleId: string, url: string) => {
    setState((prev) => ({
      ...prev,
      customVideos: {
        ...prev.customVideos,
        [moduleId]: url,
      },
    }))
  }, [])

  const resetProgress = useCallback(() => {
    setState(DEFAULT_STATE)
  }, [])

  return {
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
  }
}
