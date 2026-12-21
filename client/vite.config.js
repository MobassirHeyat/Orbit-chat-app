// import react from '@vitejs/plugin-react'
// import { defineConfig } from 'vite'
// import tailwindcss from "@tailwindcss/vite"

// // // https://vite.dev/config/
// // export default defineConfig({
// //   plugins: [
// //     react(),
// //     tailwindcss()
// //   ],
// // })
// // vite.config.js
// export default defineConfig({
//   plugins: [react(), tailwindcss()],
//   server: {
//     allowedHosts: true,                  // otherwise Vite blocks the *.devtunnels.ms host
//     proxy: {
//       "/api/v1": { target: "http://localhost:3000", changeOrigin: true },
//       "/socket.io": { target: "http://localhost:3000", ws: true },
//     },
//   },
// });


import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],

  server: {
    host: '0.0.0.0',
    allowedHosts: true,

    proxy: {
      '/api/v1': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },

      '/socket.io': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        ws: true,
      },
    },
  },
})
