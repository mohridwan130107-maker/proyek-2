import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { AuthGate } from './components/AuthGate'
import { supabase } from './lib/supabase'
import { LazyApp } from './LazyApp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthGate>
      {(session) => (
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center bg-[#FBF8F1] text-sm font-bold text-[#5E6661]">
              Menyiapkan LokaKarya...
            </div>
          }
        >
          <LazyApp
            userId={session.user.id}
            onSignOut={() => supabase.auth.signOut()}
          />
        </Suspense>
      )}
    </AuthGate>
  </StrictMode>,
)
