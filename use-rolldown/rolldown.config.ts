import { defineConfig } from 'rolldown';

export default defineConfig({
  input: 'src/index.ts',
  platform: 'browser',
  tsconfig: './tsconfig.json',
  transform: {
    target: 'es2015',
  },
  output: [
    {
      dir: 'dist',
      format: 'esm',
      entryFileNames: 'index.js',
      cleanDir: true,
    },
    {
      dir: 'dist',
      format: 'cjs',
      entryFileNames: 'index.cjs',
    },
  ],
});
