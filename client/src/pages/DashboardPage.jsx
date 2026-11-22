import { useState } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import Avatar from '../components/Avatar'
import Icon from '../components/Icons'
import { useChat } from '../context/ChatContext'

export default function DashboardPage() {
  const { users, chats, selectedUserId, setSelectedUserId, sendMessage, loading } = useChat()
  const [search, setSearch] = useState('')
  const [draft, setDraft] = useState('')
  const [mobileChatOpen, setMobileChatOpen] = useState(false)

  const selectedUser = users.find((user) => user.id === selectedUserId)
  const filteredUsers = users.filter((user) => user.username.toLowerCase().includes(search.toLowerCase()))
  const messages = chats[selectedUserId] || []

  const handleSubmit = (event) => {
    event.preventDefault()
    sendMessage(draft)
    setDraft('')
  }

  const chooseUser = (id) => {
    setSelectedUserId(id)
    setMobileChatOpen(true)
  }

  return (
    <DashboardLayout>
      <div className="grid h-full min-h-0 md:grid-cols-[310px_minmax(0,1fr)] xl:grid-cols-[350px_minmax(0,1fr)]">
        <section className={`${mobileChatOpen ? 'hidden md:flex' : 'flex'} min-h-0 flex-col border-r border-slate-100 bg-white`}>
          <div className="px-5 pb-4 pt-6 sm:px-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-500">Inbox</p>
                <h1 className="mt-1 text-2xl font-bold">Messages</h1>
              </div>
              <button type="button" className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white shadow-lg shadow-violet-100" title="New chat">
                <Icon name="plus" />
              </button>
            </div>
            <label className="mt-5 flex h-11 items-center gap-3 rounded-xl bg-slate-50 px-4 text-slate-400">
              <Icon name="search" className="h-4 w-4" />
              <input value={search} onChange={(event) => setSearch(event.target.value)} className="min-w-0 flex-1 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400" placeholder="Search conversations" />
            </label>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-20 md:pb-4">
            {loading ? (
              <p className="px-4 py-6 text-sm text-slate-400">Loading conversations...</p>
            ) : filteredUsers.map((user) => {
              const lastMessage = chats[user.id]?.at(-1)
              return (
                <button type="button" key={user.id} onClick={() => chooseUser(user.id)} className={`mb-1 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition ${selectedUserId === user.id ? 'bg-violet-50' : 'hover:bg-slate-50'}`}>
                  <Avatar name={user.username} status={user.status} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-bold">{user.username}</p>
                      <span className="shrink-0 text-[10px] text-slate-400">{lastMessage?.time}</span>
                    </div>
                    <p className="mt-1 truncate text-xs text-slate-500">{lastMessage?.text || 'Start a conversation'}</p>
                  </div>
                </button>
              )
            })}
          </div>
        </section>

        <section className={`${mobileChatOpen ? 'flex' : 'hidden md:flex'} min-h-0 flex-col bg-[#fbfbfd]`}>
          {selectedUser ? (
            <>
              <header className="flex h-[82px] shrink-0 items-center gap-3 border-b border-slate-100 bg-white px-4 sm:px-7">
                <button type="button" onClick={() => setMobileChatOpen(false)} className="mr-1 flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 md:hidden" aria-label="Back to conversations">←</button>
                <Avatar name={selectedUser.username} status={selectedUser.status} />
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-sm font-bold">{selectedUser.username}</h2>
                  <p className="mt-0.5 text-xs capitalize text-emerald-500">{selectedUser.status}</p>
                </div>
                <div className="flex items-center gap-1 sm:gap-2">
                  <button type="button" className="chat-action hidden sm:flex" title="Start video call"><Icon name="video" /></button>
                  <button type="button" className="chat-action flex" title="Start phone call"><Icon name="phone" /></button>
                  <button type="button" className="chat-action flex" title="More options"><Icon name="more" /></button>
                </div>
              </header>

              <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-8">
                <div className="mx-auto max-w-3xl space-y-5">
                  <p className="text-center text-[11px] font-semibold uppercase tracking-wider text-slate-400">Today</p>
                  {messages.map((message) => {
                    const mine = message.senderId === 'you'
                    return (
                      <div key={message.id} className={`flex items-end gap-2 ${mine ? 'justify-end' : 'justify-start'}`}>
                        {!mine && <Avatar name={selectedUser.username} size="sm" />}
                        <div className={`max-w-[78%] sm:max-w-[65%] ${mine ? 'items-end' : 'items-start'} flex flex-col`}>
                          <div className={`px-4 py-3 text-sm leading-6 ${mine ? 'rounded-[18px] rounded-br-md bg-violet-600 text-white' : 'rounded-[18px] rounded-bl-md bg-white text-slate-700 shadow-[0_4px_18px_rgba(37,42,74,0.07)]'}`}>{message.text}</div>
                          <span className="mt-1.5 px-1 text-[10px] text-slate-400">{message.time}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="shrink-0 border-t border-slate-100 bg-white px-3 py-3 pb-20 sm:px-6 md:pb-4">
                <div className="mx-auto flex max-w-3xl items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 focus-within:border-violet-300">
                  <button type="button" className="flex h-9 w-9 shrink-0 items-center justify-center text-slate-400" title="Add attachment"><Icon name="paperclip" className="h-5 w-5" /></button>
                  <input value={draft} onChange={(event) => setDraft(event.target.value)} className="min-w-0 flex-1 bg-transparent px-1 text-sm outline-none placeholder:text-slate-400" placeholder={`Message ${selectedUser.username}`} />
                  <button type="button" className="hidden h-9 w-9 shrink-0 items-center justify-center text-slate-400 sm:flex" title="Add emoji"><Icon name="smile" className="h-5 w-5" /></button>
                  <button type="submit" disabled={!draft.trim()} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white disabled:cursor-not-allowed disabled:bg-slate-200" title="Send message"><Icon name="send" className="h-4 w-4" /></button>
                </div>
              </form>
            </>
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-slate-400">Select a conversation</div>
          )}
        </section>
      </div>
    </DashboardLayout>
  )
}
