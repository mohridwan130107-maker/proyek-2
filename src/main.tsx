import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AuthGate } from './components/AuthGate'
import { supabase } from './lib/supabase'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthGate>
      {(session) => (
        <App
          userId={session.user.id}
          onSignOut={() => supabase.auth.signOut()}
        />
      )}
    </AuthGate>
  </StrictMode>,
)
