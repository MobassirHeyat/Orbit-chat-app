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
  { id: 'mike', username: 'Mike Johnson', email: 'mike@example.com', bio: 'Frontend developer', status: 'offline', avatar: '' },
  { id: 'emma', username: 'Emma Wilson', email: 'emma@example.com', bio: 'Marketing lead', status: 'online', avatar: '' },
  { id: 'david', username: 'David Kim', email: 'david@example.com', bio: 'Engineer', status: 'away', avatar: '' },
  { id: 'lisa', username: 'Lisa Park', email: 'lisa@example.com', bio: 'Community builder', status: 'online', avatar: '' },
]

export const chatsSeed = {
  sarah: [
    { id: 1, senderId: 'sarah', text: 'Hey Alex! How is the new dashboard coming along?', time: '10:24 AM' },
    { id: 2, senderId: 'you', text: 'It is going well! I just finished the responsive layout.', time: '10:26 AM' },
    { id: 3, senderId: 'sarah', text: 'Amazing! Can’t wait to see it.', time: '10:28 AM' },
  ],
  mike: [
    { id: 4, senderId: 'mike', text: 'The latest build is ready for review.', time: 'Yesterday' },
    { id: 5, senderId: 'you', text: 'Thanks, I will take a look this afternoon.', time: 'Yesterday' },
  ],
  emma: [{ id: 6, senderId: 'emma', text: 'Are we still on for the planning session?', time: 'Mon' }],
  david: [{ id: 7, senderId: 'david', text: 'I pushed the API notes to the team.', time: 'Sun' }],
  lisa: [{ id: 8, senderId: 'lisa', text: 'See you at the community meetup!', time: 'Sat' }],
}
