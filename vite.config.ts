import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The Python worker (src/lib/python.worker.ts) is an ES module worker.
  worker: { format: 'es' },
});
