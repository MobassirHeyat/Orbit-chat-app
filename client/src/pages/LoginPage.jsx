import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const { login, loading, error } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ credential: '', password: '' })

  const submit = async (event) => {
    event.preventDefault();
    await login(form);
    navigate('/dashboard')
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to continue to your conversations." mode="login">
      <form onSubmit={submit} className="mt-8 space-y-5">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold">Username or email</span>
          <input className="auth-input" type="text" value={form.credential} onChange={(event) => setForm({ ...form, credential: event.target.value })} placeholder="Enter your username or email" required />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold">Password</span>
          <input className="auth-input" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="Enter your password" required />
        </label>
        {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>}
        <button type="submit" disabled={loading} className="primary-button">{loading ? 'Signing in...' : 'Sign in'}</button>
      </form>
    </AuthLayout>
  )
}
