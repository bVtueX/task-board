import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command, isPreview }) => ({
  // GitHub Pages では https://<ユーザー名>.github.io/task-board/ で配信される
  base: command === 'build' || isPreview ? '/task-board/' : '/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
  },
}));
