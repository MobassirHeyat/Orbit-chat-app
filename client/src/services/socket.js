import { io } from "socket.io-client";

// const socket = io("http://localhost:3000", {
//     autoConnect: false
// });
const socket = io({
  path: '/socket.io',
  transports: ['websocket', 'polling'],
  withCredentials: true,
});

export default socket;