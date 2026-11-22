import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { useAuth } from '../context/AuthContext'

export default function RegisterPage() {
  const { register, loading, error } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', email: '', password: '' })

  const submit = async (event) => {
    event.preventDefault()
    await register(form)
    navigate('/dashboard')
  }

  return (
    <AuthLayout title="Create your account" subtitle="Join Chatter and start a conversation." mode="register">
      <form onSubmit={submit} className="mt-8 space-y-5">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold">Username</span>
          <input className="auth-input" type="text" value={form.username} onChange={(event) => setForm({ ...form, username: event.target.value })} placeholder="Choose a username" required />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold">Email address</span>
          <input className="auth-input" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" required />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold">Password</span>
          <input className="auth-input" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="Create a password" required minLength="6" />
        </label>
        {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>}
        <button type="submit" disabled={loading} className="primary-button">{loading ? 'Creating account...' : 'Create account'}</button>
      </form>
    </AuthLayout>
  )
}
