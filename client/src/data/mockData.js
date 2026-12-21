export const currentUserSeed = {
  id: 'you',
  username: 'Alex Morgan',
  email: 'alex@example.com',
  bio: 'Product designer and curious builder.',
  avatar: '',
  status: 'online',
}

export const usersSeed = [
  { id: 'sarah', username: 'Sarah Chen', email: 'sarah@example.com', bio: 'Illustrator', status: 'online', avatar: '' },
]

export const chatsSeed = {
  sarah: [
    { id: 1, senderId: 'sarah', text: 'Hey Alex! How is the new dashboard coming along?', time: '10:24 AM' },
    { id: 2, senderId: 'you', text: 'It is going well! I just finished the responsive layout.', time: '10:26 AM' },
    { id: 3, senderId: 'sarah', text: 'Amazing! Can’t wait to see it.', time: '10:28 AM' },
  ],
}
