import { chatsSeed, usersSeed } from '../data/mockData'

const wait = (value) => new Promise((resolve) => setTimeout(() => resolve(value), 350))

export const api = {
  login: async ({ credential, password }) => {
    if (!credential || !password) throw new Error('Please enter your credentials.')
    return wait({
      id: 'you',
      username: 'Alex Morgan',
      email: 'alex@example.com',
      bio: 'Product designer and curious builder.',
      avatar: '',
      status: 'online',
    })
  },
  register: async ({ username, email, password }) => {
    if (!username || !email || !password) throw new Error('Please complete all required fields.')
    return wait({
      id: 'you',
      username,
      email,
      bio: '',
      avatar: '',
      status: 'online',
    })
  },
  getUsers: async () => wait(usersSeed),
  getChats: async () => wait(chatsSeed),
}
