export default function Avatar({ name = '', src = '', status, size = 'md' }) {
  const sizes = { sm: 'h-9 w-9 text-xs', md: 'h-11 w-11 text-sm', lg: 'h-20 w-20 text-xl', xl: 'h-24 w-24 text-2xl' }
  const initials = name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()
  const colors = ['bg-violet-100 text-violet-700', 'bg-sky-100 text-sky-700', 'bg-amber-100 text-amber-700', 'bg-emerald-100 text-emerald-700']
  const color = colors[(name.charCodeAt(0) || 0) % colors.length]

  return (
    <div className="relative shrink-0">
      {src ? (
        <img src={src} alt={name} className={`${sizes[size]} rounded-full object-cover`} />
      ) : (
        <div className={`${sizes[size]} ${color} flex items-center justify-center rounded-full font-bold`}>{initials || 'U'}</div>
      )}
      {status && (
        <span className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white ${status === 'online' ? 'bg-emerald-500' : status === 'away' ? 'bg-amber-400' : 'bg-slate-300'}`} />
      )}
    </div>
  )
}
