/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { api } from '../services/api'

const ChatContext = createContext(null)

export function ChatProvider({ children }) {
  const [users, setUsers] = useState([])
  const [chats, setChats] = useState({})
  const [selectedUserId, setSelectedUserId] = useState('sarah')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([api.getUsers(), api.getChats()]).then(([nextUsers, nextChats]) => {
      setUsers(nextUsers)
      setChats(nextChats)
      setLoading(false)
    })
  }, [])

  const sendMessage = useCallback((text) => {
    if (!text.trim()) return
    setChats((current) => ({
      ...current,
      [selectedUserId]: [
        ...(current[selectedUserId] || []),
        {
          id: Date.now(),
          senderId: 'you',
          text: text.trim(),
          time: 'Now',
        },
      ],
    }))
  }, [selectedUserId])

  const value = useMemo(
    () => ({ users, chats, selectedUserId, setSelectedUserId, sendMessage, loading }),
    [users, chats, selectedUserId, loading, sendMessage],
  )

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
}

export function useChat() {
  const context = useContext(ChatContext)
  if (!context) throw new Error('useChat must be used inside ChatProvider')
  return context
}
