import { LockKeyhole, LogIn, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import Button from '../../components/common/Button'
import { useAdmin } from '../../hooks/useAdmin'
import { useSettings } from '../../hooks/useSettings'

function AdminLoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { isAuthenticated, login } = useAdmin()
  const { settings } = useSettings()
  const [email, setEmail] = useState('admin@flameandflour.demo')
  const [password, setPassword] = useState('demo-access')

  if (isAuthenticated) {
    return <Navigate replace to="/admin" />
  }

  function handleLogin(event) {
    event.preventDefault()
    login({ email })
    navigate(location.state?.from?.pathname || '/admin', { replace: true })
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,rgba(255,249,243,1),rgba(247,243,239,0.95))] px-4 py-10 sm:px-6">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-xl items-center justify-center">
        <section className="w-full rounded-[2.5rem] border border-white/70 bg-white/94 p-7 shadow-[0_22px_64px_-44px_rgba(42,29,21,0.2)] sm:p-9">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-[0_20px_40px_-24px_rgba(241,107,22,0.7)]">
            <ShieldCheck className="h-7 w-7" strokeWidth={2.1} />
          </div>
          <p className="mt-6 text-[0.74rem] font-semibold uppercase tracking-[0.22em] text-brand-600">
            Admin sign in
          </p>
          <h1 className="mt-4 font-display text-[2.35rem] text-ink-900">Welcome back</h1>
          <p className="mt-3 text-[0.98rem] leading-7 text-ink-700">{settings.storeName}</p>

          <form className="mt-8 space-y-5" onSubmit={handleLogin}>
            <label className="block space-y-2">
              <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                Email address
              </span>
              <input
                className="w-full rounded-[1.25rem] border border-brand-100 bg-cream-50 px-4 py-3 text-sm text-ink-900"
                onChange={(event) => setEmail(event.target.value)}
                type="email"
                value={email}
              />
            </label>
            <label className="block space-y-2">
              <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                <LockKeyhole className="h-4 w-4" strokeWidth={2.1} />
                Password
              </span>
              <input
                className="w-full rounded-[1.25rem] border border-brand-100 bg-cream-50 px-4 py-3 text-sm text-ink-900"
                onChange={(event) => setPassword(event.target.value)}
                type="password"
                value={password}
              />
            </label>

            <div className="pt-2">
              <Button className="w-full" type="submit" variant="primary">
                <LogIn className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
                Sign in
              </Button>
            </div>
          </form>
        </section>
      </div>
    </div>
  )
}

export default AdminLoginPage
