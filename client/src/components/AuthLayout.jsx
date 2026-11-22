import { Link } from 'react-router-dom'
import Icon from './Icons'

export default function AuthLayout({ children, title, subtitle, mode }) {
  const isLogin = mode === 'login'
  return (
    <main className="min-h-screen bg-[#f7f8fc] px-4 py-8 text-slate-900 lg:p-0">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-[1180px] overflow-hidden rounded-[28px] bg-white shadow-[0_24px_80px_rgba(37,42,74,0.10)] lg:grid-cols-[1.08fr_.92fr] lg:min-h-screen lg:max-w-none lg:rounded-none lg:shadow-none">
        <section className="hidden flex-col justify-between bg-[#171a2b] px-14 py-12 text-white lg:flex">
          <Link to="/login" className="flex items-center gap-3 text-lg font-bold">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500"><Icon name="message" className="h-5 w-5" /></span>
            Chatter
          </Link>
          <div className="max-w-md">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.24em] text-violet-300">Stay connected</p>
            <h1 className="text-5xl font-bold leading-[1.08]">Conversations that feel closer.</h1>
            <p className="mt-5 max-w-sm text-base leading-7 text-slate-300">A calm, focused place to talk with the people who matter.</p>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Your workspace is protected
          </div>
        </section>
        <section className="flex items-center justify-center px-6 py-10 sm:px-12 lg:px-[12%]">
          <div className="w-full max-w-[410px]">
            <Link to="/login" className="mb-12 flex items-center gap-3 text-lg font-bold lg:hidden">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500 text-white"><Icon name="message" className="h-5 w-5" /></span>
              Chatter
            </Link>
            <h2 className="text-3xl font-bold tracking-tight sm:text-[38px]">{title}</h2>
            <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
            {children}
            <p className="mt-7 text-center text-sm text-slate-500">
              {isLogin ? 'New to Chatter?' : 'Already have an account?'}{' '}
              <Link to={isLogin ? '/register' : '/login'} className="font-bold text-violet-600 hover:text-violet-700">
                {isLogin ? 'Create an account' : 'Sign in'}
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
