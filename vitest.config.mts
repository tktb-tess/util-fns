import { defineConfig } from 'vite-plus';

export default defineConfig(() => {
  return {
    test: { testTimeout: 30000 },
  };
});
