import { useEffect, useState, type FormEvent } from 'react'
import { Flame, LogIn, UserPlus } from 'lucide-react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'

interface AuthGateProps {
  children: (session: Session) => React.ReactNode
}

function makeAccountEmail(name: string): string {
  const slug = name
    .trim()
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return `${slug || 'pembelajar'}@lokakarya.local`
}

export function AuthGate({ children }: AuthGateProps) {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [name, setName] = useState('')
  const [pin, setPin] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError(null)

    const cleanName = name.trim()
    if (cleanName.length < 2) {
      setError('Masukkan nama yang mudah dikenali.')
      return
    }
    if (!/^\d{4,6}$/.test(pin)) {
      setError('PIN harus berupa 4–6 angka.')
      return
    }

    setSubmitting(true)
    const email = makeAccountEmail(cleanName)

    try {
      if (mode === 'signup') {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password: pin,
          options: {
            data: { learner_name: cleanName },
          },
        })
        if (signUpError) throw signUpError
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password: pin,
        })
        if (signInError) throw signInError
      }
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : ''
      if (/email rate limit|rate limit exceeded/i.test(message)) {
        setError(
          'Supabase sementara membatasi percobaan email. Tunggu beberapa menit, lalu coba lagi. Pastikan fitur konfirmasi email sudah dimatikan.'
        )
      } else if (/invalid login credentials/i.test(message)) {
        setError('Nama atau PIN belum cocok. Jika akun belum dibuat, pilih Buat Akun.')
      } else if (/already registered|already exists/i.test(message)) {
        setError('Nama ini sudah terdaftar. Pilih Masuk dan gunakan PIN akun tersebut.')
      } else {
        setError(message || 'Nama atau PIN belum cocok.')
      }
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FBF8F1]">
        <div className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#E5DEC9] bg-white px-5 py-3 font-bold">
          <Flame className="h-5 w-5 animate-pulse text-orange-500" />
          Membuka LokaKarya...
        </div>
      </div>
    )
  }

  if (session) return <>{children(session)}</>

  return (
    <main className="min-h-screen grid place-items-center bg-[#FBF8F1] px-4 py-8">
      <section className="w-full max-w-md rounded-[28px] border-2 border-[#E5DEC9] bg-white p-6 shadow-[0_5px_0_#E5DEC9]">
        <div className="mb-6 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-orange-100 text-2xl">
            🔥
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold">LokaKarya</h1>
          <p className="mt-1 text-sm text-[#5E6661]">Masuk dengan nama dan PIN belajarmu.</p>
        </div>

        <div className="mb-5 grid grid-cols-2 rounded-2xl bg-[#EFE8D8] p-1">
          <button
            type="button"
            onClick={() => {
              setMode('login')
              setError(null)
            }}
            className={`rounded-xl px-3 py-2 text-sm font-extrabold ${mode === 'login' ? 'bg-white shadow-sm' : 'text-[#5E6661]'}`}
          >
            Masuk
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup')
              setError(null)
            }}
            className={`rounded-xl px-3 py-2 text-sm font-extrabold ${mode === 'signup' ? 'bg-white shadow-sm' : 'text-[#5E6661]'}`}
          >
            Buat Akun
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="text-xs font-extrabold text-[#5E6661]">Nama</span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Contoh: Adit"
              autoComplete="username"
              className="mt-1.5 w-full rounded-xl border-2 border-[#E5DEC9] px-4 py-3 text-sm font-bold outline-none focus:border-orange-400"
            />
          </label>

          <label className="block">
            <span className="text-xs font-extrabold text-[#5E6661]">PIN 4–6 angka</span>
            <input
              value={pin}
              onChange={(event) => setPin(event.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="Misalnya 1234"
              type="password"
              inputMode="numeric"
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              className="mt-1.5 w-full rounded-xl border-2 border-[#E5DEC9] px-4 py-3 text-sm font-bold outline-none focus:border-orange-400"
            />
          </label>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-tactile flex w-full items-center justify-center gap-2 rounded-xl bg-[#1F2421] px-4 py-3 text-sm font-extrabold text-white disabled:opacity-50"
            style={{ boxShadow: '0 4px 0 #000000' }}
          >
            {mode === 'signup' ? <UserPlus className="h-4 w-4" /> : <LogIn className="h-4 w-4" />}
            {submitting ? 'Memproses...' : mode === 'signup' ? 'Buat Akun & Mulai' : 'Masuk'}
          </button>
        </form>

        <p className="mt-4 text-center text-[11px] leading-relaxed text-[#5E6661]">
          Jangan gunakan PIN yang dipakai akun penting lain.
        </p>
      </section>
    </main>
  )
}
