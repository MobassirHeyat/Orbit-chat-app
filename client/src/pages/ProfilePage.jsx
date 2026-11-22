import { useRef, useState } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import Avatar from '../components/Avatar'
import { useAuth } from '../context/AuthContext'

export default function ProfilePage() {
  const { user, updateProfile } = useAuth()
  const [form, setForm] = useState({
    username: user?.username || '',
    bio: user?.bio || '',
    avatar: user?.avatar || '',
  })
  const [saved, setSaved] = useState(false)
  const fileInput = useRef(null)

  const choosePhoto = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setForm((current) => ({ ...current, avatar: reader.result }))
    reader.readAsDataURL(file)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    updateProfile(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 1800)
  }

  return (
    <DashboardLayout>
      <section className="h-full overflow-y-auto bg-[#fbfbfd] pb-20 md:pb-8">
        <header className="border-b border-slate-100 bg-white px-5 py-5 sm:px-8">
          <h1 className="text-2xl font-bold">Profile</h1>
        </header>
        <div className="mx-auto max-w-3xl px-5 py-8 sm:px-8">
          <div className="rounded-[24px] border border-slate-100 bg-white p-5 shadow-[0_12px_40px_rgba(37,42,74,0.05)] sm:p-8">
            <div className="flex flex-col items-center gap-5 border-b border-slate-100 pb-8 sm:flex-row">
              <Avatar name={form.username} src={form.avatar} size="xl" />
              <div className="text-center sm:text-left">
                <p className="font-bold">{form.username || 'Your name'}</p>
                <p className="mt-1 text-sm text-slate-400">{user?.email}</p>
                <input ref={fileInput} type="file" accept="image/*" onChange={choosePhoto} className="hidden" />
                <button type="button" onClick={() => fileInput.current?.click()} className="mt-4 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:border-violet-300 hover:text-violet-600">
                  Change profile photo
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-6">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold">Username</span>
                <input className="auth-input" value={form.username} onChange={(event) => setForm({ ...form, username: event.target.value })} placeholder="Your username" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold">Bio</span>
                <textarea className="auth-input min-h-28 resize-none py-3" value={form.bio} onChange={(event) => setForm({ ...form, bio: event.target.value })} placeholder="Tell people a little about yourself" maxLength="160" />
                <span className="mt-2 block text-right text-xs text-slate-400">{form.bio.length}/160</span>
              </label>
              <div className="flex items-center justify-end gap-3">
                {saved && <span className="text-sm font-semibold text-emerald-600">Changes saved</span>}
                <button type="submit" className="primary-button w-auto px-7">Save changes</button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </DashboardLayout>
  )
}
