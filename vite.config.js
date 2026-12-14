import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
// One page is built: / -> index.html -> Myst Tech company hub.
// The founder profile (aidil/index.html -> src/main-profile.jsx -> src/App.jsx) is
// kept in the repo as an archive but is NOT built/deployed — myst-tech.com is a
// company site only. To build it again, add back to `input`:
//   aidil: resolve(__dirname, 'aidil/index.html'),
// and move archive/profile-public/* back into public/.
export default defineConfig({
  plugins: [react()],
  base: '/', // domain utama (myst-tech.com)
  resolve: {
    // React Bits components import from 'motion/react' (the new name of
    // framer-motion). Point it at our framer-motion so there's one copy only.
    alias: { 'motion/react': 'framer-motion' },
  },
  build: {
    // The only big chunk is three.js for the hub's 3D orbit — lazy-loaded
    // after first paint, so it never blocks the page.
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
      },
    },
  },
})
